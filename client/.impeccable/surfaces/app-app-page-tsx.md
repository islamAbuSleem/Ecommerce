---
version: 1
slug: "app-app-page-tsx"
primary_target: "app/(app)/page.tsx"
related_targets: ["app/(app)/products/page.tsx","app/(app)/products/[id]/page.tsx","app/(app)/checkout/page.tsx","app/(auth)/login/page.tsx","app/(app)/seller/dashboard/page.tsx","app/(app)/admin/dashboard/page.tsx"]
---

# Surface brief — Marketplace storefront and role shells

## Scope

Full-client visual-world redesign, led by the buyer storefront and extended through auth, seller, and admin surfaces. Preserve product truth, routes, features, and API contracts; full-stack changes are allowed where the redesign exposes a real gap.

## Visitor mode

Persuade for the homepage, product discovery, product detail, cart, and checkout. Operate for seller and admin workspaces. The same visual world must serve both without making operational screens theatrical.

## Audience, job, action, proof

Primary redesign target: buyers comparing products from multiple approved sellers. They need to understand what is available, who sells it, whether it is in stock, what it costs, and how to buy. The primary action is search/browse leading to product detail and cart. Proof is the real catalog, approved-seller status, live stock, pricing, shipping availability, and order history.

## Constraints

- Replace placeholder “Aura” artisan copy and unsupported escrow, provenance, carbon-neutral, and maker-share claims.
- Keep all existing buyer, seller, and admin workflows functional.
- Preserve responsive behavior, accessibility, semantics, and performance.
- Payments and shipping remain honestly unavailable until configured.
- Avoid a generic template appearance; the directory concept must be visible in structure, not only styling.

## Chosen direction

**The Department Store Directory** — a calm editorial directory that makes multi-vendor shopping feel curated and effortless. Cool paper, ink navy, blue accent, steel wayfinding detail, floor-style category wayfinding, restrained product photography, and a strong search-led entry.

## Memorable moment

The homepage behaves like a living department-store directory: a large search field, floor-style category cards, and a curated product selection that feels edited rather than dumped from a database.

## Unresolved decisions

Exact typefaces, spacing scale, motion, and token values are resolved during the build and recorded in DESIGN.md. Live payment and carrier integrations remain out of scope until credentials exist.

## Direction contract

THESIS: Make multi-vendor shopping feel curated and effortless through a search-led department-store directory, refusing the generic centered hero plus equal-card grid.

OWN-WORLD: Cool paper grounds, navy ink structure, blue accent actions, steel wayfinding details, editorial rules, floor labels, and restrained product photography; components read as directory entries and cards, not dashboard widgets.

STORY: Buyers understand the range, trust the seller signal, find a product quickly, and move into a clear purchase path without unsupported claims.

FIRST VIEWPORT: A compact brand bar and navigation above a large search field; an editorial headline and directory-style category floors sit beside one featured product, with the primary browse action visible and the first product row beginning below.

FORM: The Department Store Directory — grounded candidate 1, selected as IMPECCABLE’S PICK; seed:2bbd98f08fa29e6a.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance.
