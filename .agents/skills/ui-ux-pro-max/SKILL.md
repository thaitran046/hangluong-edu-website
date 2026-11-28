---
name: ui-ux-pro-max
description: >-
  Applies professional UI/UX design intelligence and design systems.
  Use whenever designing, building, or refactoring web pages, landing pages,
  mobile interfaces, or UI components to eliminate generic AI designs,
  apply modern palettes, typography, spacing, and micro-interactions.
---

# UI/UX Pro Max – Design Intelligence Skill

This skill prevents generic, lifeless "AI slop" interfaces and enforces production-grade visual design, cohesive design tokens, accessible color palettes, and polished mobile-first UX.

---

## 1. Visual Hierarchy & Design Foundations

### 1.1 Contrast & Color Rules
* **Never use plain raw saturated primaries** on large surfaces (e.g. avoid raw `#0000FF` or `#FF0000`).
* **The 60-30-10 Rule**:
  * **60% Dominant Base**: Clean neutral canvas (e.g., `#F8FAFC` slate-50 or rich dark `#0B0F19`).
  * **30% Secondary Structure**: Surface cards, sidebars, headers (e.g., pure white `#FFFFFF` with soft border `#E2E8F0`, or `#1E293B`).
  * **10% Accent / Call-To-Action**: Brand focus color (e.g., Royal Gold `#D97706`/`#B45309`, Navy `#1E3A8A`, Emerald `#059669`).
* **WCAG 2.1 AA Compliance**: All text must maintain at least **4.5:1** contrast ratio against its background (3:1 for large 18px+ bold text).

### 1.2 Spacing & Typography Scale
* **Typography Pairing**:
  * Headings: Confident, geometric or authoritative (e.g., *Plus Jakarta Sans*, *Outfit*, *Inter* 700/800).
  * Body Text: Highly legible, optimized line-height (1.6 to 1.7), minimum 15px–16px for body prose, 13px–14px for compact data tables.
* **Spatial Rhythm (8pt Grid)**:
  * Margin & Padding steps: `4px (1)`, `8px (2)`, `12px (3)`, `16px (4)`, `24px (6)`, `32px (8)`, `48px (12)`, `64px (16)`.
  * Generous whitespace separates sections; tight whitespace groups related items.

---

## 2. Modern UI Styles & Layout Patterns

### Pattern A: Bento Grid (Information-Dense Dashboard/Hub)
* Unequal rounded card grid (`grid-cols-1 md:grid-cols-3 lg:grid-cols-4`).
* High visual interest: Mix small stats cards, wide feature highlights, and media banners.
* Soft shadows (`shadow-sm hover:shadow-md transition-shadow duration-200`) and hairline borders (`border border-slate-200/80`).

### Pattern B: Dual-Column Desktop with Sticky Sidebar
* **Left Column (260px–300px)**: Sticky table of contents / sub-navigation (`sticky top-[84px] max-h-[calc(100vh-100px)] overflow-y-auto`).
  * Shows active reading progress via Scrollspy.
  * Direct contact button / Hotline widget embedded at the bottom.
* **Right Column**: Primary rich reading content with spacious typography and anchor tags.

### Pattern C: Mobile-First Thumb Zone
* Touch targets must be **at least 44px × 44px** (preferably 48px).
* Critical quick-actions (Hotline, Zalo, Quick TOC) anchored at bottom thumb reach via Floating Action Buttons (FAB) or sticky bottom bars.
* Mobile Table of Contents: Collapsible Accordion at the top of the article so users don't have to scroll 10 screens.

---

## 3. High-Converting Component Guidelines

1. **Lead Magnets vs Direct Consultation Forms**:
   * *Lead Magnet* ("Tải Ebook", "Nhận Bảng Học Phí PDF"): Low friction, asks only for Phone/Zalo or Email. Gives immediate digital gratification.
   * *Direct Consultation* ("Đăng ký tư vấn 1-1"): Higher friction, includes academic background and target intake year.
2. **Badges & Trust Signals**:
   * Use pill badges (`px-3 py-1 rounded-full text-xs font-semibold`) for status ("Học bổng 100%", "Visa 2026", "Miễn chứng minh tài chính").
   * Pair with recognizable accreditation logos and real student testimonials with photos.
3. **Card Micro-interactions**:
   * Subtle hover elevation: `hover:-translate-y-1 hover:shadow-lg transition-all duration-300`.
   * Clear focus rings for keyboard navigation: `focus-visible:ring-2 focus-visible:ring-offset-2`.
