# Devon Medical Supply Redesign — Visual Direction

## Reference Baseline

The supplied Devon Medical Supply shop page is the ground-truth content reference: a wholesale medical-supply catalog with a utility header, brand navigation, category/product browsing, sorting, product imagery, pricing, promotions, and company contact details. The redesign will retain this intent while improving hierarchy, findability, cart visibility, mobile ergonomics, trust cues, and scanability.

## Three Stylistic Approaches

### Approach 1

**Theme Name:** Clinical Field Guide  
**Very Brief Intro:** A calm, tactile wholesale experience inspired by professional clinical documentation and lab specimen labels. Cream paper, deep ink, and precise cobalt create confident navigation without sterile minimalism.  
**Probability:** 0.06

### Approach 2

**Theme Name:** Supply Room Modernism  
**Very Brief Intro:** A bright, spatial retail system that treats products like neatly organized equipment drawers, using crisp compartments and soft utility color. The atmosphere is direct, dependable, and operationally clear.  
**Probability:** 0.03

### Approach 3

**Theme Name:** Care Logistics Ledger  
**Very Brief Intro:** An editorial B2B storefront rooted in the visual language of procurement sheets, dispatch tags, and trustworthy healthcare logistics. Warm neutrals offset forest-green assurance and a distinct signal blue for action.  
**Probability:** 0.08

## Chosen Approach — Care Logistics Ledger

### Design Movement

The interface follows **contemporary editorial commerce with healthcare logistics cues**: considered type, strong information architecture, product-led shelves, and the tactility of a well-kept procurement ledger. It avoids generic SaaS patterns and the impersonal white-box storefront aesthetic.

### Core Principles

1. **Calm authority:** Every surface should communicate competence and purchasing confidence rather than urgency or hype.
2. **Operational clarity:** Search, categories, filters, quantities, and cart access are surfaced early and remain easy to understand.
3. **Editorial rhythm:** Information is organized in varied bands, shelves, and label-like modules instead of a uniformly centered card grid.
4. **Honest utility:** Pricing, stock framing, and product details are legible at a glance with no ornamental clutter competing against them.

### Color Philosophy

Soft **ledger cream** creates an approachable wholesale environment that reduces visual fatigue during repeat purchasing. **Ink navy** anchors important copy and institutional trust. **Surgical cobalt** is reserved for actions, focus states, and wayfinding, making the interaction color unmistakable. **Field green** appears in compact verification and service cues, signalling care and reliable fulfillment rather than promotional excess.

### Layout Paradigm

The storefront uses a **merchant’s workbench** structure. A slim service ledger runs across the top, followed by a large split hero with a left-aligned narrative and a product-supply illustration. Below it, a categorical rail acts as a visual route map. The catalog is a two-column composition at large screens: a steadfast filtering drawer on the left and varied product shelves on the right. Product cards align as usable inventory records rather than floating tiles.

### Signature Elements

1. **Ledger rules:** Fine dashed and solid separator lines organize actions and product metadata like practical order forms.
2. **Inventory stamps:** Small, square status chips identify certifications, savings, or bulk suitability with restrained color blocks.
3. **Route labels:** Uppercase micro-labels and directional arrow glyphs provide gentle wayfinding across sections.

### Interaction Philosophy

Interactions should feel like selecting equipment from an organized supply room: immediate, understandable, and controlled. Hover states lift content only slightly, product images remain stable, and cart feedback is explicit. Search and filtering expose options without hiding users in modal-heavy flows. Mobile controls use a bottom-drawer pattern with large tap targets.

### Animation

Motion is restrained and practical. Page elements enter with short, staggered opacity and vertical movement under 280ms. Cards shift by no more than 3px on hover. Filter drawers and the mobile menu slide in with a 220ms `cubic-bezier(0.23, 1, 0.32, 1)` transition. Buttons use a 120ms press scale of `0.97`. All non-essential motion respects `prefers-reduced-motion`.

### Typography System

**DM Serif Display** provides the human, editorial voice for large headings and selective product/category titles. **Manrope** supplies legible operational copy, labels, prices, and interface controls. Headings use a compact, high-contrast scale with left alignment; labels are small, letter-spaced, uppercase, and never used for long copy. Numbers and prices use tabular figures for quick comparison.

### Brand Essence

**Devon Supply is the organized wholesale partner for teams that need clinical essentials without the purchasing friction.**  
Personality: **assured, practical, considered.**

### Brand Voice

Headlines are direct and patient; CTAs are specific to the next task; microcopy is transparent about procurement and delivery. Avoid vague, motivational, or generic ecommerce filler.

> “Order clinical essentials with a clearer line of sight.”

> “Build a cart that keeps your team supplied.”

### Wordmark & Logo

The mark is a **nested supply-cross monogram**: two offset, rounded ledger tabs form an abstract medical cross and the negative space of a delivery label. The accompanying wordmark uses a compact custom-style serif treatment, with “DEVON” aligned above “SUPPLY” in the product header.

### Signature Brand Color

**Dispatch Cobalt — #155EEF**: the ownable action blue used for cart movement, selected states, and high-intent interaction.
