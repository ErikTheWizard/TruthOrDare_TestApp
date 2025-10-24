# Truth and Dare Web Application - Design Guidelines

## Design Approach

**Hybrid Approach**: Material Design foundation with playful card game aesthetics inspired by interactive party games (Jackbox, Heads Up). Focus on immediate usability, touch-friendly interactions, and creating an intimate, engaging atmosphere for adult social connection.

**Key Design Principles**:
- Mobile-first responsive design (primary use case: phones during gatherings)
- Generous touch targets for easy selection
- Clear visual feedback for all interactions
- Sophisticated yet playful aesthetic matching mature content
- Single-page app with dynamic content reveals

---

## Core Design Elements

### A. Typography

**Font Families**:
- Primary: 'Inter' or 'DM Sans' (Google Fonts) - Clean, modern sans-serif for UI elements
- Accent: 'Playfair Display' or 'Crimson Pro' - Elegant serif for question/dare text to add sophistication

**Hierarchy**:
- App Title: 48px (mobile) / 64px (desktop), accent font, bold
- Section Headers: 24px, primary font, semibold
- Question/Dare Text: 20px (mobile) / 24px (desktop), accent font, regular, leading-relaxed
- Buttons: 18px, primary font, medium
- Meta Text: 14px, primary font, regular

### B. Layout System

**Spacing Units**: Use Tailwind units of **4, 6, 8, 12, 16** (e.g., p-4, gap-8, m-12, space-y-16)

**Container Structure**:
- Max width: max-w-2xl (optimal for readability and mobile)
- Centered layout: mx-auto
- Padding: px-4 md:px-6 (consistent breathing room)
- Vertical rhythm: space-y-8 for sections, space-y-4 for related elements

**Card-Based Layout**:
- Central card container for displaying truth/dare content
- Min height: min-h-64 to prevent jarring size changes
- Rounded corners: rounded-2xl for main cards, rounded-xl for buttons
- Shadows: shadow-xl for main card, shadow-lg for interactive elements

---

## C. Component Library

### Navigation/Header
- Centered app title with subtle decorative elements (hearts, stars using icons from Heroicons)
- Tagline beneath: "Deep Connection Game for Adults"
- Minimal, no traditional navigation needed

### Game State Display
- Round counter badge (pill-shaped): "Round 3" or "Questions Asked: 5"
- Category indicator (Truth/Dare) with icon distinction

### Primary Card Component
**Truth/Dare Display Card**:
- Large, centered card with generous padding (p-8 md:p-12)
- Card flip animation using CSS transforms (rotate-y)
- Content structure:
  - Category label at top (Truth/Dare with icon)
  - Question/dare text center-aligned
  - Decorative quote marks or subtle accent elements
  
### Button System

**Choice Buttons** (Truth/Dare Selection):
- Large, prominent sizing: py-6 px-12
- Full-width on mobile (w-full), side-by-side on tablet+ (grid grid-cols-2 gap-4)
- Icon + text combination (Heroicons: 'ChatBubbleLeftRightIcon' for Truth, 'FireIcon' for Dare)
- Distinct visual treatment for each option

**Action Buttons** (Next, Reveal, etc.):
- Medium sizing: py-4 px-8
- Centered placement below main card
- Clear labels: "Next Question", "Reveal Truth", "New Dare"

**Secondary Actions**:
- Smaller text buttons: "Skip", "Restart Game"
- Positioned at bottom with reduced visual weight

### Icon Usage
- **Library**: Heroicons (via CDN)
- **Applications**:
  - Truth: ChatBubbleLeftRightIcon or QuestionMarkCircleIcon
  - Dare: FireIcon or BoltIcon
  - Next/Forward: ArrowRightIcon
  - Restart: ArrowPathIcon
  - Decorative: HeartIcon, SparklesIcon for accents

### Animation Guidelines

**Card Reveals** (Primary interaction):
- 3D flip animation (rotateY 180deg) with 0.6s duration
- Ease-in-out timing function
- Scale slightly on reveal (scale-105) for emphasis

**Button Interactions**:
- Subtle scale on hover/active: hover:scale-105 active:scale-95
- Smooth transitions: transition-all duration-200

**Entry Animations**:
- Fade-in and slide-up for initial card appearance
- Staggered animation for choice buttons (0.1s delay between)

**Avoid**: Complex scroll-triggered animations, excessive particle effects, auto-playing animations

---

## D. Page Structure

### Single-Page Layout Flow

**Top Section** (sticky or fixed):
- App branding and title
- Round/progress indicator

**Main Game Area** (centered, takes focus):
1. **Start Screen**:
   - Welcome message with brief instructions
   - Two large choice buttons (Truth | Dare)
   - Optional: "About this game" collapsed section

2. **Active Game State**:
   - Current category display
   - Main card with question/dare (animated reveal)
   - "Next" action button
   - Quick access: "Switch to Truth/Dare" toggle

3. **Interactive Elements**:
   - Smooth transitions between states
   - Clear visual feedback for selections
   - Undo/back functionality accessible but not prominent

**Footer Section**:
- Restart game option
- Made with ❤️ attribution
- Minimal, non-intrusive

---

## E. Responsive Behavior

**Mobile (base - 375px+)**:
- Single column layout
- Full-width buttons stacked vertically
- Card padding: p-6
- Font sizes optimized for readability at arm's length

**Tablet (md: 768px+)**:
- Truth/Dare buttons side-by-side (grid-cols-2)
- Increased card padding: p-10
- Slightly larger typography

**Desktop (lg: 1024px+)**:
- Max content width maintained (max-w-2xl)
- Enhanced shadows and depth
- Hover states become more pronounced
- Optional: subtle background pattern or gradient

---

## F. Accessibility & Usability

- High contrast text ratios (maintain WCAG AA minimum)
- Focus states: Prominent ring-2 ring-offset-2 on all interactive elements
- Touch targets: Minimum 44x44px for all buttons
- Keyboard navigation: Tab through options, Enter to select, Escape to go back
- Screen reader labels: aria-labels for icon buttons
- Semantic HTML: proper heading hierarchy, button elements for interactions

---

## G. Content Presentation

**Question/Dare Formatting**:
- Clear distinction between prompt and any sub-instructions
- Use italic or reduced opacity for meta-information
- Line breaks for multi-part questions
- Maximum text length per card: ~150 characters for optimal readability

**Visual Rhythm**:
- Consistent spacing between elements maintains flow
- Cards breathe with generous internal padding
- White space creates focus on current question
- Category indicators help users track game state

---

This design creates a sophisticated, engaging party game experience that facilitates deep adult connections through thoughtful visual hierarchy, smooth interactions, and mobile-optimized usability.