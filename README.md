# छिटो · Chhito — Learn Nepali Typing

**Chhito** (छिटो, "fast") is a free, browser-based app for learning and practising Nepali (Devanagari) typing on the **Nepali Romanized (MPP)** keyboard layout. It takes you from your first letters to typing full sentences at speed, with no sign-up, install or internet connection needed.

Most Nepali typing tools are either outdated or built around the traditional (Preeti/Traditional) layout. Chhito is built for the Romanized layout, where keys follow English sounds (`k` → क, `n` → न, `m` → म), which makes it the quickest way for anyone who already types in English to start typing in Nepali.

---

## ✨ Features

### ⚡ Speed test — `index.html`
A clean, minimal typing test inspired by modern speed-typing sites.

- **Modes:** word count (10 / 25 / 50 / 100) and full sentences, with no countdown timer
- **Word lists:** everyday common words, or office and construction vocabulary
- **Options:** punctuation and Nepali numerals (०–९)
- **Live stats:** words per minute, accuracy and consistency, with a speed chart at the end
- **Key hints:** shows which key (and whether Shift) to press for the next letter
- **Personal bests** saved for each mode
- **Four themes:** serika, nepal, himal and paper
- **Shortcuts:** <kbd>Tab</kbd> to restart, <kbd>Esc</kbd> to stop

### 🎮 Practice game — `practice.html`
Six step-by-step levels, each with English meanings shown alongside the Nepali words:

| Level | Name | What you practise |
|---|---|---|
| १ | अक्षर | Single letters, consonants and vowels |
| २ | सरल शब्द | Simple words (घर, कमल, सडक) |
| ३ | मात्रा | Vowel signs (पानी, किताब, नेपाली) |
| ४ | जोडिएका अक्षर | Joined letters (नमस्ते, धन्यवाद, विद्यालय) |
| ५ | कामका शब्द | Work words (निर्माण, भुक्तानी, ठेकेदार) |
| ६ | वाक्य | Full sentences in 11 topics: everyday talk, home, food, travel, school, office, construction site, health, weather, festivals and shopping |

An on-screen keyboard lights up the next key to press, and your progress is remembered between visits.

### ⌨️ Keyboard layout for Mac — `keyboard/`
A downloadable `.keylayout` file for the MPP Nepali Romanized layout, with install steps and a full key chart, so you can type Nepali anywhere on your Mac.

### 🏔️ Little extras
Synthesized typing sounds, confetti when you finish a level, and a Himalaya and prayer-flag backdrop, all generated in code with no image or audio files. Animations respect the system's reduced-motion setting.

---

## 🔑 Works with any keyboard setting

Both typing pages read the **physical key** you press, not the character your computer produces. You can practise with your computer's English layout still selected: you don't need to install a Nepali keyboard first. A physical keyboard is required (phones and tablets aren't supported).

## 🔤 How the Romanized layout works

Keys map to the sounds they make in English. Use `/` (halanta) to join letters.

| Word | Meaning | Keys |
|---|---|---|
| नमस्ते | hello | `n m s / t e` |
| धन्यवाद | thank you | `D n / y v a d` |
| निर्माण | construction | `n i r / m a N` |

The full chart is on the keyboard page.

---

## 🚀 Getting started

### Run locally
No build step and no dependencies. Download or clone the repository and open `index.html` in your browser.

```bash
git clone https://github.com/Sachin455/Nepali-Typing.git
```

### Publish with GitHub Pages
1. Push this folder to a GitHub repository.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

---

## 🗂️ Project structure

```
nepali-typing/
├── index.html          # Chhito speed test
├── practice.html       # Six-level practice game
├── assets/
│   └── fx.js           # Shared sounds, confetti and mountain backdrop
└── keyboard/
    ├── index.html      # Install guide and key chart
    └── Nepali Romanized.keylayout
```

## 🛠️ Built with

- Plain **HTML, CSS and JavaScript**: no frameworks, libraries or build tools
- **Google Fonts** (Mukta for Devanagari, Roboto Mono for stats); falls back to the system's Devanagari font when offline
- **Local storage** for settings, scores and progress: nothing leaves your browser

## 🙏 Credits

Key map based on the Nepali Unicode Romanized layout by **Madan Puraskar Pustakalaya (MPP)**.

Made by [Sachin Karki](https://github.com/Sachin455).
