# Piyush Kumar Portfolio

A responsive portfolio for Piyush Kumar, built as a static website with HTML, CSS, and JavaScript. It includes the scroll-driven page-building animation, project search and filters, quick-view dialogs, case-study pages, experience, résumé, contact form, and a Cloud & DevOps projects page.

## Preview locally

On Windows, extract the ZIP and double-click `Preview.cmd`. It starts a local server and opens the site in your browser. Keep the minimized server window open while viewing the site. Python must be installed.

Use any static server from this folder. For example:

```bash
python -m http.server 4173
```

Open `http://localhost:4173`. Internal navigation works locally. For direct refreshes of a deep route such as `/projects/skillbridge`, use Vercel or another server configured to fall back to `index.html`.

## Deploy to Vercel

1. Extract this project and push the extracted folder to a GitHub repository you own.
2. In Vercel, choose **Add New → Project**, import that repository, and set **Framework Preset** to **Other**.
3. Leave **Build Command** and **Output Directory** empty; the site is already static at the repository root.
4. Deploy. `vercel.json` rewrites deep links to `index.html`, so case-study and other pages load directly.

The site has no required environment variables or paid services. The contact form opens a prefilled draft in the visitor's email app; it does not store or send messages through a server.

## Update content

- Edit name, intro, links, metrics, project descriptions, skills, experience, and education in `src/data.js`.
- Replace `assets/portrait.png` for the hero image.
- Replace `assets/Piyush-Kumar-Resume.pdf` for the downloadable résumé.
- Adjust layout and colors in `styles.css`.
- Adjust the timed section build animation in `src/motion.js` and `motion.css`.

## Check

```bash
npm test
```

This runs dependency-free tests for project filtering, routes, contact validation, email draft encoding, scroll progress, and required deployment configuration.
