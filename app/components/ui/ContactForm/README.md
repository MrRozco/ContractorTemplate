# ContactForm Component

Self-contained contact form with validation and submission handling.

---

## 📊 Data Structure

```typescript
// Internal form data structure
interface FormData {
  name: string;               // Full name
  email: string;              // Email address
  phone: string;              // Phone number
  subject: string;            // Message subject
  message: string;            // Message content
}
```

---

## ✅ Required Fields

None - The component is self-contained with no props.

---

## 📋 Form Fields

The form includes the following fields:

1. **Full Name** (required)
   - Text input
   - Validation: Required

2. **Email** (required)
   - Email input
   - Validation: Required, valid email format

3. **Phone** (required)
   - Tel input
   - Validation: Required

4. **Subject** (required)
   - Select dropdown
   - Options: General Inquiry, Project Quote, Support
   - Validation: Required

5. **Message** (required)
   - Textarea
   - Validation: Required

---

## 💻 Usage

### Basic Usage

```tsx
import ContactForm from '@/components/ui/ContactForm';

<ContactForm />
```

### In Contact Section

```tsx
import ContactSection from '@/components/sections/ContactSection';

// ContactForm is already integrated in ContactSection
<ContactSection {...contactData} />
```

---

## 🎯 Key Features

- **Client-Side Form** - Uses React state management
- **Built-in Validation** - Required field validation
- **Responsive Design** - Mobile-friendly layout
- **Submit Handler** - Alert confirmation (customize as needed)
- **Auto Reset** - Clears form after submission
- **Icon Integration** - Send icon on submit button

---

## 🔧 Customization

The ContactForm component can be styled through:
- CSS Module: `ContactForm.module.scss`
- Theme variables in `styles/identity/_variables-bridge.scss`

---

## 💡 Implementation Notes

### Current Submit Handler
```tsx
const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  alert('Thank you for your message! We will get back to you soon.');
  // Reset form
  setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
};
```

### Customization for Production

To connect to a real backend:

```tsx
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    if (response.ok) {
      alert('Message sent successfully!');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }
  } catch (error) {
    alert('Failed to send message. Please try again.');
  }
};
```

---

## 📝 Form Layout

### Desktop
- Two-column grid for name/email and phone/subject
- Full-width message textarea
- Submit button at bottom

### Mobile
- Single column
- Stacked fields
- Full-width submit button

---

## 🎨 Subject Options

Default options:
1. General Inquiry
2. Project Quote Request
3. Support Request

To customize, modify the select element in the component:

```tsx
<select name="subject" value={formData.subject} onChange={handleChange}>
  <option value="">Select a subject</option>
  <option value="general">General Inquiry</option>
  <option value="quote">Project Quote Request</option>
  <option value="support">Support Request</option>
  {/* Add more options as needed */}
</select>
```

---

## ♿ Accessibility

- Proper label associations
- Required field indicators
- Semantic HTML form elements
- Keyboard navigable
- Clear error states (can be enhanced)
- Focus management

---

## 🔄 Integration Options

### With Email Service (SendGrid, Mailgun, etc.)
Create an API route at `/api/contact`:

```tsx
// app/api/contact/route.ts
export async function POST(request: Request) {
  const data = await request.json();
  
  // Send email using your preferred service
  await sendEmail({
    to: 'info@yourcompany.com',
    from: data.email,
    subject: `Contact Form: ${data.subject}`,
    text: `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\n\n${data.message}`
  });
  
  return Response.json({ success: true });
}
```

### With CMS/Database
Store submissions in a database or CMS for tracking.

### With Third-Party Forms
Integrate with services like Formspree, Basin, or Form.io.

---

## 🚀 Enhancement Ideas

1. **Client-Side Validation** - Add real-time field validation
2. **Success/Error Messages** - Replace alert with styled messages
3. **Loading State** - Show spinner during submission
4. **ReCAPTCHA** - Add spam protection
5. **File Upload** - Allow attachment uploads
6. **Conditional Fields** - Show/hide fields based on subject
7. **Multi-Step Form** - Break into multiple steps
8. **Auto-Save** - Save draft to localStorage

---

## 📧 Typical Workflow

1. User fills out form
2. Client-side validation on submit
3. Form data sent to API endpoint
4. Email sent to business
5. Confirmation message to user
6. Form resets
7. Optional: Store in database/CMS
