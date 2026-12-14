# Rofhiwa Mashau portfolio

Plain HTML, CSS and JavaScript. No build step. Open `index.html` in a browser, or publish the folder with GitHub Pages.

Fonts: Inter and Sora, both self-hosted in `fonts/` (no Google connection needed).

## Publish on GitHub Pages

1. Create a repository (for example `rofhiwa-portfolio`).
2. Upload the files so that `index.html` is in the **root** of the repository, not inside another folder. Unzip first, then upload the files inside the unzipped folder (including `.nojekyll`).
3. Go to Settings > Pages > Build and deployment > Deploy from a branch > `main` > `/ (root)` > Save.
4. Wait a minute or two. The site is at `https://USERNAME.github.io/REPOSITORY/`.

If you see this README instead of the site, `index.html` is not in the repository root.

All links use relative paths and lowercase file names, so the site works at a sub-folder address like `/rofhiwa-portfolio/`. If you add files, keep names lowercase and match the capitalisation exactly in your links, because GitHub Pages is case-sensitive.

## Things to replace

- `images/profile.jpg` (dark mode) and `images/profile-light.jpg` (light mode): your photos. Replace the files, keeping the names.
- `images/project1.svg` to `project5.svg`: project illustrations. Swap in real screenshots by changing the `src` in `projects.html` and `index.html`.
- `documents/Rofhiwa_Mashau_CV.pdf`: your CV (keep the file name). The page content in `resume.html` matches this PDF.
- Links marked `data-placeholder` in `projects.html`: add real `href` values and delete the attribute.

## Common edits

- Colours and fonts: `css/style.css`, section 1 (design tokens).
- Add a project: copy an `<article class="card project-card">` block in `projects.html` and set `data-category` to `web`, `systems`, `database` or `ai`.
- Add a skill: copy a `<li class="card skill">` in `skills.html`. Dots with `class="on"` show the level.
- Contact page: email, phone, WhatsApp, LinkedIn, GitHub and location cards are in `contact.html` (no form, since the site has no server).
