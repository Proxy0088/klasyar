# Animation Improvement Plans

| # | Title | Severity | Status |
| --- | --- | --- | --- |
| 001 | [Smooth page load and route transitions](./001-page-load-and-route-transitions.md) | MEDIUM | DONE |
| 002 | [Staggered bottom-to-top blur reveal for Teachers Q&A filter](./002-qa-staggered-blur-reveal.md) | LOW | DONE |

## Execution Order

1. `001-page-load-and-route-transitions.md` — Adds shared `--ease-out` token, `.t-page-enter` route transition, and GPU-composited loading progress bar.
2. `002-qa-staggered-blur-reveal.md` — Adds `.t-qa-item` staggered bottom-to-top blur reveal when switching subject tabs in `StudentTeachersQA.jsx`.
