# Design Guidelines for Gupta General Store Website

## Design Approach
**Hybrid Approach**: Drawing inspiration from modern e-commerce platforms (Shopify storefronts, local business sites) combined with clean, professional design system principles. The design balances trust-building professionalism with warm, approachable aesthetics suitable for a community-focused general store.

## Core Design Principles
1. **Trust & Credibility**: Clean layouts, professional imagery, and clear information hierarchy
2. **Accessibility First**: Easy navigation for diverse audiences including potential retail partners
3. **Product Showcase Excellence**: Visual prominence for product categories with clear organization
4. **Partnership Focus**: Strategic CTAs and content positioning for B2B relationships

## Typography System

**Font Families**:
- Primary: 'Inter' (headers, navigation, CTAs) - modern, clean, professional
- Secondary: 'Open Sans' (body text, descriptions) - readable, friendly

**Hierarchy**:
- H1 (Hero): 3.5rem (desktop) / 2.25rem (mobile), font-weight 700
- H2 (Section Headers): 2.5rem (desktop) / 1.875rem (mobile), font-weight 600
- H3 (Card Titles): 1.5rem, font-weight 600
- Body Large: 1.125rem, font-weight 400
- Body Regular: 1rem, font-weight 400
- Small Text: 0.875rem, font-weight 400

## Layout System

**Spacing Primitives**: Use Tailwind units of **4, 6, 8, 12, 16, 20** for consistent rhythm
- Section padding: py-16 (desktop) / py-12 (mobile)
- Component spacing: gap-8 (desktop) / gap-6 (mobile)
- Card padding: p-6
- Button padding: px-8 py-3

**Container Strategy**:
- Maximum content width: max-w-7xl
- Section containers: px-4 (mobile) / px-6 (tablet) / px-8 (desktop)
- Text content: max-w-3xl for readability

## Component Library

### Navigation Header
- Fixed/sticky header with subtle shadow on scroll
- Logo (left): "Gupta General Store" with small icon/graphic
- Desktop nav links (center/right): Home, About, Products, Testimonials, Contact
- Mobile: Hamburger menu with smooth slide-in drawer
- CTA button in header: "Partner With Us" - prominent placement
- Height: h-20, with backdrop blur on scroll

### Hero Section
- Height: 85vh (desktop) / 70vh (mobile)
- Large hero image showing general store interior/exterior or daily essentials arranged attractively
- Overlay gradient for text readability
- Content positioning: Left-aligned or centered
- Business name + tagline with strong hierarchy
- Primary CTA: "Partner With Us" with blurred background button
- Secondary CTA: "View Products" or "Contact Us" (ghost button style)
- Include trust indicator: "Serving Local Retailers Since [Year]" or "500+ Products Available"

### About Us Section
- Two-column layout (desktop): 60/40 split
- Left: Compelling story about store mission, quality commitment, retailer benefits
- Right: Supporting image (store front, team, or product display)
- Mobile: Stack content above image
- Include 3-4 key value propositions in highlighted format
- Background: Subtle light grey (bg-gray-50)

### Products/Services Section
- Grid layout: 4 columns (desktop) / 2 columns (tablet) / 1 column (mobile)
- 8 product categories displayed as cards:
  1. Groceries & Staples
  2. Packaged Foods
  3. Snacks & Beverages
  4. Toiletries
  5. Personal Care
  6. Home Cleaning
  7. Household Essentials
  8. Stationery & Supplies
- Each card:
  - Category icon or representative product image (aspect-ratio-square)
  - Category title (H3)
  - 2-line description
  - Subtle border, rounded corners (rounded-lg)
  - Hover effect: slight elevation (shadow-lg), scale transform
  - White background with subtle hover state

### Testimonials Section
- 3 testimonial cards in grid layout
- Cards include:
  - Quote text (slightly larger body text)
  - Customer/retailer name and business/role
  - 5-star rating visual
  - Optional: Small avatar/logo placeholder
- Card styling: Light background, subtle shadow, rounded-xl
- Include mix: 1-2 retailer partners, 1-2 regular customers
- Background: White or very light blue tint

### Contact Section
- Two-column layout (desktop): 50/50 split
- Left column: Contact form
  - Fields: Name (text), Email (email), Phone (tel), Message (textarea)
  - Submit button: "Send Message" 
  - Form styling: Clean borders, adequate spacing, focus states
- Right column: Contact information
  - Store address with location icon
  - Phone number (clickable tel: link)
  - Email (clickable mailto: link)
  - Business hours
  - Optional: Embedded map placeholder or simple graphic
- Background: Light grey section

### Footer
- Three-column layout (desktop) / Stacked (mobile)
- Column 1: Business info + short tagline
- Column 2: Quick links (Home, About, Products, Contact)
- Column 3: Social media icons (Facebook, Instagram, WhatsApp) - large, easily clickable
- Bottom bar: Copyright notice, email, "Proudly serving [City/Area]"
- Background: Darker grey (bg-gray-800 equivalent with light text)
- Social icons: Circular, hover state with subtle scale

## Interactive Elements

### Buttons
**Primary CTA** (Partnership focus):
- Slightly larger, prominent blue background
- White text, rounded-lg
- px-8 py-3 spacing
- Shadow on hover
- Built-in hover/active states

**Secondary Buttons**:
- Ghost style (border only) or subtle background
- Same sizing as primary

**Blurred Background Buttons** (on hero image):
- Backdrop blur effect
- Semi-transparent background
- White text with adequate contrast
- No hover background changes (rely on button's native hover state)

### Cards
- Subtle shadow at rest (shadow-sm)
- Elevated shadow on hover (shadow-lg)
- Slight scale transform on hover (scale-105)
- Smooth transitions (transition-all duration-300)

### Smooth Scrolling
- Implement smooth scroll behavior for anchor links
- Add subtle fade-in animations for sections on scroll (very conservative, only for headers)

## Images

**Required Images**:
1. **Hero Image** (Large): General store interior showing well-stocked shelves OR exterior storefront OR aesthetically arranged daily essentials. Should convey cleanliness, organization, abundance. Landscape orientation, high quality.

2. **About Section Image**: Store owner/team photo OR product display OR satisfied customer interaction. Should feel authentic and trustworthy.

3. **Product Category Images** (8): Representative product images or icons for each category:
   - Groceries: Rice/pulses/grains
   - Packaged Foods: Snack packages
   - Snacks & Beverages: Chips/drinks
   - Toiletries: Soaps/shampoos
   - Personal Care: Cosmetics/hygiene
   - Home Cleaning: Detergents/cleaners
   - Household: Kitchen items
   - Stationery: Notebooks/pens

4. **Testimonial Avatars** (Optional): Simple circular placeholders or initials

**Image Treatment**:
- All images: High quality, well-lit, professional
- Hero: Subtle overlay gradient for text contrast
- Product cards: Consistent aspect ratios (1:1 preferred)
- Rounded corners on all images (rounded-lg or rounded-xl)

## Accessibility Standards
- Minimum contrast ratio: 4.5:1 for text
- Form inputs: Clear labels, focus indicators, error states
- Keyboard navigation: Full support for all interactive elements
- Alt text: Descriptive for all images
- Touch targets: Minimum 44px for mobile

This design creates a professional, trustworthy online presence that serves both end customers and potential retail partners, with clear pathways to partnership and contact.