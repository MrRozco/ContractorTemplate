# Component Migration Script
# Moves components to new organized structure
# Run from: frontend/app directory

Write-Host "🚀 Starting Component Migration..." -ForegroundColor Cyan
Write-Host ""

$componentsPath = "components"

# Ensure we're in the right directory
if (!(Test-Path $componentsPath)) {
    Write-Host "❌ Error: components folder not found!" -ForegroundColor Red
    Write-Host "   Make sure you're running this from frontend/app directory" -ForegroundColor Yellow
    exit 1
}

# Create new directory structure
Write-Host "📁 Creating directory structure..." -ForegroundColor Yellow
New-Item -ItemType Directory -Force -Path "$componentsPath/global" | Out-Null
New-Item -ItemType Directory -Force -Path "$componentsPath/sections" | Out-Null
New-Item -ItemType Directory -Force -Path "$componentsPath/ui" | Out-Null
New-Item -ItemType Directory -Force -Path "$componentsPath/utils" | Out-Null
Write-Host "✓ Directories created" -ForegroundColor Green
Write-Host ""

# Define component categories
$globalComponents = @("Navbar", "Footer")

$sectionComponents = @(
    "Hero", "ServicesGrid", "ProjectsSection", "ContactSection",
    "CTASection", "FAQSection", "StorySection", "Stats",
    "TeamGrid", "InfoSection", "MapSection", "BeforeAfterSlider",
    "FilterSection", "ContentSection", "ProjectsGrid"
)

$uiComponents = @(
    "Button", "ServiceCard", "ProjectCard", "ProjectDetailCard",
    "SectionHeader", "FAQItem", "TeamMember", "InfoCard",
    "FeatureList", "FilterButtons", "ContactForm", "ContactInfo"
)

# Function to move component
function Move-Component {
    param(
        [string]$ComponentName,
        [string]$DestinationFolder,
        [string]$Category
    )
    
    $sourcePath = "$componentsPath/$ComponentName"
    $destPath = "$componentsPath/$DestinationFolder/$ComponentName"
    
    if (Test-Path $sourcePath) {
        if (Test-Path $destPath) {
            Write-Host "  ⚠ $ComponentName already in $DestinationFolder/" -ForegroundColor Yellow
        } else {
            Move-Item $sourcePath $destPath
            Write-Host "  ✓ Moved $ComponentName to $DestinationFolder/" -ForegroundColor Green
        }
    } else {
        Write-Host "  - $ComponentName not found (may not exist yet)" -ForegroundColor Gray
    }
}

# Move Global Components
Write-Host "🌐 Moving Global Components..." -ForegroundColor Cyan
foreach ($comp in $globalComponents) {
    Move-Component -ComponentName $comp -DestinationFolder "global" -Category "Global"
}
Write-Host ""

# Move Section Components
Write-Host "📦 Moving Section Components..." -ForegroundColor Cyan
foreach ($comp in $sectionComponents) {
    Move-Component -ComponentName $comp -DestinationFolder "sections" -Category "Section"
}
Write-Host ""

# Move UI Components
Write-Host "🎨 Moving UI Components..." -ForegroundColor Cyan
foreach ($comp in $uiComponents) {
    Move-Component -ComponentName $comp -DestinationFolder "ui" -Category "UI"
}
Write-Host ""

# Summary
Write-Host "═══════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "✅ Migration Complete!" -ForegroundColor Green
Write-Host "═══════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
Write-Host "📋 Next Steps:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Update import paths in your files:" -ForegroundColor White
Write-Host "   Old: import Hero from '@/components/Hero'" -ForegroundColor Gray
Write-Host "   New: import Hero from '@/components/sections/Hero'" -ForegroundColor Green
Write-Host ""
Write-Host "2. Add defaults.ts to each component:" -ForegroundColor White
Write-Host "   See QUICK_REFERENCE.md for template" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Update components to accept data prop:" -ForegroundColor White
Write-Host "   See MIGRATION_GUIDE.md for details" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Test your application:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "📚 Documentation:" -ForegroundColor Yellow
Write-Host "   - COMPONENT_ARCHITECTURE.md - Overview" -ForegroundColor White
Write-Host "   - MIGRATION_GUIDE.md - Detailed migration steps" -ForegroundColor White
Write-Host "   - QUICK_REFERENCE.md - Quick reference card" -ForegroundColor White
Write-Host ""
Write-Host "🎉 Happy coding!" -ForegroundColor Magenta
