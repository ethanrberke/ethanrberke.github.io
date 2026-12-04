# Ethan Berke portfolio

A plain HTML/CSS/JS site. There is no build step, framework, or Wix: every page is a file you can open and edit.

## What's in here

- `index.html` is the home page (hero, project grid, about, contact).
- `projects/` has one page per project.
- `assets/site.css` holds all the styling, `assets/site.js` has the click-to-enlarge image viewer, and `assets/favicon.svg` is the tab icon.
- `img/` has web-sized images, one folder per project.
- `files/` has the resume and the project reports (PDF).

## Put it online with GitHub Pages (free)

1. Make a GitHub account at github.com if you don't have one.
2. Create a new public repository named `YOUR-USERNAME.github.io` (use your real username).
3. On the repository page, click **Add file → Upload files**, drag in everything in this folder (including the `.nojekyll` file), and click **Commit changes**.
4. Open **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, and save.
5. After a minute or two the site is live at `https://YOUR-USERNAME.github.io`.

To use a custom domain like `ethanberke.com`, buy the domain from any registrar, then add it under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.

## Updating it

- **Resume:** replace `files/Ethan-Berke-Resume.pdf` with the new PDF, keeping the same file name, and every Resume link updates.
- **Text:** open the page's `.html` file and edit the words between the tags.
- **New project:** copy an existing file in `projects/`, change the text and images, then add a card for it in the project grid in `index.html`.
- After editing, upload the changed files to the repository again (or commit them with GitHub Desktop).

## Link previews

When you know the final address, you can add these lines inside `<head>` in `index.html` so LinkedIn and texts show a preview image:

```html
<meta property="og:url" content="https://YOUR-ADDRESS/">
<meta property="og:image" content="https://YOUR-ADDRESS/img/macropad/v2-side-sm.webp">
```
