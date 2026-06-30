# OpenReal Text & Logo Layout Guide

**Version:** 1.0  
**Date:** June 29, 2026  
**Purpose:** Reusable layout patterns for image posts and video end cards  
**Brand Override:** OpenReal brand rules always supersede these patterns

---

## OVERVIEW

This guide documents proven layout patterns extracted from institutional tech design references. These are layout templates only—not style, content, or branding references.

**Key Principle:** Text + visual + logo balance, with clear hierarchy and professional spacing.

---

## LAYOUT PATTERNS

### Pattern 1: Left Text / Right Visual (Single Column)

**Use Case:** Headline + body copy on left, visual asset on right

**Layout Structure:**
- **Logo Placement:** Top-left corner, compact size (~80-120px)
- **Title Area:** Small colored accent line, then category/label above headline
- **Headline Text:** Left-aligned, left column, ~40-50% of width
- **Body Copy:** Below headline, left column, same ~40-50% width
- **Visual Asset:** Right column, ~50-60% of width, center-aligned within right column
- **Footer:** Full width, bottom, small text (website/branding)
- **Page Count/Carousel Number:** Top-right corner (e.g., "1/5")

**Margins:**
- Top: 40-50px safe margin (avoid crop)
- Bottom: 40-50px safe margin
- Left: 40-60px safe margin
- Right: 40-60px safe margin

**Text Hierarchy:**
1. **Category Label:** Small (12-16px), accent color, ALL CAPS, underline
2. **Headline:** Large (36-48px), bold/heavy, left-aligned, white/light
3. **Body Copy:** Medium (16-24px), regular weight, left-aligned, white/light
4. **Footer:** Small (12-14px), accent color, bottom-left

**Spacing Between Elements:**
- Category to Headline: 16-20px
- Headline to Body: 20-24px
- Body to Visual: 30-40px (horizontal gap)
- Visual to Footer: 30-40px (vertical gap)
- Footer text height: 20-24px

**Text Color:**
- Headline: White (#FFFFFF) or light (90%+ brightness)
- Body: White or light gray (#E0E0E0 or higher)
- Category: Accent color (e.g., cyan #4A7FC1 for OpenReal)
- Footer: Accent color

**Background:**
- Dark charcoal or near-black (#1A1A1A to #2A2A2A recommended)
- Clean, minimal, no competing patterns

---

### Pattern 2: Multi-Section Carousel (Numbered Sections)

**Use Case:** Multiple slides with section numbering, timeline, or progression

**Layout Structure:**
- **Top-Left:** Section number (e.g., "01", "02") + label (SMALL CAPS), accent color
- **Left Column:** ~20-30% width
  - Section number
  - Section label/title
  - Small accent underline
  - Brief description (2-4 lines)
- **Right Column:** ~70-80% width
  - Main headline
  - Visual asset or content area
  - Optional: Bottom caption or label

**Margins:**
- All sides: 40-60px safe margin (consistent across slides)
- Column gap: 30-40px

**Section Number Placement:**
- Top-left area, large (36-48px), accent color, bold
- Label below: Small (12-14px), ALL CAPS, accent color

**Headline Placement:**
- Right column, top area (~60-80px from top)
- Large font (32-44px), bold, white
- Left-aligned to right-column content

**Description Text (Left Column):**
- Below section label
- 12-16px, regular weight, light gray (#E0E0E0)
- 2-4 lines maximum
- Line-height: 1.5-1.6

**Visual/Content Area (Right Column):**
- Center-aligned or balanced within right column
- Leave breathing room (30-40px margin on all sides)

**Bottom Text:**
- Full width, centered
- 16-18px, white/light
- Optional: Small accent line above

---

### Pattern 3: Three-Column Grid (Benefits/Features)

**Use Case:** Feature highlights, benefits, or comparison blocks

**Layout Structure:**
- **Top Section:** Title + descriptor
  - Headline (32-48px, centered or left)
  - Accent line above/below
  - Brief description (2-3 lines, centered)

- **Grid Area:** 3 columns
  - Icon or visual above each item
  - Label below (12-14px, small caps)
  - Brief description (12-16px, center-aligned)
  - Equal spacing between columns (20-30px)

- **Bottom Section:** Closing statement
  - Centered, bold, 20-24px
  - Optional: Accent color on key word

**Column Width Calculation:**
- For 1280px width: (1280 - 120 left/right margin - 60 gap between columns) / 3 = ~360px per column
- Adjust based on visual asset size

**Spacing Between Columns:**
- Horizontal gap: 20-30px minimum
- Vertical gap: 30-40px between top section and grid

**Icon/Visual Size:**
- Keep consistent across all 3 items
- Suggested: 100-150px on-screen (responsive)

**Text Alignment:**
- Labels: Center-aligned
- Descriptions: Center-aligned
- Bottom statement: Center-aligned

---

### Pattern 4: End Card (Logo + CTA)

**Use Case:** Video end cards, closing slides, or call-to-action screens

**Layout Structure:**
- **Background:** Dark charcoal (#2A2A2A to #3D3D3D)
- **Top Section:** Optional branding or descriptor
- **Center:** Logo placement
  - Centered horizontally
  - ~20-30% from top (vertical center preferred)
  - Logo size: 150-250px width (scaled proportionally)

- **Bottom Section:** Website/footer
  - Website or CTA text
  - 14-16px, accent color
  - Centered, 60-80px from bottom

**Safe Area for Logo:**
- Center ±30% horizontally
- Vertical: 40% to 70% of height
- Ensure 40px clearance on all sides from frame edge

**Text Overlay Options:**
- Above logo: Company tagline (optional, 12-14px, accent)
- Below logo: CTA text (optional, 14-16px, white)
- Bottom footer: Website (required, 12-14px, accent)

**Logo Opacity:**
- Fully opaque (100%) on end cards
- Watermark on content: 40-60% opacity

**Decoration Elements:**
- Optional: Accent lines (1-2px, accent color) above/below text
- Keep minimal; focus on logo and text

---

## LOGO PLACEMENT RULES

### Top-Left Watermark (Content)
- **Size:** 60-100px width (scaled proportionally)
- **Position:** 30-50px from left, 30-50px from top
- **Opacity:** 40-60% (subtle, non-dominant)
- **Duration:** Entire video/image (not just beginning)
- **Purpose:** Consistent brand presence, subtle reminder
- **Avoid:** Overlapping text, blocking key content areas

### Centered Logo (End Cards)
- **Size:** 150-250px width (scaled proportionally)
- **Position:** Horizontal center, vertical center (or 20-30% from top)
- **Opacity:** 100% (fully visible, prominent)
- **Duration:** 2-5 seconds (end card segment)
- **Purpose:** Professional closing, strong brand statement
- **Avoid:** Obscuring important text, looking lonely (add footer text below)

### Multiple Logos (Avoid)
- **Rule:** Maximum 2 logos per layout
  - 1 watermark (subtle) + 1 centered (end card)
  - OR 1 watermark only (minimal branding)
- **Never:** Stack logos, overlap logos, or create competing focal points

---

## SPACING & MARGINS STANDARDS

### Safe Margins (All Content)
- **Broadcast Safe:** 40-50px minimum all sides (protects against overscan)
- **Mobile Safe:** 50-60px minimum all sides (text legibility)
- **Social Platforms:** 60px all sides (LinkedIn, Instagram crop tolerance)

### Text Spacing
- **Title to Subtitle:** 16-20px
- **Subtitle to Body:** 20-24px
- **Body paragraph spacing:** 12-16px between paragraphs
- **Bottom content to footer:** 30-40px

### Visual Asset Spacing
- **Asset to text:** 30-40px minimum
- **Asset to edge:** 40-60px (safe margin)
- **Between multiple assets:** 20-30px

### Grid Spacing
- **Column gap:** 20-30px
- **Row gap:** 30-40px
- **Item to edge:** 40-60px

---

## TEXT HIERARCHY & SIZING

### Recommended Font Sizes (Base 1280px width)

| Level | Size | Usage | Weight |
|-------|------|-------|--------|
| **Hero/Logo** | 36-56px | Main headline, opening title | Bold/Heavy |
| **Headline** | 28-40px | Section title, feature title | Bold |
| **Subheading** | 18-24px | Category, section label | Semibold |
| **Body** | 16-20px | Description, body copy | Regular |
| **Small Label** | 12-14px | Category label, footer, caption | Regular/Semibold |
| **Micro** | 10-12px | Carousel count, small text | Regular |

**Scaling for Different Widths:**
- 1920px: Multiply sizes by 1.2x
- 1080px: Multiply sizes by 0.9x
- 720px: Multiply sizes by 0.75x
- Minimum readability: Never below 12px for body text on any platform

### Line Height Standards
- **Headlines:** 1.1-1.2 (tight, impactful)
- **Body Copy:** 1.5-1.6 (readable, professional)
- **Small Text:** 1.4-1.5 (tight but legible)

---

## COLOR & CONTRAST STANDARDS

### Background Colors
- **Primary:** Dark charcoal (#2A2A2A to #3D3D3D)
- **Alternative:** Near-black (#1A1A1A to #1F1F1F)
- **Accent:** Brand color (OpenReal: #4A7FC1 cyan blue)

### Text Colors
- **Primary Text:** White (#FFFFFF) or near-white (#F5F5F5)
- **Secondary Text:** Light gray (#E0E0E0 to #D0D0D0)
- **Accent/Highlights:** Brand color (#4A7FC1)
- **De-emphasis:** Dark gray (#808080 to #A0A0A0)

### Contrast Ratios
- **Minimum WCAG AA:** 4.5:1 (text to background)
- **Recommended:** 7:1 (professional, assured readability)
- **Test:** All text on intended background

### Accent Color Usage
- **Category labels:** Accent color (#4A7FC1)
- **Underlines:** 1-2px accent color
- **Highlights:** Key words (single word max per section)
- **Footer text:** Accent color (website, branding)

---

## BALANCE & VISUAL WEIGHT

### Left-Right Balance (Text/Visual)
- **Text-Heavy:** Text ~40-50%, Visual ~50-60% ✓
- **Visual-Heavy:** Text ~25-35%, Visual ~65-75% (only for strong visuals)
- **Avoid:** Text >60%, Visual <40% (unbalanced)
- **Avoid:** Visual >80%, Text <20% (no messaging)

### Vertical Balance
- **Top Weight:** Logo + headline in upper 30% ✓
- **Visual Weight:** Main visual in center 40-70% ✓
- **Bottom Weight:** Footer in lower 10-15% ✓
- **Avoid:** Cramped bottom third (leave breathing room)

### Visual Hierarchy
1. **Most Important:** Logo (top-left), Headline (left-center)
2. **Secondary:** Body copy, visual asset (balanced left-right)
3. **Least Important:** Footer text (bottom), small labels

---

## SPECIFIC LAYOUT TEMPLATES

### Template: Hero + Descriptor + Footer
```
[LOGO]              
                    
[CATEGORY]          
[HEADLINE]          
[BODY COPY]         
                    
[VISUAL]            

─────────────────
[FOOTER TEXT]
```

**Dimensions (1280×720 base):**
- Logo: 80×80px @ (40, 40)
- Category: 12px, 40px from left, 120px from top
- Headline: 40px, 40px from left, 150px from top
- Body: 18px, 40px from left, 220px from top
- Visual: 300-400px, right column, centered
- Footer: 14px, full width, 680px from top

### Template: Numbered Section (Carousel Slide)
```
[SECTION 01]        
[Label]             
[Brief desc...]     
                    
                [HEADLINE]
                [VISUAL]
                
                [BOTTOM TEXT]
```

**Dimensions (1280×720 base):**
- Number: 48px, left 40px, top 50px
- Label: 12px, left 40px, top 110px
- Description: 14px, left 40px, top 140px
- Headline: 36px, right 50%, top 80px
- Visual: Center-right column
- Bottom text: 18px, centered below visual

### Template: End Card (Logo + CTA)
```
[Dark background]

        [LOGO]
        (150-200px)
        
    [WEBSITE TEXT]

───────────────
```

**Dimensions (1280×720 base):**
- Logo: 180×180px (scaled), centered @ (640, 360)
- Website: 16px, centered, 80px from bottom
- Background: Full frame, dark charcoal
- Breathing room: 40px minimum around logo

---

## RESPONSIVE SCALING

### For Different Canvas Sizes

**1920×1080 (16:9 Large)**
- Multiply all sizes by 1.2x
- Logo: 96-144px watermark, 200-300px end card
- Fonts: +20% size

**1280×720 (16:9 Standard)**
- Base sizes (this guide)
- Logo: 80-100px watermark, 150-200px end card
- Fonts: Base size

**1080×1080 (1:1 Square - Instagram)**
- Reduce margins to 30-40px
- Stack content vertically
- Logo: 70-90px watermark
- Text: Reduce font sizes by 10-15%

**1080×1920 (Vertical - Stories/Reels)**
- Full reflow to vertical layout
- Logo: 60-80px (top-left)
- Headline: Center-aligned, 32-40px
- Body: Center-aligned below headline
- Visual: Large, center-aligned, bottom 40%

**720×720 (Mobile)**
- Minimal margins (20-30px)
- Single-column layout
- Logo: 50-70px watermark
- Fonts: Reduce by 20-25%

---

## PITFALLS TO AVOID

### Text & Layout
❌ **Text overlap with visual** – Ensure 30-40px gap minimum  
❌ **Text too close to edge** – Always 40px+ safe margin  
❌ **Line height too tight** – Body copy should be 1.5-1.6x  
❌ **Font size too small** – Never below 12px for readability  
❌ **Too many text sizes** – Limit to 3-4 hierarchy levels  

### Logo & Branding
❌ **Multiple competing logos** – Maximum 2 (watermark + end card)  
❌ **Logo overlapping text** – Always clear separation  
❌ **Logo too large on watermark** – Keep 60-100px, not 150px+  
❌ **End card with no footer text** – Add website/CTA below logo  
❌ **Logo with wrong opacity** – Content: 40-60%, End card: 100%  

### Spacing & Margins
❌ **Cramped layout** – Always 40px+ safe margins  
❌ **Uneven spacing** – Use consistent grid (20-30px gaps)  
❌ **Text centered with no breathing room** – Center ± reasonable margins  
❌ **Bottom third cramped** – Leave 15-20% of height for footer  

### Visual & Color
❌ **Insufficient contrast** – Always test 4.5:1+ ratio  
❌ **Conflicting accent colors** – Stick to 1 accent color per slide  
❌ **Gray text on gray background** – Avoid low-contrast combos  
❌ **Too many visual assets** – Limit to 1-2 per layout  

---

## OPENREAL-SPECIFIC GUIDELINES

### Brand Colors (Override Reference)
- **Primary Accent:** #4A7FC1 (cyan blue)
- **Secondary Accent:** #3D3D3D (charcoal)
- **Background:** #1A1A1A to #2A2A2A (dark charcoal)
- **Text:** #FFFFFF (white) or #E0E0E0 (light gray)

### Logo Usage (Override Reference)
- **Logo Asset:** `assets/logo/logo-openreal.png` (official file only)
- **No AI-Generated Logos:** Use only official asset file
- **Watermark:** 65-90px width, 50% opacity, top-left (content)
- **End Card:** 150-200px width, 100% opacity, centered
- **Never:** Fake, duplicated, or distorted logo placements

### Forbidden Language (Override Reference)
- ❌ Marketplace, exchange, broker, trading, investment
- ❌ ROI, yield, profit, earnings, revenue
- ❌ Tokenization (unless institutional context)
- ✅ Infrastructure, ownership, compliance, private assets

### Tone & Copy Alignment
- **Institutional:** Professional, authoritative, serious
- **Technical:** Infrastructure-focused, compliance-first
- **Regulatory:** Audit-safe, documented, transparent
- **Ownership:** Control, custody, transparent records

---

## IMPLEMENTATION CHECKLIST

Before creating any image or video:

- [ ] **Layout Pattern:** Selected appropriate template (hero, carousel, grid, end card)
- [ ] **Logo Placement:** Top-left watermark + end card OR watermark only
- [ ] **Logo Size:** 65-90px watermark, 150-200px end card (not larger)
- [ ] **Safe Margins:** 40px minimum all sides (checked)
- [ ] **Text Hierarchy:** 3-4 levels maximum, consistent sizing
- [ ] **Color Contrast:** 4.5:1+ ratio verified
- [ ] **Font Sizing:** Base on 1280px, responsive scaling applied
- [ ] **Visual Balance:** Text 40-50%, Visual 50-60% (or adjusted pattern)
- [ ] **No Fake Content:** Official logo only, no generated branding
- [ ] **Compliance:** No forbidden language, OpenReal tone verified

---

## SUMMARY

**Key Takeaways:**
- Use proven layout patterns (left-text/right-visual, carousel, grid, end card)
- Logo: Small watermark (top-left, 40-60% opacity) + large end card (centered, 100% opacity)
- Text: Clear hierarchy (3-4 sizes max), 40-60% of width, left-aligned
- Spacing: 40px safe margins, 20-30px grid gaps, consistent throughout
- Colors: Dark charcoal background (#2A2A2A), white text (#FFFFFF), accent (#4A7FC1)
- No fake content: Official logo, OpenReal tone, institutional style
- Responsive: Scale fonts/spacing for different canvas sizes (1920, 1280, 1080, 720)

**OpenReal Overrides Everything:** Brand colors, logo usage, tone, and forbidden language always supersede layout patterns.

