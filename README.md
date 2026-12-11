# MIS-481---Group-Project

Academic redesign concept for **Love's Accounting**, an independent accounting practice in Hillcrest, San Diego.
MIS 481 (E-Business), Project 2, San Diego State University, Fall 2026.

**This is not the official website of the business and it is not affiliated with it.**
Forms work in demo mode only: nothing is sent or stored.

- Original website: https://www.lovesaccounting.com
- Our redesign (Netlify): [ADD NETLIFY URL]

## Problems we found and how we fixed them

| Problem on the original site | Our fix |
| --- | --- |
| Images don't match the content they go with | Every section uses a visual that matches it, including real photos of Gina |
| Links go to the wrong place (generic Google page, YouTube video replaces the site) | The Google button points to the real listing, the video is embedded on the Home page and external links open in a new tab |
| Weak navigation and color scheme | A simple 4-page menu that works on mobile, one accent color (deep purple), clear typography and dark mode |

## Pages

| Page | File | Owner | Interactive features (JavaScript) |
| --- | --- | --- | --- |
| Project overview | `index.html` | Nicolas | Shared features below |
| Home | `html/home.html` | Armaan | Animated stats counters, embedded intro video |
| Services | `html/services.html` | Brendan | Fee estimator (illustrative prices) |
| About | `html/about.html` | Carmen | Concern tabs, "Read more" for Meet Gina, FAQ filters and "Expand all" |
| Contact | `html/contact.html` | Leonardo | Appointment request form with in-person or virtual preference and weekday date/time validation during business hours (demo mode), business hours, map |

## Shared features (every page)

| Feature | Where | Built by |
| --- | --- | --- |
| Design system: Manrope font, color variables, buttons, cards | `css/styles.css` | Nicolas |
| Mobile menu: one column, all links the same size | `js/main.js` | Nicolas |
| Tax Day countdown bar at the top of every page | `js/main.js` | Nicolas |
| Header that shrinks and gets a shadow on scroll | `js/main.js` | Nicolas |
| Dark mode that remembers the choice | `js/main.js` | Nicolas |
| Scroll animations (`class="reveal"`) | `js/main.js` | Nicolas |
| Email menu: Gmail, Outlook, email app or copy address | `js/main.js` | Nicolas |
| Easter egg: type 1040 on any page | `js/main.js` | Nicolas |
| Open/closed badge; header button switches between "Call me" and "Email me" | `js/main.js` | Armaan |
| Logo, purple accent and first-person voice for Gina | all pages | Armaan |
| Footer redesign | all pages | Carmen |

## Team

| Name | Role | Branches |
| --- | --- | --- |
| Nicolas | UX/UI Designer & Lead Front-End Developer | `nicolas-layout-base`, `nicolas-visual-design`, `nicolas-final-touches` |
| Armaan | Project Manager & GitHub Coordinator | `armaan-home-changes`, `armaan-overall-changes` |
| Brendan | Business Analyst | `brendan-services` |
| Carmen | Content, AI & Quality Specialist | `carmen-about`, `carmen-footer`, `carmen-header-call`, `carmen-about-gina` |
| Leonardo | Front-End Developer | `leonardo-contact` |

How we used AI is documented in [`AI-USAGE.md`](AI-USAGE.md).

## Folder structure

```
index.html        Project overview page (opens first on Netlify)
html/             The 4 business pages
css/styles.css    Shared design system and header/footer styles
css/<page>.css    Styles for one page
js/main.js        Shared features
js/<page>.js      Features for one page
resources/        Logo and photos
```

## Run it locally

Open the folder in VS Code and click **Go Live** (Live Server extension).
Opening the files directly (`file:///...`) works, but the YouTube video will not play that way.

## Working rules

1. Never work on `main`: create a branch, commit small and often, and open a pull request.
2. Edit only your own page files. Changes to `styles.css`, `main.js`, the header or the footer: tell the team first.
3. Use the color variables (`var(--text)`, `var(--accent)`...), never hard-coded colors, so dark mode keeps working.
4. Log AI help in `AI-USAGE.md`.

```bash
git checkout main
git pull origin main
git checkout -b yourname-change
# edit, then:
git add your-files
git commit -m "Describe what you changed"
git push -u origin yourname-change
```
