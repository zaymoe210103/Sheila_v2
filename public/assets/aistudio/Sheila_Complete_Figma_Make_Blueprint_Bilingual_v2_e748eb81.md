# Sheila — Complete Figma Make Design Blueprint (Bilingual v2)

**Business:** Sheila — Lady's Life, Lady's Choice  
**Deliverable:** Multi-page premium women's fashion e-commerce frontend prototype, fully bilingual (English EN + Myanmar MY); first-visit EN default  
**Audience:** Primarily women aged 30–45+  
**References:** UNIQLO Thailand for clear fashion shopping and Sephora Thailand for filters, brand navigation and promotion discovery. Inspiration only; not copying.

## A. Requirement Analysis

### Product vision
Design a cohesive editorial luxury-shopping experience, not isolated static screens. The core outcomes are confident product discovery, polished variant-aware photography, low-friction cart, transparent pricing, predictable account behavior, accessible mobile shopping, and seamless EN/MY content that stays consistent across every page and interaction.

### Product rules
- The whole website supports English (EN) and Myanmar (MY) through one central dictionary; default EN on first visit regardless of browser or location.
- Header and mobile language switcher reads `EN | မြန်မာ`, changes UI immediately without reload, and persists in localStorage through all routes and sessions.
- All customer-facing labels, copy, dialogs, validation messages, form feedback, product descriptions, chat scripts, FAQ answers, demo warnings and accessibility labels have EN and MY versions. Preserve official brand/product names, user-entered text, and original-language customer reviews.
- Shoppers may browse, search, filter, view Product Detail and add to Cart as guests.
- Wishlist and Profile require login. Checkout requires login *only after* Proceed to Checkout.
- Guest cart and intended destination survive login. Wishlist add intent from a product card/detail should also survive login.
- A selected product color determines its image set; selecting a color resets gallery index. A priced cart line is unique by product+color+size.
- Cart quick-add from a card must request a size if the product has sizes, otherwise it would create an invalid variant.
- A user can save no more than three addresses; when one or more exist exactly one is default, and when none exist there is no default.
- All interactive affordances should produce real prototype feedback. Prototype success must not be represented as a backend transaction.

### Unresolved business information and provisional assumptions
| Topic | Prototype decision / unresolved production question |
|---|---|
| Market, language and currency | **Bilingual is confirmed:** EN default, MY selectable and persistent. MMK remains a configurable **demo currency**; confirm actual market and currency before launch. |
| Catalog, photos, SKU structure | Fictional and Sheila-owned demo catalog with 30+ seeded items; production catalog TBD. |
| Third-party brands | Fictional sample brand labels only; no claim of external partnerships. |
| Store details and socials | Explicit placeholders; do not invent contact information or locations. |
| Shipping, payment, taxes | Shipping calculated later / labeled estimates, no fabricated gateway, tax policy TBD. |
| Return policy, FAQs | Illustrative placeholder policy text, not an official promise. |
| Reviews | Clearly labeled fictional demo testimonials. |
| Customer support | Simulated chat UI; real AI, live agents and order status require integrations. |
| Second address phone | Show both requested phone fields; treat second as optional in demo pending business clarification. |
| Authentication | Functional demo flow only, no real secure user management. |

### Priority
Tier 1: header/mega menus; Shop filters; cards with multi-color images; Product Detail; guest cart / checkout gate. Tier 2: profile/address management, wishlist, responsive mobile. Tier 3: contact, FAQ, testimonials, chat and additional merchandising refinements.

## B. Website Sitemap

```text
/
├── Home
├── /shop
│   ├── Category filter (?category=shirts)
│   ├── Brand filter (?brand=sheila-atelier)
│   ├── Sale filter (?sale=true)
│   ├── New arrivals (?new=true)
│   └── Search / combined filters / price / sort
├── /products/:slug
├── /contact
├── /faq
├── /login
│   └── /forgot-password (demo-only)
├── /register
├── /cart
├── /checkout [requires login]
├── /order-confirmation [demo only]
└── /profile [requires login]
    ├── Profile Information
    ├── Address Management
    ├── Change Password
    └── /profile/wishlist [requires login]
```

Header: Home, Products, Brands, Sale, Contact, search, cart, wishlist, profile, and globally available compact `EN | မြန်မာ` selector (also on mobile). The Products/Brands/Sale mega menus share `/shop` filtered routes; individual product links go to `/products/:slug`. Footer adds FAQ and contact/social placeholders. Support widget is global.

## C. User Flows

1. **Guest shopping:** Home/Shop → product listing → swatch or image carousel → Detail or Quick Add → size/variant → Cart → quantity edits. No login required.
2. **Guest checkout:** Cart → Proceed to Checkout → Login/Register with safe `returnTo` → preserve/merge Cart → Checkout → default shipping address → prototype Place Order → clearly labeled demo confirmation.
3. **Authenticated shopping:** Browse/search → product → variant → cart and/or wishlist → checkout without interruption.
4. **Wishlist:** Guest heart → Login → complete pending save or arrive at Wishlist; authenticated heart toggles save/removal → Wishlist grid → add via variant-aware Quick Add.
5. **Mega-menu product discovery:** Products/Brands/Sale dropdown → category or brand prefilter → combined Shop filters → Product Detail. Product names in menus link directly to the matching item.
6. **Search:** Header typing → image/name/brand/price suggestions → specific Detail; or View All → `/shop?q=...`; Shop search narrows filters further.
7. **Account management:** Login → Profile → edit/cancel/save identity → add/edit/delete up to three addresses, set default → Change Password demo → Wishlist.
8. **Mobile:** Compact navigation → search or filter drawer → product gallery with swipes → visible Quick Add controls → Cart → auth-gated Checkout.

9. **Language choice and persistence:** Initial visit with no saved preference → EN. Choose မြန်မာ in header → every visible label, status, notification, FAQ/chat reply and product description updates immediately; navigate from Shop to Cart and Login → MY remains; refresh → MY remains; choose EN → English returns with cart/filter/auth/form data intact.
10. **Original-language reviews and user input:** Change UI language while a customer review, typed address or chat message is shown → UI chrome translates but original text stays untouched; product/brand proper names and the Sheila slogan remain unchanged.

## D. Design System Specification

| Foundation | Specification |
|---|---|
| Brand palette | White `#FFFFFF`, magenta `#FF00FE`, green `#05A652`. |
| Neutrals | Ink `#1D1D1F`, text `#3F3B40`, muted `#6C676B`, line `#E9E6E8`, canvas `#F8F7F6`. |
| Contrast | Use darkened magenta/green for fine text; avoid small white-on-bright-accent text; aim for WCAG AA text contrast. |
| Type | EN: Cormorant Garamond editorial headings + DM Sans/Inter for UI/body; MY: Noto Sans Myanmar / Pyidaungsu-compatible Unicode fallbacks, correct complex-script shaping and generous line heights. |
| Type sizes | Hero 60–76px desktop / 36–46px mobile; H1 44–56px, H2 34–42px; body 16–17px. |
| Spacing | 4/8px rhythm; tokens 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96. |
| Widths | Max 1280–1360px; desktop gutters 32–48px, tablet 24px, mobile 16–20px. |
| Corners and elevation | Image 4–6px, control 8px, dialog 12px; subtle borders and rare soft shadows. |
| Motion | Restrained 150–250ms with reduced-motion support. |
| Grid | 4-col desktop; 2–3 tablet; 2 mobile, adaptive below 360px. |
| Icons / touch | Consistent line icons; >=44px practical touch targets; visible focus and labels. |
| Breakpoints | Mobile <=767px; tablet 768–1023px; desktop >=1024px; wide >=1440px. Test both EN and MY at 320/375/768/1024/1440px. |

**Imagery:** tasteful fashion editorial hero photography with clear safe area for lower-left copy; product photos consistent 3:4 and per-color alternate angles; sample customer avatars clearly demo. **Voice:** quiet, polished, descriptive rather than over-promotional. **Accessibility:** structured headings, semantic form labels, readable validation, focus management, keyboard menus, high-contrast states and swatches labeled by both name and visual indicator.


### Bilingual visual / state requirements
- White-first premium aesthetic and color tokens apply equally to both languages. The switcher is small, elegant, unobtrusive and shows an active state without flags.
- Maintain ONE component library, ONE page hierarchy and ONE route set. Do not generate separately designed English and Myanmar sites.
- EN can use editorial serif display headings; Myanmar Unicode text must render in Noto Sans Myanmar or a comparable proper Unicode font. Myanmar line height about 1.7–1.9, flexible button widths, adaptive headings, no clipped marks or broken syllables, no mobile horizontal scrolling.
- All locale-aware content should resolve through a global `t(key, params)` function + localized product/promotion/FAQ datasets. Persist `sheila.locale` (`en`/`my`) via localStorage, never auto-detect. User-generated reviews and typed inputs do not auto-translate. Keep navigation/query/current cart unchanged when switching.
- In localized modes translate aria-labels, modal titles, toast, loading/empty/error states and demo explanations—not just visible navigation.

## E. Page-by-Page Specification

### E1. Home `/`
Purpose: luxury-first brand introduction with shopping opportunities. Sections in strict order: Hero Carousel → Best Sellers → Limited-Time Promotion → New Arrivals → Featured Brands → Testimonials. Hero includes 3–4 photo slides, bottom-left title and description, optional CTA, arrows, dots; cards and banners link to filtered Shop or real Detail. States: selected slide, hover/focus controls, touch swipe, reduced-motion, testimonial carousel. Mobile: shorter hero, readable text overlay, fluid 2-column cards and stacked campaign text.

### E2. Shop `/shop`
Purpose: searchable multi-category product discovery. Structure: breadcrumb + heading + result count + product search + sort toolbar; left desktop filter rail and grid; mobile filter drawer. Filters: sale, new arrivals, multiple categories, multiple brands, min/max slider/input, name query. Real combination, selected removable chips, Clear All, URL sync. Sort Featured, Newest, ascending/descending price and Best Selling. States: active filters, out-of-range correction, empty results, skeleton if loading, disable invalid price. Desktop four columns, tablet three/two, mobile two.

### E3. Product Detail `/products/:slug`
Purpose: visual confidence and purchase selection. Gallery with main image, thumbnails, arrows, per-color sets and optional lightbox; brand/name/description/prices; selected color, size, stock, quantity, Add to Cart and wishlist. Accordion details: Description, Materials, Size Guide, Care, Delivery, Return. States: unselected size validation, sold-out variant, active swatch, quantity cap, add confirmation, auth-gated wishlist. Desktop split gallery/details, mobile stacked with large accessible actions and optionally non-obstructive sticky CTA.

### E4. Contact `/contact`
Purpose: trustworthy support entry. Cards for address, phone, email, hours, social channels; explicitly placeholder map; contact form Name, Email, Phone, Subject and Message; separate Immediate Help. States: field errors, sending simulation, demo success/error, no fake submitted message. Mobile: single-column contact cards and form.

### E5. Login `/login`
Purpose: demo authentication. Email/password, show/hide, Remember Me, Forgot Password and Register link. States: required/error, simulated loading, success, redirect to safe return destination; if already signed in, Profile. Mobile: simple single-column form.

### E6. Register `/register`
Purpose: demo account entry. Name/email/password/confirm, validations, sign-up action and Login link; success navigates to Profile or pending destination. Never store raw passwords. Responsive calm form with suitable input keyboard types.

### E7. Shopping Cart `/cart`
Purpose: review and edit cart before checkout. Variant-specific rows with thumbnail, color, size, unit price, qty, subtotal and remove; summary displays subtotal, noncommittal shipping, estimated total, Continue Shopping, Proceed to Checkout. Guest cart permitted. States: empty, increment/decrement, stock cap, remove feedback, estimated totals; stacked mobile rows.

### E8. Checkout `/checkout`
Purpose: address confirmation and demo order placement. Protected route, shipping address/default selector, Add Address from profile state, product/order recap, subtotal, shipping/total, Place Order. States: no address, invalid cart, disabled Place Order, demo confirmation, no real payment. Desktop summary side-by-side; mobile stacked with total prominent.

### E9. Profile `/profile`
Purpose: account self-service. Sidebar/tabs with Information, Addresses, Wishlist, Change Password. Profile photo/name/email edit/save/cancel; password current/new/confirm with validation. Addresses require Name, detailed text and 2 phone fields; max 3; exactly one default whenever nonempty; enforce create/edit/delete/set default. States: empty, max limit, editing, delete confirmation, password form errors. On mobile use tabs or stacked navigation.

### E10. Wishlist `/profile/wishlist`
Purpose: saved items. Auth protected, grid using reusable product cards, Remove, View Detail, Add to Cart through size-aware Quick Add. States: empty CTA, saved/unsaved heart, guest redirect. Mobile two-column grid and persistent accessible save controls.

### E11. FAQ `/faq` (recommended)
Purpose: self-service answers for Orders, Payments, Shipping, Returns, Sizing, Account. Collapsible accessible accordion with sample-policy labeling. States: open/closed, focus, no-result if search supported.

### E12. Order Confirmation `/order-confirmation` (recommended)
Purpose: close the demo journey. Show demo-only confirmation and items/estimated totals with unambiguous notice: no live order or payment was processed. Link to Home and Shop.

### Sitewide
Header mega menus, interactive search dropdown, floating AI/Human chat switcher, premium footer, feedback toasts, dialogs, loaders, disabled, error and empty states should share design and behavior. Chat is a simulated frontend-only experience with seeded popular questions, not live AI or agent availability.


### Mandatory bilingual coverage by page
| Page/area | EN + MY coverage checklist |
|---|---|
| Header, search, mega menus | Nav, all product/category menu labels, search suggestions and empty result, cart/wishlist/profile accessible icon names, language selector and menu states. |
| Home | All hero headlines/descriptions/buttons, six merchandising section titles/descriptions, promo validity, badges and review interface; leave reviews in their original language. |
| Shop | Breadcrumb, filters and individual options, category labels, sort, price range, count, removable chips, Apply/Clear All, search and empty/error/loading states. |
| Product Detail and cards | Product descriptions, variant/color names when generic, sizes, stock, price/discount labels, Quick Add, required size error, cart/wishlist confirmations, every accordion heading and body. |
| Login/Register/Reset | All prompts, field labels/placeholders, password show/hide, errors, validations, success notices, demo auth disclosures and return-flow messaging. |
| Profile / Addresses / Wishlist | Tab labels, profile edit/save/cancel, up to three addresses/default prompts, phone fields, warnings, password changes, empty wishlist and saved state toasts. |
| Cart / Checkout / Confirmation | All order line labels, quantity, remove, subtotal/shipping/total, address selection, empty cart, proceed/place order, no-real-payment warnings and confirmations. |
| Contact | Contact info/business hours/map placeholder, subject choices, immediate-help section, contact form validation/success/failure and not-sent demo disclosure. |
| Chat / FAQ | AI/Human tabs, welcome, popular questions and replies, send/close/minimize, every FAQ group/question/answer and mode/empty states. |
| Footer / global | Brand description, quick links, contact/social labels, localized copyright, privacy/demo labels, toasts, dialogs, error messages, not-found page and accessible labels. |

**Localized copy guidance:** professional, natural customer-friendly Myanmar; avoid literal translation. Original product and brand names unchanged unless expressly localized. Fictional customer reviews retain their submission language. User-entered form/address/chat content stays as authored. English remains the default unless a valid stored preference is `my`.

## F. Reusable Component Specification

**Foundations:** translation dictionaries (`en` and `my`); `LanguageProvider` / global locale state; `t(key, params)`; localStorage restoration (`sheila.locale`); locale switcher; translated aria/validation/toasts; Unicode font and layout helpers; tokenized type scale; responsive Container/Grid; route-aware Link; button variants; link buttons; input/textarea/select/checkbox; price display; status/badge; icon system; toast; modal/dialog; bottom sheet; accordion; skeleton; empty state.

**Navigation:** Header; desktop hover/click/focus MegaMenu; mobile Drawer with nested lists; SearchDropdown with keyboard navigation; Breadcrumb; Footer; SupportLauncher.

**Commerce:** ProductCard with image-carousel state per card; ProductGallery and ThumbnailRail; ColorSwatchGroup; VariantSizeSelector; QuickAddSheet; QuantityStepper; WishlistToggle; SalePrice; FilterSidebar/Drawer with URL state; ActiveFilterChip; SortSelect; CartItem; CartSummary; AddressCard/Form; CheckoutSummary.

**Interaction contracts:**
- **Locale switcher:** on any route toggles `EN | မြန်မာ` live, saves preference, preserves current view/query/cart/form/login/filters, updates all labels, dynamic feedback, chat/FAQ and accessible text; no browser/location auto-detection.
- **Translation data:** centralized complete keys; localized product/promotion/FAQ descriptions; unchanged brand/product names and user-generated reviews; fallback/error detection for missing keys.

- **Product carousel:** images bound to selected color; arrows change only active set, swatch changes reset image index; accessible color name.
- **Quick Add:** selected size mandatory when product has sizes, stock-aware, success toast and synced cart count.
- **Wishlist toggle:** auth required; pending intent honored after demo login, else visible success/undo feedback.
- **Shop filters:** selection reflected in URL, result count, chips and grid; multiple filters compound; Clear All truly resets.
- **Address manager:** add/edit/delete/default all update Profile and Checkout; 3-address limit and default invariant enforced.
- **Auth guard:** only Checkout, Profile and Wishlist protected; Cart never protected; safe internal return paths.
- **Chat:** open/minimize/close, independent conversation per mode, suggestions send sample answers without a fabricated live service.
- **Accessibility and mobile:** every hover-only control has a visible touch equivalent; keyboard focus and dialogs are managed.

## G. Final Figma Make Master Prompt — Complete Bilingual Build Brief

Copy the following self-contained prompt directly into Figma Make. Every language requirement is part of the build, not a later optional patch.

---

# SHEILA — Figma Make Master Prompt (EN + မြန်မာ Edition v2)

## 0. Your role, deliverable, and implementation rules
Act as a senior product designer, luxury-fashion e-commerce art director, UX architect, accessibility specialist, and front-end prototype engineer. Build a cohesive, polished, multi-page, responsive and INTERACTIVE Figma Make prototype for a women's fashion e-commerce brand named **Sheila**. Slogan: **Lady's Life, Lady's Choice**.

THIS IS A BUILD BRIEF, NOT A REQUEST FOR A STATIC WIREFRAME. Create the usable prototype/web experience, with meaningful page transitions and working local demo interactions supported by the environment. Prioritize visual excellence and consistent behavior across pages. If a requested action requires a backend or external integration, model an honest, clearly labeled demo state rather than falsely claiming the real service exists. Do not stop after generating the homepage. Do not produce unrelated, one-off page designs. Build a reusable design system, shared product dataset, global state, and routable pages.

Before implementing, internally plan component architecture and route relationships; then implement in coherent stages. Favor maintainable components, data-driven UI, semantic markup and responsive CSS layout. Do not require third-party credentials, real payment gateways, an actual database, or a backend. Avoid dead links and dead buttons. If a destination has no production backend, create a meaningful prototype view explaining the demonstration state.

## 1. Brand strategy and art direction
Brand: Sheila. Slogan: Lady's Life, Lady's Choice. Business: premium women's fashion e-commerce. Audience: primarily women approximately 30–45+, who want elegant everyday wear, quality, comfort, confident style, and efficient shopping. Categories: Shirts, T-Shirts, Dresses, Blouses, Pants, Skirts, Handbags, Shoes, Accessories and other suitable women's fashion items.

Visual mood: quiet luxury meets contemporary accessible fashion; sophisticated but welcoming; feminine without excessive decoration; editorial but shoppable; minimalist, trustworthy, calm and breathable. Avoid a youthful fast-fashion aesthetic, infantilizing details, busy gradients, heavy shadows, glassmorphism, crowded cards, overuse of saturated accents or excessive animations.

Inspiration: UNIQLO Thailand (https://www.uniqlo.com/th/th/) for structured browsing and merchandising; Sephora Thailand (https://www.sephora.co.th/?language=en) for product/brand discovery and promotional filtering. Do not copy logos, layouts, proprietary images, or identities from either website. Sheila must be distinctive.

Use editorial fashion photography with tasteful styling, women in the approximate target age range plus inclusive age and body representation, natural poses, polished styling, clean backdrops and wardrobe close-ups. Hero photos should allow lower-left text placement. Product imagery must consistently use a 3:4 portrait ratio, including realistic alternate angles and relevant per-color images. Use rights-cleared imagery or suitably labeled placeholders; never present third-party assets or partnerships as authenticated brand assets.

## 2. Design system — explicit foundations
Primary brand: #FFFFFF (dominant surfaces and canvas). Secondary magenta: #FF00FE (selective signature accents for swatches, selected outlines, promotional markers and decorative rules). Accent green: #05A652 (positive confirmation, inventory and complementary brand signals). Supporting neutrals: ink #1D1D1F, heading #242024, body #3F3B40, muted #6C676B, subtle border #E9E6E8, warm gray canvas #F8F7F6, soft beige #F5F1EC. Include darkened accessible variants of the brand magenta and green for small text when needed; don't use #FF00FE or #05A652 as low-contrast body text on white. Main solid CTA: deep ink with white text; secondary: white with ink outline; magenta is an accent, not the background of large blocks. Use AA-readable contrast targets, clear focus indicators, and legible error messaging.

Typography: choose Cormorant Garamond or an equally refined editorial serif for **English** campaign headings and selected section titles, paired with DM Sans / Inter or equivalent clean sans-serif for English navigation, product labels, forms and body. Use `Noto Sans Myanmar` or a similarly robust Myanmar Unicode font for Myanmar text, with graceful local fallbacks. Use reliable font fallbacks. Suggested hierarchy: desktop hero 60–76px (responsive clamp), H1 44–56px, H2 34–42px, H3 24–28px, body 16–17px with 1.5–1.65 line-height, utility 13–14px, captions never illegibly small. Mobile hero 36–46px and sections 28–34px. Prices must be immediately scannable. Do not overuse uppercase or tracking.

Spacing: 4/8px base system with tokens 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96. Container maximum 1280–1360px, desktop horizontal padding around 32–48px, tablet 24px, mobile 16–20px. Consistent alignment and rhythm; vertical homepage section spacing 72–104px desktop / 48–64px mobile. Buttons 44–48px minimum height. Borders 1px light neutral. Radii: 4–6px on editorial imagery, 8px controls, 12px modest modal surfaces; avoid overly bubbly styling. Shadows minimal, use only for layered dropdowns/drawers/modals. Icons: consistent thin-line icons with coherent 20–24px strokes. Motion: restrained ~150–250ms; respect reduced-motion preference.

Responsive breakpoints: mobile 320–767px, tablet 768–1023px, desktop >=1024px, expansive desktop >=1440px. Fluid layout. Product grid: 4 columns desktop, 3 or 2 on tablet as space allows, 2 on normal mobile screens with compact typography and controls; allow 1 column on unusually narrow screens if necessary. Minimum touch targets 44x44px. No horizontal overflow. Maintain product images and controls at all sizes.

Shared global elements: centralized global locale state and an accessible `EN | မြန်မာ` header/mobile language selector; optional thin announcement bar (no invented shipping guarantees), consistent sticky or softly sticky header, breadcrumb where applicable, footer, floating support/chat launcher, modal/dialog portal, toast system, global cart and auth states. Use a coherent component library, not duplicated components per page. The entire experience must be bilingual: English default; Myanmar available through the persistent global header switcher; every displayed string and message localized.

## 3. MANDATORY bilingual localization system — English (EN) + Myanmar (MY)
This section is NON-NEGOTIABLE and applies to **every** route, shared component, popup, generated string, validation message, empty/loading/error state, promotional label, chat/FAQ reply, toast and simulated system notification. Build ONE shared website with two locale options; never duplicate full English and Myanmar page trees. Complete translations are a functional acceptance requirement, not optional design polish.

### 3.1 Language behavior and persistence
- Supported locale identifiers: `en` (English) and `my` (Myanmar). Visible switcher text exactly **`EN | မြန်မာ`** (or an elegant compact segmented control/dropdown displaying the same two options). Do not show country flags: language is not nationality. EN must be **the default on a first visit** without a stored preference, including the initial paint. Never infer locale from `navigator.language`, browser language, operating-system language, IP address, GPS, country, or device location. No forced geo-redirect.
- Put the switcher in the common desktop header near search/account actions without crowding; include it within the mobile header or mobile navigation drawer and make it discoverable on every route. Use a segmented toggle or dropdown styled as a native premium Sheila component; show a visually obvious but restrained selected state, keyboard focus and accessible labels, `aria-pressed` or `aria-current` as appropriate. Both controls operate on the SAME global state, not separate desktop/mobile values.
- On selection, update the entire currently visible UI **immediately without a page reload**, preserving the route, query parameters, search term, menu selection, cart, gallery/variant state, current form inputs, authenticated demo state, and open dialogs where practical. Allow a subtle opacity transition (~120–180ms) only if it does not interrupt interaction; respect reduced-motion settings.
- Persist preference with `localStorage` key `sheila.locale` when available; read only valid `en` or `my`, otherwise use `en`. If storage is blocked or unavailable, keep an in-memory locale state and continue gracefully. Restore a previously selected locale on return visits and across refresh. Avoid an English flash when restoring saved Myanmar: initialize from storage before painting localized content where possible. Language choice is independent of session/login and is not reset by logout.
- Switching does not change pathname, product slug, login return destination, product ID, addresses, cart keys, money values or backend identifiers. URL localization is **not required**. Use `document.documentElement.lang = locale` where runtime supports it, and suitable `lang` attributes on discrete user-authored text. Both EN and Myanmar layouts remain left-to-right.

### 3.2 Central translation architecture
Create a `LanguageProvider` / context (or one equivalent global store) with `locale`, `setLocale` and reusable `t(key, params?)`. Define centralized dictionaries `translations.en` and `translations.my` (or `locales/en.ts` and `locales/my.ts`). Components must resolve text through keys instead of hardcoding English or separately styled translated pages. Use the same rendered component for both languages. Design a simple interpolation helper for `{count}`, `{name}`, `{amount}`, `{min}`, `{max}`, etc.; plural/quantity expressions must read naturally in both languages. Missing translations should be caught by a development-time completeness check; fall back to the English sentence only when something is unexpectedly missing, never expose raw keys like `cart.subtotal` in the UI.

Required key namespaces include at least: `nav.*`, `search.*`, `home.*`, `hero.*`, `promotion.*`, `shop.*`, `filter.*`, `sort.*`, `product.*`, `common.*`, `auth.*`, `validation.*`, `profile.*`, `address.*`, `wishlist.*`, `cart.*`, `checkout.*`, `contact.*`, `chat.*`, `faq.*`, `footer.*`, `errors.*`, `status.*`, `toast.*`, `empty.*`, `a11y.*` and `demo.*`. All navigation text, labels, hints, placeholders, badge text, status names, section titles and descriptions, campaign copy, button verbs, modal headings, messages and confirmation/error feedback MUST have EN + MY entries.

Conceptual interface, not a requirement to use a particular framework:
```ts
type Locale = 'en' | 'my';
type LocalizedText = { en: string; my: string };
const translations = {
  en: {
    'nav.home': 'Home', 'nav.products': 'Products',
    'nav.brands': 'Brands', 'nav.sale': 'Sale', 'nav.contact': 'Contact',
    'search.placeholder': 'Search for something lovely...',
    'shop.filters': 'Filters', 'shop.priceRange': 'Price range',
    'shop.clearAll': 'Clear all', 'shop.resultCount': '{count} products',
    'common.addToCart': 'Add to Cart', 'common.addToWishlist': 'Add to Wishlist',
    'cart.subtotal': 'Subtotal', 'cart.checkout': 'Proceed to Checkout',
    'profile.addresses': 'Address Management', 'address.default': 'Default address',
    'auth.login': 'Log In', 'auth.password': 'Password',
    'validation.required': 'This field is required.',
    'validation.passwordMismatch': 'Passwords do not match.',
    'chat.ai': 'AI Assistant', 'chat.human': 'Human Support',
    'demo.orderNotice': 'Prototype only — no real order was placed or payment charged.'
  },
  my: {
    'nav.home': 'ပင်မစာမျက်နှာ', 'nav.products': 'ကုန်ပစ္စည်းများ',
    'nav.brands': 'အမှတ်တံဆိပ်များ', 'nav.sale': 'လျှော့ဈေး', 'nav.contact': 'ဆက်သွယ်ရန်',
    'search.placeholder': 'နှစ်သက်ရာကုန်ပစ္စည်းကို ရှာဖွေပါ...',
    'shop.filters': 'စစ်ထုတ်ရန်', 'shop.priceRange': 'ဈေးနှုန်းအပိုင်းအခြား',
    'shop.clearAll': 'အားလုံးရှင်းရန်', 'shop.resultCount': 'ကုန်ပစ္စည်း {count} မျိုး',
    'common.addToCart': 'ဈေးခြင်းတောင်းထဲ ထည့်ရန်',
    'common.addToWishlist': 'စိတ်ကြိုက်စာရင်းထဲ ထည့်ရန်',
    'cart.subtotal': 'ကုန်ပစ္စည်းတန်ဖိုးစုစုပေါင်း',
    'cart.checkout': 'ငွေရှင်းရန် ဆက်လက်လုပ်ဆောင်မည်',
    'profile.addresses': 'လိပ်စာများ စီမံရန်', 'address.default': 'မူလရွေးချယ်ထားသော လိပ်စာ',
    'auth.login': 'အကောင့်ဝင်ရန်', 'auth.password': 'စကားဝှက်',
    'validation.required': 'ဤအချက်အလက်ကို ဖြည့်သွင်းရန် လိုအပ်ပါသည်။',
    'validation.passwordMismatch': 'စကားဝှက်နှစ်ခု မကိုက်ညီပါ။',
    'chat.ai': 'AI အကူအညီ', 'chat.human': 'ဝန်ထမ်းနှင့် ဆက်သွယ်ရန်',
    'demo.orderNotice': 'ဤသည်မှာ စမ်းသပ်ပြသမှုသာဖြစ်ပြီး အမှန်တကယ် အော်ဒါတင်ခြင်း သို့မဟုတ် ငွေကောက်ခံခြင်း မပြုလုပ်ထားပါ။'
  }
};
// Render <button>{t('common.addToCart')}</button> using global locale.
```
This sample is a STARTING CONVENTION, not an excuse to leave other text untranslated. Populate the FULL dictionaries and verify that the keys match; add translations for every message in the generated website. If actual code is generated, organize dictionaries in files/modules where feasible and keep sample content separate from UI messages.

### 3.3 Localized catalog, promotional material, and human-authored text
Use stable product IDs, SKUs, slugs and numeric prices. Model translatable fields as `{ en, my }` for `shortDescription`, `longDescription`, `materials`, `careInstructions`, `deliveryInformation`, `returnInformation`, promotional banners, FAQ questions/answers, contact section descriptions, chatbot suggested answers and optional category display labels. Product names and official brand names MUST keep their original established names unless a separate localized product display name is explicitly provided; never invent or phonetically transliterate official brands. Example: `name: 'The Camille Linen Shirt'`, `shortDescription: { en: 'A breathable linen-blend essential.', my: 'လေဝင်လေထွက်ကောင်းသော လီနင်ရောစပ်အထည်ဖြင့် ချုပ်လုပ်ထားသည့် အခြေခံဝတ်စုံ။' }`. Keep product identity/size/color and filters consistent when switching language.

Store categories and subcategories with stable keys (`dresses`, `shirts`, `bags`, `flats`) and translate display labels, not identity values. Keep sample brand names unchanged, but localize brand collection descriptions if shown. Include at least one realistic English and one Myanmar paragraph for every seeded product that has a description; do not translate only the first few products. Translate UI chrome surrounding user-generated reviews, but **preserve the review text in its original submission language**; do not automatically translate customer-written content. If demo reviews are seeded, clearly label them illustrative and assign each an explicit original-language field. Preserve user-entered form content, saved addresses and chat messages exactly as typed; never rewrite these entries on a locale switch. Brand identity `Sheila` and the exact slogan `Lady's Life, Lady's Choice` remain unchanged across locales unless the business provides approved localized branding.

### 3.4 Page-by-page translation coverage (must be exhaustive)
- **Header/navigation:** Home, Products, Brands, Sale, Contact, View All Products, all category and subcategory headings, link descriptions, search placeholder and result status, cart/wishlist/profile accessible names and counts, menu empty/close prompts, locale controls. Menu lists use localized category labels, preserved brand/product proper names, and localized product descriptors.
- **Home:** Every hero title, subtitle, slide indicator accessible name, CTA, all six section headings and descriptions (Best Sellers, Limited-Time Promotion, New Arrivals, Featured Brands, Testimonials), promotion dates/validity and badge labels, customer review section headings, testimonial UI controls; review body remains in original submitted language.
- **Shop:** Page title/breadcrumbs, result count, search prompts, all filter group/item names, sale/new badges, categories, brand filter heading, price-range labels, min/max hints, selected filter chips, Apply/Reset/Clear All, sort labels/options, empty state, loading/error state, product counts and pagination/load-more if used.
- **Product Detail / cards:** Price and discount labels, color names (when generic), Size, Quantity, Availability, Out of Stock, Add to Cart, Add to Wishlist, Quick Add, required size errors, cart success messages, product descriptions, Material, Size Guide, Care, Delivery, Returns and every accordion body. Official product/brand names can stay unchanged.
- **Login / Register / reset:** Page headings, field labels, placeholders, show/hide password, Remember Me, helper text, Forgot Password, login/registration success, invalid email/password, required fields, password mismatch and demo authentication disclosures, preserved-return messages.
- **Profile / addresses / wishlist:** All tab titles, Edit/Save/Cancel/Delete/Set Default, profile fields, photograph actions, address labels and both phone fields, max-three-address guidance, delete confirmation, exactly-one-default feedback, change-password errors/success, empty wishlist, remove/wishlist/cart interactions and associated toasts.
- **Cart / Checkout / Confirmation:** Empty cart, product/color/size, item unit price/line subtotal, quantity/remove, discount details, shipping estimate, subtotal, shipping fee, total, Continue Shopping, Proceed to Checkout, saved/default address, order summary, Place Order, validation, failed action, demo order confirmation and no-real-payment explanation.
- **Contact:** Title/body, email/phone/business hours/address/social platform labels, map placeholder, Need Immediate Help, contact fields, subject dropdown options, Submit, required/invalid states, simulated form success/failure and disclosure that messages were not transmitted.
- **Chat / FAQ:** AI Assistant/Human Support tabs, greetings, popular question chips, every scripted answer, message composer placeholder, send/minimize/close accessible labels, typing/demo notices, FAQ categories, individual questions, full answers, open/close labels and no-result feedback.
- **Footer / global:** Short brand description, Quick Links, contact headers, social labels, privacy/demo text, not-found page, error and loading components, dialogs, toast and notification content, accessible labels, status messages and copyright. EN legal text must read `© 2026 Sheila. All Rights Reserved.`; MY can use `© 2026 Sheila. မူပိုင်ခွင့်အားလုံးကို လက်ဝယ်ထားရှိသည်။` while preserving company name and year.

### 3.5 Premium bilingual typography, layout, search and accessibility
English: editorial headings may use Cormorant Garamond; interface/body use DM Sans or Inter. Myanmar: select a modern **Myanmar Unicode** font such as `Noto Sans Myanmar` (fallback to `Pyidaungsu`, suitable system Myanmar fonts and sans-serif). Never force an English-only display serif onto Myanmar glyphs. Provide one shared heading/paragraph component that selects the correct font based on language, retaining visual hierarchy. Myanmar often needs larger line-height (~1.7–1.9) and may require more space; avoid aggressive uppercase transformations, artificial tracking, clipping or mid-syllable truncation. Keep comfortable Myanmar font sizes (~16–18px body if feasible) with tested bold/semibold weights and correct diacritic rendering.

Set flexible widths for all text-bearing controls; allow wrapping, sensible multi-line hero headings, filter labels, navigation groups, badges and CTA text. Do not break card height alignment or overlap icons. On 320px mobile, shift language switch into drawer or compact header; test across 320px, 375px, 768px, 1024px and 1440px for EN and MY. Ensure announcement bars, cart totals, dialog titles, form errors, contact form and chat chips support longer text. No horizontal overflow. Accessible labels and aria-live updates MUST be localized; label language options with their actual language names rather than flags. Do not rely on color alone for selected locale.

Localize meaningful date/amount/quantity presentation consistently with the configured demo market and currency. MMK remains the demo currency unless changed in configuration; never silently change the underlying price during a language switch. Use readable consistent digits and grouping in both locales. Product search should match current-language descriptions and categories **and** preserved English product/brand names; ideally index both translation variants so shoppers can find catalog items using either script. Keyboard navigation and focus remain stable when the language changes.

### 3.6 Locale state correctness tests
A locale toggle must work with all routes, browser Back/Forward, a prefilled Shop filter URL, selected sizes/colors, open menus, wishlist, guest Cart, login-required Checkout, account tabs, address forms, open chat and FAQ answers. Reloading after choosing MY must show MY; clearing the stored preference must return EN. Use the same source-of-truth translations for toasts and error messages triggered AFTER a language change. Any newly generated dynamic text must also use the current locale. Test missing translation keys and fail the design QA if any required content stays English merely because it was overlooked (excluding deliberate proper names and original-language user reviews). Demo warnings must exist in both languages so the prototype never misrepresents simulated transactions.

## 4. Product data and prototype-state architecture
Provide at least 30 realistic, visually diverse sample SKUs covering all required categories. Use 3–4 clearly fictional or Sheila-owned demo brand labels such as Sheila Atelier, Sheila Essentials, Sheila Studio, and The Edit by Sheila; do not imply real external brand partnerships. Examples include 'The Camille Linen Shirt', 'Modern Form Blouse', 'Everyday Cotton Tee', 'Serene Wrap Midi Dress', 'Lena Pleated Skirt', 'Sculpted Straight Pants', 'Everyday Tote', 'Marina Shoulder Bag', 'Alina Leather Flats', 'City Weekend Sneakers', 'Satin Hair Scarf' and 'Minimal Gold-Tone Earrings'. Build a sensible complete dataset, not these examples alone.

Each product object should have id, slug, name, bilingual `shortDescription: {en,my}` and `longDescription: {en,my}`, brandId/name, category/subcategory, price, optional originalPrice, price currency, colors [{id,name,hex,images:[multiple image URLs or placeholders]}], sizes (or 'One Size'), available stock per variant, material, care, size guide content, delivery note, return note, isNew, isBestSeller, isOnSale, featured/salesRank, and arrivalDate. Keep displayed product/category/brand names consistent in cards, detail pages, mega menus, search, filters, wishlist and checkout. Use at least 2–3 images per color when possible; make all active carousel images belong to the selected color. Do not silently use the same photo for every color. Seed believable price tiers, discounts, bestseller and new indicators. Demo currency can be MMK as a **configurable assumption**, not a confirmed market decision; format prices consistently. Do not display fabricated real shipping or tax promises.

Create reusable state for: current demo user/session, returnTo/pending protected actions, guest and logged-in carts, product variants, wishlist, addresses, default address, selected filters, search keyword, sort, promotional/carousel index, chat mode and conversation, local form state and toast notifications. Local in-browser demo persistence is acceptable for cart/wishlist/addresses/session, where supported. Never pretend local storage is a secure production database; never persist raw passwords. Add an unobtrusive 'Prototype / demo data' cue on states that could be mistaken for actual commerce.

For every seeded product, include professional Myanmar descriptions as well as English; display preserved product and brand names by default. Categories, promotion captions, FAQ scripts, delivery/return notes and customer-facing statuses must also be bilingual. Use deterministic demo data and consistent UI flows. When guest signs in, preserve/merge their cart by productId+color+size with stock limits, then honor the safe internal return destination. Any fake authentication is demonstrative only; show the distinction when relevant. Use a test account or simulated login intentionally labeled DEMO; real registration and email sending are not implemented.

## 5. Routing / information architecture
Required routes:
- `/` Home
- `/shop` Shop and all listing variants through query parameters
- `/products/:slug` Product detail
- `/contact` Contact
- `/login` Login
- `/register` Register
- `/cart` Shopping cart
- `/checkout` Checkout (auth-gated)
- `/profile` Profile information/dashboard (auth-gated)
- `/profile/wishlist` Wishlist (auth-gated)
Recommended supporting routes:
- `/faq` FAQ
- `/forgot-password` honest demo reset screen or inline modal
- `/order-confirmation` labeled demo confirmation screen
- optional `/profile/addresses` and `/profile/security` if used as tabs/child routes, but preserve consistent profile navigation.

Mega-menu filters and shop state must be synchronized to URLs such as `/shop?category=dresses`, `/shop?brand=sheila-atelier`, `/shop?sale=true`, `/shop?new=true`, `/shop?q=linen`, and combined query strings as needed (including sort and price range). Clicking View All Products clears category/brand/sale/new filters. Back/Forward navigation restores appropriate UI. Header and footer navigation must work from every route. No unrelated 'Brands' or 'Sale' page is required: their menu destinations can use filtered Shop.

## 6. Header, navigation and megamenus
Desktop: premium horizontally balanced white header with a visually compact `EN | မြန်မာ` language switcher near search or profile controls, Sheila wordmark, links Home, Products, Brands, Sale, Contact, generous but purposeful spacing; search field/icon; wishlist, cart (with count), profile icons. Use a subtle separator and optionally a discreet announcement bar. Typography high-clarity; align icons; avoid cramped logo or oversized search. Logo treatment must be distinctive but restrained and display slogan when appropriate (footer, not necessarily small header). Sticky header should not obscure content.

'Products' opens an elegant multi-column mega menu on pointer hover, keyboard focus and click. Include 'View All Products', category columns with meaningful subcategory links and demo product names. Specifically show Shirts (Classic, Linen, Formal, Oversized); T-Shirts (Basic, Premium, Printed); Handbags (Shoulder, Tote, Crossbody); Shoes (Heels, Flats, Sneakers, Sandals); plus Dresses, Blouses, Pants, Skirts and Accessories. A category click opens prefiltered Shop; a specific listed product opens its real detail slug.

'Brands' mega menu: show fictional/demo brand labels with a few real seeded products nested under each; brand click -> filtered Shop, product click -> detail. 'Sale' mega menu: sale categories, discounted product links and themed demo promo collection; sale category -> Shop with sale + category filters, product -> detail. Menus close after selection, on outside click, Escape, and focus departure; implement a sensible short hover-close delay to avoid flicker. Keyboard-operable and not pointer-only. Indicate active navigation.

Search bar: input with accessible label and search icon; on typing show a polished suggestion panel below, listing matching thumbnail, name, one-line descriptor, demo brand, regular/sale pricing. Show 4–6 suggestions, 'View All Results', clear control; handle blank/query, loading (brief illustrative skeleton only if useful), no result and error states. Escape dismisses; up/down arrows and Enter work where feasible. Clicking result -> detail; View All -> Shop with q parameter. Do not block mobile navigation.

Header icons: cart always opens `/cart` for guests and users. Wishlist opens `/profile/wishlist` if signed in, else login with preserved destination. Profile goes to login if guest, profile if signed in. Desktop search is prominent; mobile offers accessible search overlay or expandable field. Mobile collapses menus into drawer with nested accordions, the bilingual language switcher and maintains account/cart access. Mobile icons must have labels for screen readers.

## 7. Home page — ORDER MATTERS
1) Hero carousel: large 16:9 or gracefully responsive editorial photography; 3–4 slides (seasonal story, essential collection, occasionwear, accessories). Add short title and 1–2 line description at bottom LEFT of photo on every slide, plus CTA where appropriate. Use tasteful text shadow/gradient only where contrast requires it. Previous/Next buttons, slide indicators and keyboard/touch swipe support. Do not allow autoplay to make text difficult to read; if autoplay exists, pause on hover/focus and honor reduced motion. Campaign copy should sound calm and premium, not shouty. CTA goes to relevant Shop filtering.
2) Best Sellers: heading, small supporting copy, curated 4–8 product cards, restrained carousel or grid, View All linking to relevant Shop sort/filter.
3) Limited-Time Promotion: dedicated elegant visual banner with title, short description, explicit sample discount, labeled demo promotional validity, and CTA to sale-filtered Shop. No false live countdown or scarcity claims.
4) New Arrivals: heading, description, product cards, View All link filtered to new products.
5) Featured Brands: editorial logo/type tiles for the seeded, fictional demo labels; click filters Shop by brand.
6) Testimonials: premium review block or restrained carousel with avatar/photo, full name only if clearly fictional demo, star/rating, short narrative and optional product. All sample customer reviews visibly labeled as illustrative. Never imply actual verified customer endorsements.

Enhance with sensible section introductions, consistent white space, subtle boundaries and storytelling. Do not change the specified section order.

## 8. Shop / Products listing
Breadcrumb Home / Products; title; optional editorial introduction; results count; search-within-products input (linked to global query when appropriate); sort select; desktop left filter sidebar and main product grid. Filters in exactly these families: On Sale, New Arrivals, Categories (multiple where sensible), Brands, Price Range (dual handle slider if practical AND min/max inputs), Product Name Search. Sort: Featured, Newest, Price Low–High, Price High–Low, Best Selling. Ensure sorting is real over seeded data, not a decorative control.

Filters combine with AND between filter families, OR within multiple selected categories/brands, and search narrowing the matching products. Pricing filter uses the currently effective selling price; min cannot exceed max; gracefully clamp inputs. Show active filter chips with individual remove X, Clear All and a meaningful count. Show reset behavior. URL query params reflect selections; menu entry automatically preselects expected filter. Empty result state: plain explanation, visible active filters, Clear Filters CTA and optional recommendations, without inventing products. Loading skeleton only if appropriate; no fake server fetching. Product cards maintain aligned heights and uniform image ratios. Desktop 4 columns at common widths; tablet 2–3; mobile 2 with a prominent 'Filter & Sort' toolbar and modal drawer with Apply and Reset. Drawer must have proper overlay, close button and focus handling.

## 9. Global Product Card — highest priority
A reusable, refined, compact component on Best Sellers, New Arrivals, Shop, recommendations and Wishlist. Structure: fixed 3:4 product-image carousel; previous/next image arrows; selected color circle/swatches and optional image indicator; restrained sale/new badge; hover reveal of Add to Cart and Add to Wishlist icons on desktop; explicit reachable controls on touch/mobile; below image brand label, product name (clickable), short description 1–2 lines, current price emphasized, strikethrough original price when discounted, optional discount percent, color options. Avoid cards growing unevenly and remove heavy permanent borders. Product image and name navigate to detail, but icon clicks must not trigger parent navigation.

Color switch is a real state transition: clicking a swatch chooses the corresponding product variation, updates image sequence to that variation, resets carousel to its first photo and clearly marks the active swatch. Arrows then traverse only current color images; handle disabled arrow at ends or deliberate wraparound consistently. Provide color name to accessibility services and potentially a tooltip. Price and stock can update if variants differ. Sale logic is derived from price/originalPrice, not hardcoded cosmetic labels.

Quick Add: a product card can expose cart icon but must not silently add an unspecified size. For sized items, open a compact quick-add popover/bottom sheet with color and size choice, quantity if needed, disabled unavailable variants and Add button; for One Size accessories, add directly or confirm variant where appropriate. Confirm addition with toast or mini-cart feedback. Wishlist: signed in -> toggle and feedback; guest -> login preserving pending wishlist intent. Touch devices must have visible controls, not hover-only actions.

## 10. Product Detail Page — highest priority
Breadcrumb Home / Category / Product. Desktop layout around 55% visual gallery and 45% purchase information, with generous but economical white space. Left: large primary portrait image, thumbnails, previous/next arrows, image count, zoom/lightbox if feasible. Right: brand, name, clear price, original strikethrough and discount if applicable, short product narrative, color swatches with names, size selection, size guide trigger, in-stock/low-stock/out-of-stock, quantity stepper constrained by stock, Add to Cart primary CTA, wishlist action. Swatches update gallery to relevant images and reset index exactly as on Product Card. No sizes for One Size items. Do not allow ordering unavailable variants. Clearly show selected values and validation if selection omitted.

Below: refined accordion sections Product Description, Materials, Size Guide, Care Instructions, Delivery Information and Return Policy. Use sensible illustrative policy text explicitly identified as placeholder, not binding legal/commerce terms. Include optional 'You May Also Like' carousel drawn from the same product data, not unrelated static placeholders. Desktop buy region may be sticky within its column; mobile stacks gallery first and purchase controls next, optionally a non-obstructive sticky mobile Add to Cart bar. All actions must function in the local demo.

## 11. Login / Register / Forgot password
Minimal and approachable, whitespace, restrained fashion image panel on large screens if it helps without distracting from forms. Login: Email, Password, show/hide, Remember Me (demo-only), Login CTA, Register link, Forgot Password link. Register: Full Name, Email, Password, Confirm Password, Register CTA, Login link. All fields with proper labels, focus, disabled/loading states, input/error/validation styles, email checks, required fields, password guidance, matching-password check, success feedback. Use an honest local simulated session; no real login or account creation, no storage of plain passwords. Authenticated users visiting login/register return to Profile (unless a safe pending destination needs completion). Login after guest checkout restores cart and goes to Checkout. Protected wishlist/profile actions honor safe internal destinations; for pending product wishlist action, complete only after simulated login and indicate the result. Forgot Password shows an explicit simulated reset request, never claims email was sent.

## 12. Profile dashboard and address management
Authenticated-only profile with tasteful left navigation/section tabs: Profile Information, Address Management, Wishlist, Change Password. Desktop sidebar / main content, mobile stacked tabs or select. Profile info displays profile image/avatar, name and email with Edit, Save, Cancel states, image upload preview if supported, field validation and feedback. Use demo state persistence without pretending updates are saved to a real account. Change Password includes Current, New, Confirm New, visibility, validation and demo success feedback; never claim actual credential change.

Addresses: cards with recipient Name, Detailed Address, First Phone Number and Second Phone Number fields. All four fields are present; first phone is required and second phone optional pending business confirmation. CRUD must work locally. MAXIMUM 3 saved addresses. When >=1 addresses exist, exactly ONE must be default. Start with one realistic clearly demo address (or empty state) but do not fabricate an official Sheila business address. New address can be marked default; changing default clears previous default. Deleting default promotes the first remaining saved address; zero addresses means no default, which is the only permitted exception to 'exactly one'. Delete confirmation dialog, save/cancel, per-field validation, no more than 3 addresses, limit explanation and disabled Add control at 3. Each card shows a Default marker and 'Set as Default' action for others. Checkout reads same address state.

Wishlist tab/route: seeded empty and populated scenarios, responsive product cards, remove heart, click detail, Add to Cart with variant selection flow, helpful empty-state CTA to Shop. Protect access with authentication as above.

## 13. Cart
Cart works for guests and logged-in shoppers. Each line item uniquely identifies product + chosen color + size; display image corresponding to chosen color, product name and brand, selected variation, unit price, quantity stepper, per-item subtotal, remove action. Stock cap and no zero/negative quantities; do not lose selection across route changes. On quantity update, recalculate all totals immediately. Remove has an accessible control and toast/undo when feasible. Show subtotal, shipping as 'Calculated at checkout' when no business rate is known, and clearly labeled estimated total. Do not represent estimated costs as final official charges.

Cart design: desktop item list plus sticky order summary card; mobile stacked rows/summary. Empty state with editorial illustration or simple icon and Continue Shopping CTA. 'Proceed to Checkout' is the only step that gates guest access; it stores return destination and cart, opens Login, and continues after demo login. Never demand login to browse or add. 'Continue Shopping' returns to Shop. Cart count in header stays synchronized.

## 14. Checkout and demo order confirmation
Requires demo authentication. Calm, distraction-free layout with checkout progress or breadcrumb, saved Shipping Address selection (default preselected), an 'Add Address' action using the same capped CRUD rules, delivery information, visible product recap, subtotal, honest shipping placeholder, grand estimated total and Place Order. If no address, show explicit empty-address state and provide Add Address. Disable Place Order until cart has valid available variants and required address is selected. Do not invent a real payment gateway; include a neutral 'Payment method: To be configured' placeholder only if a payment section is necessary for spatial completeness.

Place Order acts as a simulated front-end interaction and navigates to `/order-confirmation`, clearly displaying 'Prototype confirmation — no real order was placed or payment charged'; optionally show a demo reference number labeled sample, and clear demo cart only after confirmation to demonstrate the flow. Do not communicate real transaction completion, actual stock reservation, live delivery tracking, financial charges or outbound emails.

## 15. Contact page
Simple editorial title, short brand-oriented intro, structured placeholder cards for business address, phone, email, business hours and Facebook / TikTok / Telegram links. Since real details were not supplied, display 'To be provided' placeholders, never invented official address, phone or URLs. Google Map section: polished map placeholder labeled 'Business location map will appear here once an address is provided'; do not pin a random real location. Contact form: Full Name, Email Address, Phone Number, Subject dropdown, Message textarea; required validation, form guidance, submit, loading, success/error demo feedback. Demo submission must state it was not transmitted to Sheila without integration. Separate 'Need Immediate Help?' section with phone/email/messaging shortcuts, inactive or demo-labeled until verified contact destinations exist. Only real configured links should open external apps.

## 16. Floating support widget
Persistent lower-right chat launcher with unread indicator only if genuine demo message count warrants it. Open compact premium chat panel with clear two-tab switch: 'AI Assistant' and 'Human Support'. Each tab has welcome state, sender/recipient message styles, scrollable conversation, input and Send control, close/minimize, loading/typing indicator only when it represents a real scripted demo transition. When initially opened show clickable FAQ chips: 'How can I track my order?', 'What is your return policy?', 'How long does delivery take?', 'How can I change my address?', 'How do I contact customer support?'. Tapping a chip feeds a helpful seeded sample answer, with explicit caveat that official policies, live tracking and human support are not connected. Human Support displays a clearly labeled demo conversation UI or contact options, never an invented 'Agent online' or fabricated response time. Preserve conversation separately per mode during navigation while mounted if feasible. On mobile, panel fits the viewport and launcher never obscures CTA/footer/nav; keyboard and escape handling must work.

## 17. FAQ page / accordion
Dedicated `/faq`, searchable or grouped if helpful; groups Orders, Payment, Shipping, Returns & Exchanges, Products & Sizing, Account & Wishlist. Implement keyboard-accessible accordion: closed -> click expands answer; click again collapses; visible plus/minus or chevron; smooth restrained transition and reduced-motion handling. Provide realistic example answers only if marked 'Sample policy — confirm with Sheila'; do not invent binding terms, payment availability or return windows. Link from footer, Contact and suggested chat questions.

## 18. Footer
Premium responsive multi-column footer with Sheila wordmark, exact slogan 'Lady's Life, Lady's Choice', short sophisticated brand description; Quick Links Home, Products, Brands, Sale, Contact, FAQ; contact placeholders for phone/email/address; Facebook/TikTok/Telegram icons as labeled placeholders until official URLs are provided. The English legal band must show exactly '© 2026 Sheila. All Rights Reserved.'; when MY is selected use the localized Myanmar copyright sentence while preserving company and year. Keep whitespace and readable links. Use actual navigation to filtered shop for Brands and Sale rather than broken routes.

## 19. Interaction, state and accessibility contract
For every meaningful control implement locale-aware text and feedback in both EN and MY, then default, hover (pointer), focus-visible, active/pressed, selected, disabled, loading when appropriate, success and error/empty states. No hover-only functionality on touch devices. Preserve state on normal navigation. Design keyboard accessible navigation, real semantic buttons for actions, links for navigation, programmatic labels for inputs, error text tied to fields, color-independent selection (outline/checkmark + text), sufficient contrast, visible focus and screen reader announcements for cart/toast changes. Be robust at 320px and on tall mobile viewports. Handle overlay layering, scroll locks and focus management for mega menus, dialogs, drawers, chat and quick-add sheets. Respect prefers-reduced-motion.

State rules to verify:
- Category/brand/sale entries produce visible and removable preselected Shop filters.
- Search dropdown product names and image link to existing seeded detail slugs.
- Filtering + search + min/max price + sorting are combined correctly.
- Selecting a card swatch changes only that card's images; gallery index resets; PDP uses same behavior.
- Sized Quick Add requires selected available size; One Size avoids unnecessary prompts.
- Guest Cart works; guest Wishlist and Checkout trigger login appropriately.
- Login returns to preserved internal intent; cart remains and doesn't duplicate unexpectedly.
- Cart totals/header count/stock caps remain correct after editing.
- Address operations enforce <=3 addresses and exactly one default when nonempty.
- Checkout respects default address, handles zero addresses, and confirms DEMO nature.
- Chat modes stay visually distinct and never claim live support.
- FAQ opens/closes; mobile navigation, filters, and all menu links work.

## 20. Responsive art direction / page-by-page refinements
Desktop: image-rich hero, balanced white sticky header, 4-column products, stable filter rail, split product detail and checkout, spacious account layout. Tablet: collapsed or simplified top navigation, 2–3-column product grid, adaptive filter drawer, fluid detail proportions. Mobile: readable 2-column cards, swatches sized for touch, compact image arrows, visible quick actions, expandable navigation drawer, accessible search, off-canvas filters, stacked product detail with full-width actions, cart/checkout cards instead of unreadable tables, chat panel within viewport, footer sections stacked. Do not simply shrink desktop components. Ensure no overlap among sticky CTA, chat launcher, system bars, and bottom navigation, if any.

## 21. Visual and functional acceptance criteria
1. Home has the exact six sections in specified order and premium bottom-left hero text.
2. All required routes plus FAQ and demo confirmation work, including page reload and browser back behavior if supported.
3. Product discovery works via menus, search, filters, sorting and clickable seeded product links.
4. Product cards have real per-color image sets, carousel arrows, selected swatches, original/sale price, badges and usable actions on desktop/mobile.
5. Product details support thumbnails, swatches, size, stock, quantity, cart, wishlist and information accordions.
6. Cart accepts guests; login gate occurs at checkout, not earlier.
7. Profile/Wishlist are protected, account edits and 3-address/default rules work in the demo.
8. Checkout shows correct totals, saved address default and an honest demo order outcome.
9. Contact form, chat mode and FAQ provide honest demo interactions.
10. No fabricated real business information, brand partnership, customer review legitimacy, live inventory, support agent, payment processing or delivery policy.
11. The entire site is refined, consistent, responsive, keyboard accessible and readable for the intended audience.
12. Every primary CTA, icon, menu link and form has a meaningful response; no inert affordances.
13. EN is the first-visit default independent of browser/location; `EN | မြန်မာ` switches without reload; chosen language persists on reload, routes, cart, login and checkout.
14. Every page, modal, menu, search result, sample product description, form validation, empty/error/success state, demo notice, chat reply, FAQ answer, toast and accessible label is localized. Product/brand names remain original unless explicitly localized; user-generated reviews remain in their original language.
15. Both EN and MY pass phone/tablet/desktop layout tests with a correct Myanmar Unicode font, readable line heights and no text truncation or horizontal overflow.

## 22. Build order and final self-review
Build shared foundations first: bilingual `en`/`my` dictionaries, global locale provider, localStorage initialization, `t()` interpolation and translation-completeness validation, correct language-aware typography, tokens, type, layout, localized seed products, route/state architecture, header/footer/overlays, buttons/inputs, media gallery/product cards. Next build Home, Shop and Product Detail; then search/menus/filters; then Login/Register and state guards; then guest Cart, Wishlist, Profile/address CRUD, Checkout and demo confirmation; then Contact, FAQ and support widget; finally responsive and accessibility QA. Use shared components and regression-test the complete guest-to-checkout and signed-in-to-wishlist paths. Maintain the same visual vocabulary across every page. If time or generation capacity is constrained, do not sacrifice correctness of the shared shopping, auth-gate, filter and variant flows for decorative extras.

Deliver a cohesive polished Sheila multi-page **fully bilingual** interactive experience (EN default; MY selectable, live, persistent and complete). The site should look and feel like an established premium women's fashion brand while honestly remaining a frontend demonstration until production services are integrated.


### FINAL MANDATORY LOCALE QA GATE
Before calling this build complete, browse every route twice (EN and MY), trigger every interactive state twice, search in both scripts, switch languages mid-cart and mid-checkout, refresh after selecting Myanmar, and verify no unlocalized English chrome is left in Myanmar mode. If generation capacity limits content, prioritize a smaller BUT 100%-translated demo dataset over many products with incomplete Myanmar descriptions, while preserving the requested category breadth and at least 30 seeded products if possible.

---

## H. Recommended Figma Make Implementation Sequence (Bilingual v2)

1. **Global foundations:** Establish Sheila tokens, accessible EN/MY font stacks, translation dictionaries and content model, `LanguageProvider`, persisted first-visit EN default, and compact desktop/mobile `EN | မြန်မာ` control. Make all shared UI components consume `t()` rather than hardcoded labels.
2. **Localized product data and reusable shopping components:** Seed 30+ products with stable names/IDs and bilingual descriptions; translated categories, subcategories, promo copy, catalog accordions; construct cards, color galleries, size selector, cart controls and shared feedback states.
3. **Core shopping routes:** Home, Shop, Product Detail. Check navigation, filter URL sync, dynamic counts, color/image behavior and complete EN/MY coverage before continuing.
4. **Search and navigation:** Finish mega menus, keyboard-operable global search and search-within-Shop. Test preserved brand names and Myanmar keyword matching; test both language choices on desktop and mobile.
5. **Identity and cart flows:** Login, Register, guest Cart, wishlist gate, account and address CRUD, protected Checkout. Verify the selected locale persists through login/returnTo, page transitions, guest cart merge and confirmation. All validation and demo disclosures must be bilingual.
6. **Content/help routes and overlays:** Contact, FAQ, chat AI/Human mock mode, footer, every toast/dialog/error/empty state. Translate entire seeded FAQ, chat scripted answers and promo descriptions; preserve user-authored review language.
7. **Bilingual responsive and functional QA:** For both EN and MY, test every route, 320/375/768/1024/1440px breakpoints, header switcher, long Myanmar strings, dialogs and mobile drawers, keyboard/focus labels, all invalid-form scenarios, and selected language after refresh. Do not sign off while untranslated English UI remains in MY mode (apart from approved names, brands, slogan or original-language reviews).

### Final sign-off / test cases
- **First visit:** clear `sheila.locale`, reload, check EN (even if browser/device suggests Myanmar).
- **Switch:** choose မြန်မာ; copy, actions, messages and content update instantly without losing the current page or cart; header selection is visibly active.
- **Return:** refresh and navigate across product/cart/login/profile/checkout; MY is retained; change back to EN and verify restored English UI.
- **Coverage:** seeded product descriptions, promotions, category/filter/sort labels, validations, address limit warning, checkout confirmation, chat questions and answers, FAQ body, a11y labels and contact form feedback have meaningful Burmese versions.
- **Typography:** no overlapping/overflowing controls on either locale, especially product cards, mobile header, chat panel and form errors; all Myanmar characters properly formed.
- **Exceptions:** product/brand proper names, Sheila slogan, real user input, review original language and stable IDs are not forcibly machine-translated.

**This blueprint and embedded master prompt supersede the earlier English-only versions.**
