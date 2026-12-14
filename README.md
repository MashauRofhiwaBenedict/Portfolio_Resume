# Rofhiwa Mashau portfolio

Plain HTML, CSS and JavaScript. No build step. Open index.html in a browser, or publish the folder with GitHub Pages.

Font: Inter, self-hosted in fonts/ (no internet connection to Google needed).

## Things to replace
- images/profile.jpg: your photo. Replace the file (same name) to change it.
- images/project1-5.svg: illustrations for the projects. Swap in real screenshots (change the src in projects.html and index.html) when you have them.
- documents/Rofhiwa_Mashau_CV.pdf: your CV (keep the file name). The page content on resume.html matches this PDF.
- Links marked data-placeholder in projects.html: add real href values and delete the data-placeholder attribute.

## Common edits
- Colours and fonts: css/style.css, section 1 (design tokens).
- Add a project: copy an <article class="card project-card"> in projects.html and set data-category to web, software, database or ai.
- Add a skill: copy a <li class="card skill"> in skills.html. Dots with class="on" show the level.
- Contact page: it lists your email, LinkedIn, GitHub and location (no form, since the site has no server). Edit the cards in contact.html.

## Publish on GitHub Pages
Create a repository (for example rofhiwa-portfolio), upload these files, then Settings > Pages > Deploy from branch > main > /root.
