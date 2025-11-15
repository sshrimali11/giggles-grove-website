# Kindercare USA Coming Soon Website - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern childcare and family-service websites (Bright Horizons, KinderCare national site, The Goddard School) combined with clean, trust-building layouts similar to healthcare and family-focused services.

## Core Design Principles
1. **Warm Professionalism**: Balance playful energy with parental trust
2. **Clear Communication**: Simple, scannable information hierarchy
3. **Accessibility-First**: Large touch targets, high contrast, readable fonts
4. **Local Trust**: Emphasize community connection and physical presence

---

## Typography System

**Primary Font**: 'Poppins' (Google Fonts) - friendly, rounded, professional
- Headings: 600-700 weight
- Body: 400 weight

**Secondary Font**: 'Open Sans' (Google Fonts) - high readability
- Form labels, small text: 400-600 weight

**Type Scale**:
- H1 (Coming Soon): text-5xl md:text-7xl, font-bold
- H2 (Section headers): text-3xl md:text-4xl, font-semibold  
- H3 (Subsections): text-xl md:text-2xl, font-semibold
- Body: text-base md:text-lg
- Small text (footer): text-sm

---

## Layout System

**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24
- Component spacing: space-y-8 to space-y-12
- Container margins: px-6 md:px-12

**Grid Structure**:
- Max container width: max-w-6xl mx-auto
- Form layout: Single column on mobile, optional 2-column on desktop for name fields only
- No multi-column layouts for main content sections (maintain focus and simplicity)

**Viewport Strategy**:
- Header: Natural height with logo (~80-100px)
- Coming Soon Hero: 60vh minimum with content-driven height
- Contact Form: Natural height, well-padded
- Location/Map: 500-600px map height
- Footer: Natural height, generous padding

---

## Component Library

### Header
- Sticky navigation with logo (left-aligned, 60-80px height)
- Business name next to logo (desktop) or below (mobile)
- Tagline underneath: italic, slightly muted styling
- Clean white or soft cream background
- Subtle bottom border or shadow for depth

### Coming Soon Hero Section
- Large, engaging headline "Coming Soon" with decorative accent
- 2-3 paragraph description emphasizing warmth, safety, learning
- Highlight "100-mile radius" service area prominently
- Include trust indicators: "Licensed & Insured" badges/text
- CTA button: "Get in Touch" scrolling to contact form
- **Hero Image**: Warm, professional childcare photo showing children engaged in activities with caring staff. Bright, natural lighting. Image should be full-width background with text overlay on semi-transparent blurred backdrop for readability.

### Contact Form Section
- Section header: "Contact Us Today"
- Subheading: "Register your interest and we'll keep you updated"
- Form fields with clear labels above inputs:
  - Parent/Guardian Name (required indicator: asterisk)
  - Child's Name
  - Phone Number (required)
  - Email Address (required)
  - Message (textarea, 4 rows minimum)
- Large, prominent Submit button: "Send Message"
- Input styling: Rounded corners (rounded-lg), generous padding (p-4), border with focus states
- Helpful placeholder text in each field
- Form contained within card-like container with subtle shadow

### Location Section
- Section header: "Find Us"
- Full address displayed prominently with icon
- Google Maps embed: rounded corners, 500px height on desktop, 400px mobile
- Service area callout: "Proudly serving Franklin, Indianapolis, and communities within 100 miles"
- Optional: Small map icon or location pin graphic

### Footer
- Two-tier layout:
  - Upper: Service area statement, quick contact info (phone/email if available)
  - Lower: Copyright notice, address repeat
- Social media placeholders (Facebook, Instagram icons) if applicable
- Soft background to distinguish from main content
- Centered text alignment

---

## Images Strategy

**Hero Section**: 
- Large hero image (1920x1080 minimum) showing happy children in a bright daycare setting
- Overlay: Semi-transparent gradient or blur backdrop behind text for contrast
- Alternative: Carousel of 2-3 images showing different daycare activities

**Supporting Imagery** (if space permits):
- Small icon graphics for trust badges (safety shield, certification star, etc.)
- Decorative shapes or patterns in brand colors as section dividers

**Image Placement**:
- Hero: Full-width background
- About/Coming Soon section: Optional smaller image card showing facility exterior
- No images in contact form section (maintain focus)

---

## Interaction & Animation

**Minimal Animations**:
- Smooth scroll to contact form on CTA click
- Subtle input focus states (border color transition)
- Button hover: slight scale (1.02) or shadow enhancement
- No scroll-triggered animations or parallax effects

**Interactive Elements**:
- Form validation: Real-time required field indicators
- Map: Interactive Google Maps embed with zoom/pan
- Mobile menu (if adding navigation): Slide-in drawer

---

## Accessibility Standards

- Minimum contrast ratio 4.5:1 for all text
- Focus indicators visible on all interactive elements
- Form labels properly associated with inputs
- Alt text for logo and hero images
- Semantic HTML structure (header, main, section, footer)
- Touch targets minimum 44x44px

---

## Mobile Responsiveness

**Breakpoints**:
- Mobile: base (< 768px) - single column, stacked elements
- Tablet: md (768px+) - slight spacing increases
- Desktop: lg (1024px+) - full layout with generous spacing

**Mobile Priorities**:
- Logo scales down appropriately (48px height)
- Typography scales down one size
- Form inputs remain large and tappable
- Map reduces to 400px height
- Footer stacks vertically

---

This design creates a trustworthy, warm, and professional "Coming Soon" experience that reassures parents while capturing their contact information for future enrollment.