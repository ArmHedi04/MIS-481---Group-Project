# MIS-481---Group-Project

Restructuring This Website -> https://www.lovesaccounting.com

Academic redesign concept for **Love's Accounting** (Hillcrest, San Diego). MIS 481, Project 2, Fall 2026.
Not the official website of the business.

## Sitemap

| Page | File | Owner | Interactive feature |
| --- | --- | --- | --- |
| Project overview | `index.html` | Nicolas | - |
| Home | `html/home.html` | Teammate 2 | Animated stats counters (JS) |
| Services | `html/services.html` | Teammate 3 | Fee estimator (JS) |
| About | `html/about.html` | Teammate 4 | Interactive FAQ (JS) |
| Contact | `html/contact.html` | Teammate 5 | Appointment request form, demo mode (JS) |

Shared features on every page (Nicolas, `js/main.js`): mobile menu, Tax Day countdown,
header that shrinks on scroll, dark mode, scroll animations and a hidden easter egg.

## Team roles

| Name | Role | Branch |
| --- | --- | --- |
| Nicolas | UX/UI Designer & Lead Front-End Developer | `nicolas-layout-base`, `nicolas-visual-design` |
| [Name] | Project Manager & GitHub Coordinator | `name-home` |
| [Name] | Business Analyst | `name-services` |
| [Name] | Content, AI & Quality Specialist | `name-about` |
| [Name] | Front-End Developer | `name-contact` |

## Team rules (to avoid merge conflicts)

1. Never work directly on `main`. Work on your own branch and open a pull request.
2. Only edit your own files:
   - your page in `html/` (only inside `<main>`),
   - your own `css/your-page.css` and `js/your-page.js`.
3. Do not edit the shared files: `css/styles.css`, `js/main.js`, the header and the footer.
   If you need a change there, ask Nicolas.
4. Use the shared classes: `container`, `section-soft`, `card-grid`, `card`, `card-icon`,
   `btn`, `btn-outline`, `eyebrow`, `lead`, `photo`.
5. **Colors: always use the variables** (`var(--text)`, `var(--text-muted)`, `var(--accent)`,
   `var(--surface)`, `var(--border)`, `var(--bg-soft)`). Never write a color like `#333` by hand:
   dark mode only works if your page uses the variables.
6. **Scroll animations:** add `class="reveal"` to any section or card and it will appear on scroll.
7. Delete the dashed wireframe boxes (`class="wf"`) on your page as you replace them with real content.
8. Commit small and often, with clear messages in English (e.g. `Add FAQ questions to about page`).
9. Log any AI help in `AI-USAGE.md`.

## Daily Git workflow

```bash
# Before you start working
git checkout main
git pull origin main
git checkout your-branch
git merge main

# After each small piece of work
git add your-files
git commit -m "Describe what you changed"
git push
```

When your page is done, open a pull request from your branch into `main` on GitHub.
