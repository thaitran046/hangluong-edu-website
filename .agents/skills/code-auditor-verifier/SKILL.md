---
name: code-auditor-verifier
description: >-
  Performs rigorous code auditing, verification, and quality assurance checks.
  Use after code changes to audit HTML/CSS/JS for broken anchor links, missing IDs,
  mobile responsiveness, accessibility flaws, and performance anti-patterns.
---

# Code Auditor & Quality Assurance Verifier

This skill provides automated and systematic quality assurance for web development, ensuring zero broken links, robust responsive design, and compliance with modern web performance best practices.

---

## 1. Automated Verification Checks

Run the automated verification suite after modifying HTML landing pages or components:

### 1.1 In-Page Anchor Link Verification
* All internal links formatted as `#section-id` must correspond to an existing `id="section-id"` or `name="section-id"` on the same page.
* No silent dead-clicks for users.
* Helper script: `python3 .agents/skills/code-auditor-verifier/scripts/verify_links.py [target_file.html]`

### 1.2 ID Uniqueness & Valid Targets
* HTML `id` attributes must be unique across the document.
* Repeated `id`s cause duplicate target jumps and broken JavaScript event listeners.

### 1.3 Image & Asset Validation
* All `<img>` tags must include meaningful `alt` attributes for SEO and accessibility.
* External image assets must have fallback placeholders or error boundaries.
* Image dimensions should use responsive classes (`max-w-full h-auto`).

---

## 2. Responsive Design Checklist
Every page must be inspected against 4 standard breakpoints:

Breakpoint | Width | Key Elements to Verify
:--- | :--- | :---
**Desktop 2K/Wide** | $1536px+$ | Max-width container (`max-w-[1536px]`), sticky sidebar placement, no excessive horizontal stretching.
**Desktop Standard** | $1280px$ | 2-column layout active, comfortable font sizes, clear hover effects.
**Tablet** | $768px$ | Sidebar collapses gracefully into mobile accordion or drawer; touch targets expand.
**Mobile** | $375px$–$430px$ | Sticky Floating Action Button (FAB) accessible by thumb; table of contents collapsed by default; zero horizontal scrollbar overflow (`overflow-x-hidden`).

---

## 3. Web Performance & Clean Code Standards
* **No Inline JS Handlers in Loops**: Avoid redundant `onclick="..."` where event delegation or unified listeners can be used.
* **Preserve Comments & Rationale**: Keep architecture notes and section markers (`<!-- ==================== PHẦN 1... -->`).
* **Clean Git Commits**: Always review `git diff` before committing to ensure no unintended scratch files or formatting regressions were introduced.
