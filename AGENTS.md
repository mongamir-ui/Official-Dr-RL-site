# Dr Lebelo Urology Website

Professional medical practice website for Dr Rethabile Lebohang Lebelo, Specialist Urologist serving Margate and Kokstad, KwaZulu-Natal.

## Tech Stack

- **Framework**: Next.js 15 with React 18 + TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Cormorant Garamond, Inter, Playfair Display)
- **Form Handling**: Formspree

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles, custom animations, gradients
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main page with all sections
└── components/
    ├── Navigation.tsx    # Fixed navbar with scroll behavior
    ├── Hero.tsx         # Full-bleed hero with doctor portrait
    ├── Practice.tsx     # Doctor bio, qualifications, registration
    ├── Services.tsx     # Four service cards with frosted glass
    ├── PatientJourney.tsx # Five-step process timeline
    ├── Trust.tsx        # Trust/why choose us cards
    ├── Testimonials.tsx # Infinite scrolling carousel
    ├── Insights.tsx      # Article cards with hover effects
    ├── FAQ.tsx          # Accordion with animated toggles
    ├── Contact.tsx      # Contact form + practice locations
    ├── CTA.tsx          # Call-to-action section
    ├── Footer.tsx       # Site footer
    └── ScrollAnimation.tsx # IntersectionObserver scroll reveals
```

## Features

- **Responsive Design**: Mobile-first with breakpoints at sm(640px), md(768px), lg(1024px), xl(1280px)
- **Scroll Animations**: IntersectionObserver-based fade-up reveals with staggered children
- **Navigation**: Fixed navbar with transparent-to-white scroll transition
- **Testimonials Carousel**: requestAnimationFrame-based infinite scroll with pause on hover
- **FAQ Accordion**: Animated expand/collapse with icon rotation
- **Contact Form**: Formspree integration for email delivery
- **Dual Practice Locations**: Margate and Kokstad addresses displayed

## Key Sections

1. **Hero**: Full-bleed background with gradient overlay, doctor portrait card, CTAs
2. **The Practice**: Doctor biography, qualifications card, HPCSA/Enterprise registration
3. **Services**: Four service areas (Men's Health, General Urology, Procedures, Oncology)
4. **Patient Journey**: Five-step guided process
5. **Trust**: Four trust indicators with icons
6. **Testimonials**: Patient quotes carousel
7. **Insights**: Three educational article cards
8. **FAQ**: Five expandable questions
9. **Contact**: Two practice locations + enquiry form
10. **CTA**: Booking call-to-action
11. **Footer**: Practice branding and contact info

## Deployment

### Vercel Deployment

1. Push code to GitHub repository
2. Connect repository to Vercel
3. Vercel automatically detects Next.js and deploys

### Environment Variables

No environment variables required for this static website.

## Contact Form

Form submissions are sent to Formspree endpoint: `https://formspree.io/f/xgodlwkv`
Configure your own endpoint at formspree.io and update the URL in `Contact.tsx`.
