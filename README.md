# OMR project website

A static research site for GitHub Pages. It uses local HTML, CSS, JavaScript, PDFs, slide previews, and videos. No build step or external embeds are required.

## Preview locally

Open a terminal in the directory containing `index.html` and run:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. Use Ctrl+C in the terminal to stop the server.

## Publish on GitHub Pages

1. The site includes the eight-page course manuscript, the 27-slide presentation and the supporting experiment data. The PowerPoint includes ten embedded videos. The website also plays selected recordings on demand.
2. Create a separate **public** repository, for example `omr-research`. Your existing OMR code repository can stay private.
3. Push the contents of this directory to the `main` branch. Keep `index.html`, `.nojekyll`, `styles.css`, `site.js`, `media.css`, `media.js`, `assets/` and `research-updates/` together at the repository root. The commands below are for a new, empty repository. Replace `YOUR-GITHUB-USERNAME` with your actual account or organization, and change `omr-research` if you use a different repository name.

```bash
git init -b main
git add -- .
git commit -m "Add OMR research project site"
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/omr-research.git
git push -u origin main
```

4. On that repository, open **Settings → Pages**. Select **Deploy from a branch**, then **main** and **/(root)**, and save.
5. The published address appears in Settings → Pages. With the example name, it will be `https://YOUR-GITHUB-USERNAME.github.io/omr-research/`.

[GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Maintain the site

- Edit text, links, highlights, and the full benchmark table in `index.html`. The benchmark values in `assets/benchmark.json` support the homepage comparison.
- To link the private or public code repository, set `codeRepository` in `site.js` to its full GitHub URL. Visitors still need GitHub access to open a private repo.
- The article PDF is `assets/omr-paper.pdf`. The slides are `assets/omr-slides.pdf` and `assets/omr-slides.pptx`. The browser-native Open PDF links provide selectable text. The in-page viewers use locally rendered WebP files so they also work in mobile browsers that do not embed PDFs.
- When replacing a document, update both the download and its numbered previews. The preview filenames are `assets/paper/01.webp` through `08.webp` and `assets/slides/01.webp` through `27.webp`. If page counts or slide titles change, update the `documents` and `slideTitles` constants and the initial paper state in `index.html`. The `tools/render_pages.py` helper takes the two PDFs and regenerates the previews using PyMuPDF and Pillow.
- The cover rover art is an illustration from the project deck. The MP4s are recorded simulation clips. Pages show lightweight posters and request video on Play. The results summarize the reported course-paper and project experiments.

## Design references

- [GemNav](https://csiro-robotics.github.io/GemNav/) for its early document links and labeled navigation demos.
- [SALON](https://theairlab.org/SALON/) for short, task-specific off-road demonstrations and a separate method overview.
- [OpenVLA](https://openvla.github.io/) for separating the main result from the detailed evaluation.
