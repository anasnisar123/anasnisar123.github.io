# anasnisar123.github.io

Personal research website of Syed Anas Nisar (Texas A&M University). Static site, no build step.

| page | file |
|---|---|
| Home (hero, About, affiliations, featured projects, Contact) | `index.html` |
| Projects | `projects.html` |
| Publications | `publications.html` |

**All content lives in `data.js`**: profile, contact details, affiliations, projects, publications and talks.

- Contact: fill `phone`, `linkedin`, `scholar`, `cv` in `CONTACT`. Empty values are hidden.
- CV: add `assets/cv.pdf` and set `cv: "assets/cv.pdf"`.
- Project figures: add images to `assets/figures/` and set each project's `image`.
- Headshot: add `assets/photo.jpg` and follow the comment in `index.html`.
- Logos are in `assets/logos/`.

After editing `data.js`, `main.js` or `style.css`, bump the `?v=` number on their links in the three HTML files so browsers load the new version right away.
