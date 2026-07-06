# Linear Design

## Brand Overview

Linear's visual language is minimal, functional, and precise. The design prioritizes clarity over decoration — generous whitespace, a restrained monochromatic palette with a single accent color, clean typography, and subtle interactive feedback. The feel is premium, developer-focused, and uncluttered.

## Color Palette

| Token | Hex | Usage |
|---|---|---|
| Primary | `#5E6AD2` | Buttons, links, active states, accent |
| Primary Hover | `#4F5BD0` | Button hover state |
| Background | `#FFFFFF` | Page background |
| Surface | `#F9FAFB` | Secondary section backgrounds |
| Card | `#FFFFFF` | Card backgrounds |
| Border | `#E5E7EB` | Card borders, dividers |
| Text Primary | `#111827` | Headings, body text |
| Text Secondary | `#6B7280` | Subheadings, captions, metadata |
| Text Inverse | `#FFFFFF` | Text on primary backgrounds |
| Muted | `#F3F4F6` | Subtle background fills |

## Typography

| Element | Font | Weight | Size | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| Display / Hero | Inter | 700 | 56 px | 1.1 | -0.02 em |
| Heading 2 | Inter | 600 | 36 px | 1.2 | -0.01 em |
| Heading 3 | Inter | 600 | 24 px | 1.3 | 0 |
| Subheading | Inter | 400 | 20 px | 1.5 | 0 |
| Body | Inter | 400 | 16 px | 1.6 | 0 |
| Small | Inter | 400 | 14 px | 1.5 | 0 |
| Caption | Inter | 500 | 12 px | 1.4 | 0.05 em |

## Spacing System

| Token | Value | Usage |
|---|---|---|
| Section Y | 96 px | Top and bottom padding for full sections |
| Section Y (compact) | 64 px | Reduced section padding |
| Container max | 1200 px | Max content width, centered |
| Grid gap | 32 px | Between cards in a grid |
| Card padding | 24 px | Inside cards |
| Stack | 16 px | Between stacked elements (icon → title → description) |

## Component Styling

### Buttons
- Border-radius: 8 px
- Padding: 12 px 24 px (vertical 12, horizontal 24)
- Font: 16 px, weight 600
- Primary: solid background `#5E6AD2`, white text
- Hover: background `#4F5BD0`, subtle transform translateY(-1 px)
- Transition: all 150 ms ease

### Cards
- Background: `#FFFFFF`
- Border: 1 px solid `#E5E7EB`
- Border-radius: 8 px
- Padding: 24 px
- Shadow: `0 1 px 3 px rgba(0,0,0,0.05)`
- No hover lift (keep flat)

### Navigation
- Sticky header, height 64 px
- Background: white with 80 % backdrop blur
- Border-bottom: 1 px solid `#E5E7EB`
- Links: 14 px, weight 500, secondary text color
- CTA button in nav: primary button style

## Layout Patterns

### Hero
- Full-width, centered content, max 720 px
- Headline centered, subheadline centered below
- CTA centered below subheadline
- Trust line below CTA in secondary text
- Optional: abstract geometric illustration behind (subtle, muted)

### Features
- Section heading centered above a 2×2 grid
- Each card: icon (24 px, primary color), title, description
- Cards equal height with consistent padding
- Mobile: single column

### Product Showcase
- Split layout: text left, image/mockup right
- Alternating on scroll (image left, text right)
- Large screenshot or illustration area with rounded corners

### CTA
- Full-width section with centered content
- Background: `#F9FAFB` or primary gradient (subtle)
- Large headline, smaller subheadline, primary CTA button

### FAQ
- Centered heading, stacked accordion items
- Each item: question (weight 600), answer (weight 400, secondary color)
- Subtle border between items
- No icons — just text and spacing

### Footer
- 4-column layout: logo/description, product links, company links, support links
- Small text (14 px), secondary color
- Top border divider
- Copyright line at bottom, centered

## Motion Guidelines

- Scroll-trigger: sections fade in (opacity 0 → 1, translateY 20 px → 0)
- Stagger: child elements fade in with 100 ms delay between each
- Timing: 400 ms ease-out for fade/slide
- Hover: buttons lift translateY(-1 px), 150 ms
- No decorative bounce or rotation — keep motion purposeful and subtle
