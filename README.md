# छिटो · Chhito — Nepali typing

A small static website for learning and testing Nepali (Devanagari) typing on the **Nepali Romanized (MPP)** keyboard layout.

- **`index.html` — Chhito speed test.** A minimal, Monkeytype-style typing test: time (15/30/60/120 s), word count (10/25/50/100) and sentence modes, common or office/construction word lists, punctuation and Nepali numbers, live WPM, accuracy, consistency, a speed chart, personal bests and four themes.
- **`practice.html` — practice game.** Six levels from single letters to vowel signs, joined letters, work words and full sentences, with an on-screen keyboard that lights up the next key.
- **`keyboard/` — macOS keyboard layout.** A downloadable `.keylayout` file for the MPP Nepali Romanized layout, with install steps and a key chart.

Both typing pages read the *physical* key pressed, so they work whatever keyboard layout is selected on the computer. A physical keyboard is needed.

No build step, no dependencies: plain HTML, CSS and JavaScript. Fonts load from Google Fonts; without internet the browser falls back to the system's Devanagari font. Scores and settings are saved in the browser's local storage.

## Run locally

Open `index.html` in a browser.

## Publish with GitHub Pages

1. Push this folder to a GitHub repository.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Keyboard layout

Key map based on the Nepali Unicode Romanized layout by Madan Puraskar Pustakalaya (MPP).

| Example | Keys |
|---|---|
| नमस्ते | `n m s / t e` |
| धन्यवाद | `D n / y v a d` |
| निर्माण | `n i r / m a N` |
