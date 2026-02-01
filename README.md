# The Sketchy Bean - Cafe Landing Page

A hand-drawn, playful landing page for a cafe built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Hand-drawn aesthetic** with wobbly borders, hard offset shadows, and handwritten typography
- **Fully responsive** design that works beautifully on all devices
- **Complete cafe sections**:
  - Hero with CTA and hand-drawn decorations
  - About/Story section with drop-cap typography
  - How It Works (3-step process with squiggly connecting line)
  - Menu highlights (6 featured items)
  - Location & Hours
  - Testimonials with speech bubbles
  - Events & Special Offers (4 cards)
  - Contact/Reservation form
  - Footer with navigation and social links

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library
- **Google Fonts** - Kalam (headings) & Patrick Hand (body)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Design System

This project follows a hand-drawn design philosophy:
- No straight lines - irregular border-radius values
- Hard offset shadows (no blur)
- Handwritten typography (Kalam & Patrick Hand)
- Playful rotations and animations
- Paper texture background
- Decorative elements (tape, thumbtacks, speech bubbles)

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout with fonts
│   ├── page.tsx         # Main landing page
│   └── globals.css      # Global styles & utilities
├── components/
│   ├── Button.tsx       # Reusable button component
│   ├── Card.tsx         # Card with decoration options
│   ├── Input.tsx        # Form input component
│   ├── Textarea.tsx     # Form textarea component
│   └── Navigation.tsx   # Header navigation
└── lib/
    └── design-tokens.ts # Design token configuration
```

## Customization

Edit design tokens in `lib/design-tokens.ts` to adjust colors, borders, and spacing. Modify components in the `components/` directory to match your brand.

