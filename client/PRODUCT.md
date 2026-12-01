# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Independent sellers are the primary users. They need a single place to list products, manage inventory, fulfill orders, and understand earnings after commission. Buyers discover products across vendors, manage a cart, check out, and track their orders. Administrators review seller applications and monitor marketplace activity.

## Product Purpose

Marketplace is a multi-vendor ecommerce platform. It lets independent sellers reach buyers without building their own storefront, while giving buyers one place to discover and purchase products from multiple vendors. The platform earns a percentage commission on sales.

## Positioning

A general multi-vendor marketplace with seller approval, product discovery, checkout, order history, seller operations, and commission reporting. The product is not limited to artisan goods or a single category.

## Operating Context

The product runs as a responsive web application with separate buyer, seller, and admin workflows. Buyers browse and search the catalog, maintain a cart, check out, and view orders. Sellers apply for approval, manage products and stock, review orders, and inspect earnings. Admins review seller applications and monitor marketplace analytics. The frontend communicates with a separate REST API.

## Capabilities and Constraints

- Product catalog with search, category and price filters, sorting, and pagination.
- Product detail pages with stock status and seller information.
- Persistent cart and checkout with stock enforcement.
- Buyer order list and order detail pages.
- Seller registration, admin approval, seller dashboard, product creation and editing, inventory management, and seller-scoped order data.
- Admin vendor review and marketplace analytics.
- Commission tracking for sellers and administrators.
- Stripe payments and carrier shipping are implemented behind configuration flags and currently report as unavailable until credentials are supplied.
- Product image input is URL-only; file upload is not implemented.
- Order status currently remains `pending`; later fulfillment states must not be presented as live capabilities before a status-transition system exists.
- Admins are created through the seed process, not public registration.

## Brand Commitments

- Product name: **Marketplace**.
- Voice and interface copy should describe real marketplace capabilities in clear, direct language.
- The existing “Aura” name and luxury-artisan copy are design placeholders, not confirmed brand truth.
- Escrow, cryptographic provenance, carbon-neutral shipping, guaranteed maker share, and similar claims must not be presented as live capabilities unless the corresponding systems are implemented and verified.

## Evidence on Hand

- Product and architecture context: `../context/project-overview.md`, `../context/architecture.md`, and `../context/build-plan.md`.
- Buyer routes: `app/(app)/page.tsx`, `app/(app)/products/`, `app/(app)/cart/`, `app/(app)/checkout/`, and `app/(app)/orders/`.
- Seller routes: `app/(app)/seller/dashboard/` and `app/(app)/seller/products/`.
- Admin routes: `app/(app)/admin/dashboard/` and `app/(app)/admin/vendors/`.
- Seed catalog and product imagery: `../server/prisma/seed.ts`.
- Existing design references: `design/`.

## Product Principles

1. Optimize first for sellers managing a real business, not only for storefront presentation.
2. Show only capabilities and metrics that are backed by implemented systems and real data.
3. Keep buyer discovery and checkout fast, clear, and consistent across vendors.
4. Preserve seller, buyer, and admin data boundaries in every workflow.
5. Treat accessibility, responsive behavior, and honest empty/error states as part of the product.
