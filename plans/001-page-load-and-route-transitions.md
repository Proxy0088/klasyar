# 001 — Smooth page load and route transitions

- **Status**: TODO
- **Commit**: working-tree (uncommitted local workspace)
- **Severity**: MEDIUM
- **Category**: Missed opportunities & Cohesion / Performance
- **Estimated scope**: 3 files (`src/css/style.css`, `src/App.jsx`, `src/pages/Login.jsx`)

## Problem

1. **Instant route swaps (`src/App.jsx:27-52`):** Navigating between dashboard routes (`/student`, `/student/classes`, `/student/qa`, `/student/planner`, `/`, `/classes`, `/board`, `/generator`, `/market`) teleports the entire `<Routes>` tree with zero entrance transition, making page switches feel abrupt.
2. **Loading screen motion (`src/pages/Login.jsx:96-114`):** The loading card appears without a controlled entrance, and its progress bar uses `animate-pulse` + `transition-all duration-700` on `w-3/4` (which animates `width` / layout and `all` properties instead of GPU-composited `transform` and `opacity`).

Current code:

```jsx
/* src/App.jsx:27-30 — current */
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
```

```jsx
/* src/pages/Login.jsx:110-112 — current */
          <div className="w-full h-2 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
            <div className="h-full bg-violet-500 rounded-full animate-pulse w-3/4 transition-all duration-700" />
          </div>
```

## Target

1. **Shared motion tokens in `src/css/style.css`:**
   - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);`
   - `--page-enter-dur: 220ms;` (within the `< 300ms` UI budget)
2. **Route content entrance (`src/App.jsx`):**
   - Wrap `<Routes>` in a keyed container (`key={location.pathname}`) or animate `main` via a lightweight `.t-page-enter` class on route change:
     - `from`: `opacity: 0; transform: translateY(8px) scale(0.99); filter: blur(2px);`
     - `to`: `opacity: 1; transform: translateY(0) scale(1); filter: blur(0);`
     - `animation: t-page-enter var(--page-enter-dur) var(--ease-out) both;`
   - Keep `transform` + `opacity` + `filter: blur(2px)` (well under the `20px` Safari limit) and never `scale(0)`.
3. **Loading screen (`src/pages/Login.jsx`):**
   - Apply `.t-page-enter` to the loading card.
   - Replace `animate-pulse w-3/4 transition-all duration-700` with a GPU-composited `transform: scaleX(...)` progress animation (`t-progress-fill` over `1050ms` `var(--ease-out)`), no `transition: all`, no layout `width` animation.
4. **Accessibility (`prefers-reduced-motion: reduce`):**
   - Drop `transform` and `filter: blur()` under `prefers-reduced-motion: reduce`, keeping a gentle `180ms ease` opacity fade (`t-page-enter-reduced`) so comprehension is preserved without motion.

## Repo conventions to follow

- Motion tokens and `t-*` classes live in `src/css/style.css` (exemplar: `:root` tokens + `.t-input` / `.t-reorder` + `@media (prefers-reduced-motion: reduce)` in `src/css/style.css:12-120`).

## Steps

1. In `src/css/style.css`, add `--ease-out: cubic-bezier(0.23, 1, 0.32, 1);` and `--page-enter-dur: 220ms;` to `:root`, plus `.t-page-enter`, `@keyframes t-page-enter`, `.t-progress-bar`, `@keyframes t-progress-fill`, and the `@media (prefers-reduced-motion: reduce)` opacity-only fallback.
2. In `src/App.jsx`, wrap `<Routes location={location}>` in `<div key={location.pathname} className="t-page-enter">` so every route transition plays the `220ms` `var(--ease-out)` entrance cleanly.
3. In `src/pages/Login.jsx`, add `t-page-enter` to the loading card container and replace the `animate-pulse w-3/4 transition-all duration-700` bar with `t-progress-bar` (`transform: scaleX()`).

## Boundaries

- Do NOT modify `src/components/liquid-glass/*` (`GlassButton`, `GlassTabs`, `GlassSelect`, `GlassCard`).
- Do NOT animate `src/partials/Header.jsx` (`.liquidGL-navbar`) on route change — keep the sticky Liquid Glass navbar grounded while page content transitions beneath it.
- Do NOT add new dependencies (`framer-motion` / `motion` is not needed for this CSS transition).

## Verification

- **Mechanical**: Run `vite build` (or inspect in Vite dev server) and confirm `0` console errors and `0` horizontal overflow.
- **Feel check**:
  - Switch rapidly between `/student`, `/student/classes`, `/student/qa`, `/student/planner`: confirm each page settles in `220ms` with no jarring teleport and no `Header` flicker.
  - Submit `دانش` on `/login.html`: confirm the loading card enters smoothly and the progress bar fills via `scaleX` without layout jump.
  - In DevTools Rendering panel, enable `prefers-reduced-motion: reduce` and confirm vertical translation/blur are removed while the `180ms` opacity fade remains.
- **Done when**: Route switches and login loading both use `.t-page-enter` / `.t-progress-bar` with `var(--ease-out)` and pass the feel check with `0` console errors.
