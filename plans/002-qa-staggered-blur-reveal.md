# 002 — Staggered bottom-to-top blur reveal for Teachers Q&A filter

- **Status**: DONE
- **Commit**: working-tree (uncommitted local workspace)
- **Severity**: LOW
- **Category**: Cohesion & tokens / Missed opportunities
- **Estimated scope**: 2 files (`src/css/style.css`, `src/pages/student/StudentTeachersQA.jsx`)

## Problem

In `src/pages/student/StudentTeachersQA.jsx:135-171`, switching subjects in `GlassTabs` (`همه`, `ریاضی`, `فیزیک`, `شیمی`, `هندسه`) animates the whole list wrapper at once with `.t-page-enter` (`translateY(8px)`, `blur(2px)`, `220ms`), rather than staggering each question/answer card gently from bottom to top with a soft blur reveal. Additionally, subjects with zero questions (`شیمی`, `هندسه`) render nothing when selected (`visible.length > 0`).

Current code:

```jsx
/* src/pages/student/StudentTeachersQA.jsx:135-141 — current */
            {visible.length > 0 && (
              <div key={filter} className="t-page-enter space-y-4">
                {visible.map((q) => (
                  <article
                    key={q.id}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-xs border border-gray-200/70 dark:border-gray-700/60 p-5"
                  >
```

## Target

1. **Motion tokens & `.t-qa-item` in `src/css/style.css`:**
   - `--qa-reveal-dur: 280ms;` (within the `< 300ms` UI budget)
   - `--qa-reveal-blur: 6px;` (under the `20px` Safari cap)
   - `--qa-reveal-dist: 14px;`
   - `--qa-stagger: 55ms;` (within the `30–80ms` stagger band from `AUDIT.md`)
   - Keyframes `@keyframes t-qa-rise`:
     - `from`: `opacity: 0; transform: translateY(var(--qa-reveal-dist)); filter: blur(var(--qa-reveal-blur));`
     - `to`: `opacity: 1; transform: translateY(0); filter: blur(0);`
   - Animation: `animation: t-qa-rise var(--qa-reveal-dur) var(--ease-out) both;`
   - Under `@media (prefers-reduced-motion: reduce)`: drop `transform` and `filter: blur()`, keep `t-page-enter-reduced 180ms ease both` opacity fade.
2. **Staggered cards & empty state in `src/pages/student/StudentTeachersQA.jsx`:**
   - Remove `.t-page-enter` from the outer list container (`<div key={filter} className="space-y-4">`).
   - Apply `t-qa-item` to each `<article>` with `style={{ animationDelay: `${Math.min(idx, 5) * 55}ms` }}` so cards rise sequentially from bottom to top with a soft blur.
   - When `visible.length === 0`, render a clean empty-state card with `t-qa-item` explaining no questions exist for that subject yet.

## Repo conventions to follow

- Motion tokens and `t-*` classes live in `src/css/style.css` (`--ease-out`, `@media (prefers-reduced-motion: reduce)` at `src/css/style.css:178-225`).

## Steps

1. In `src/css/style.css`, add `--qa-reveal-dur`, `--qa-reveal-blur`, `--qa-reveal-dist`, `.t-qa-item`, `@keyframes t-qa-rise`, and its `@media (prefers-reduced-motion: reduce)` override.
2. In `src/pages/student/StudentTeachersQA.jsx`, replace `className="t-page-enter space-y-4"` with `className="space-y-4"`, add `t-qa-item` and `style={{ animationDelay: `${Math.min(index, 5) * 55}ms` }}` to each `<article>`, and add a `t-qa-item` empty-state card when `visible.length === 0`.

## Boundaries

- Do NOT modify `src/components/liquid-glass/glass-tabs.tsx`.
- Do NOT animate `Header` or the `GlassTabs` bar itself.
- Keep stagger delay capped (`Math.min(index, 5) * 55ms`) so long lists never feel sluggish or block interaction.

## Verification

- **Mechanical**: Open `/dashboard.html#/student/qa` in browser, click `ریاضی`, `فیزیک`, `شیمی`, `همه`, and confirm `0` console errors and `0` horizontal overflow.
- **Feel check**:
  - Switch between `همه`, `ریاضی`, and `فیزیک`: confirm each card rises gently from `14px` below with a `6px` blur resolving cleanly in `280ms`, staggered `55ms` apart.
  - Toggle `prefers-reduced-motion: reduce` in DevTools and confirm movement & blur are removed while opacity fade remains.
- **Done when**: Switching any subject tab in `GlassTabs` triggers the staggered bottom-to-top blur reveal on the Q&A cards with `0` console errors.
