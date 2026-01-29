'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import styles from './ContactForm.module.scss';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className={styles.formWrapper}>
      <h2 className={styles.title}>Send Us a Message</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label htmlFor="name" className={styles.label}>
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className={styles.input}
              placeholder="John Doe"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="email" className={styles.label}>
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className={styles.input}
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className={styles.gridTwo}>
          <div className={styles.field}>
            <label htmlFor="phone" className={styles.label}>
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={styles.input}
              placeholder="+1 (234) 567-890"
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="subject" className={styles.label}>
              Subject *
            </label>
            <select
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className={styles.select}
            >
              <option value="">Select a subject</option>
              <option value="general">General Inquiry</option>
              <option value="quote">Request a Quote</option>
              <option value="project">New Project</option>
              <option value="support">Support</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="message" className={styles.label}>
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className={styles.textarea}
            placeholder="Tell us about your project..."
          ></textarea>
        </div>

        <button type="submit" className={styles.submitButton}>
          Send Message
          <Send className={styles.icon} />
        </button>
      </form>
    </div>
  );
}
