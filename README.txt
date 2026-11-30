HEARTZO — SELECTED COLLECTION
=============================
22 projects selected by you: 8 Simulators, 3 Creative Corner entries, 11 Games.
All project thumbnails and the featured image are REAL browser screenshots of
these files. No AI-generated images are used anywhere in the website.
The original Desktop/ar files have not been changed.
FILE-MAP.json records each exact original selection and its packaged filename.
Fish Tracking is the selected Dipole School version with its displayed heading
and page title renamed. All other project HTML is copied as supplied.

GITHUB + YOUR EXISTING VERCEL SETUP
1. Extract the ZIP.
2. Put its CONTENTS at your GitHub repository root. Do not upload just the ZIP.
   Keep index.html, app.js, projects.js, styles.css, games/ and previews/ together.
3. In Vercel use Framework Preset: Other, empty Build Command,
   and Output Directory: . (the project root). No backend or API key is needed.
4. Import the repository, or push to the branch your existing Vercel project uses.
   Keep your existing domain attached to that project.
5. Vercel serves the site over HTTPS. That is required for webcam experiments.

GITHUB PAGES OPTION
Uploading source to GitHub does not enable hosting by itself. Configure once:
Repository Settings > Pages > Source: Deploy from a branch > main > /(root).
Use your actual branch name if different. Save. Subsequent pushes deploy there.
The included .nojekyll file and relative asset links support repo subpath URLs.
No GitHub Actions build or npm install is required for this static site.

The supplied window.mp4 is about 33 MB. If browser-based GitHub upload refuses
that file, push the folder using Git or GitHub Desktop instead.
Do not omit games/window.mp4: Beyond needs it beside games/window.html.

LOCAL PREVIEW
With Node.js installed: open a terminal in this folder and run npm start.
No dependency installation is needed. Open http://127.0.0.1:4173.
Camera APIs require localhost or HTTPS, not file://.

EDIT THE COLLECTION
projects.js holds names, categories, descriptions, local file paths, screenshot
paths and camera flags. Add future HTML in games/ and real screenshots in previews/.
Use real JPG screenshots; keep paths relative (no C:\ paths or localhost URLs).
The featured window cycles through the collection using its previous/next controls.

FEATURES
- Draggable desktop windows; close/reopen via shortcuts/taskbar; Tidy desktop.
- Real screenshot gallery with grid/list modes, search and category filters.
- Saved favourites and recently opened projects, stored only in this browser.
- Expanded library view, featured-project navigation and a random project button.
- Player dialog with restart, fullscreen and direct new-tab links.
- Closing the player removes the frame and stops the loaded experiment.
- Optional locally synthesized ambient rain; no sound starts on page load.
- Narrow screens stack the windows into a readable page.

DEPENDENCIES AND CAMERA TESTING
The desktop needs no JS libraries. Fonts have local fallbacks.
Some supplied projects use external scripts/fonts/model downloads, including
Three.js, WebGazer, MediaPipe and Google Fonts. Internet access is required for
those parts. Nothing in this package replaces those services with generated art.
Fish Tracking: base simulation checked; webcam eye tracking not enabled in QA.
Beyond: landing screen checked; camera gestures not enabled in QA; video included.
Snap Ignition: opened, but camera was not ready in the preview environment and
the hand tracker remained loading. Its screenshot honestly shows that state.
Camera gesture operation is therefore NOT certified by this package's checks.
Allow camera permission on the deployed HTTPS site to test on your own device.

WHAT WAS CHECKED
All 22 selected HTML files were opened in the browser and screenshots captured.
Several game launch screens were advanced into gameplay, including Tank Battle,
Endless Asteroid Run, Galactic Overdrive, Swamp Hunter, Night Water and Starforge.
Inline classic JavaScript syntax was checked in all 22 files.
Catalogue file and preview paths are checked by npm run check.
This is a launch/visual check, not completion testing of every level or mode.

HOSTING REFERENCE
https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
https://vercel.com/docs/builds/configure-a-build
