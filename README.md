# Color Sprout

A joyful, voice-guided educational web app designed to help young children (ages 2–7) learn, recognize, mix, and sort colors through interactive play.

## Features

- **Explore (Learn Cards):** 12 vibrant colors (toggle between **Core 6** for toddlers and **All 12** for older kids) with spoken names, fun facts, and 36 custom hand-crafted SVG real-world object illustrations (apple, whale, sun, frog, carrot, grapes, flamingo, bear, penguin, cloud, elephant, turtle, and more).
- **Find It (Quiz Game):** Voice-guided color-identification and picture-match quizzes with **Easy**, **Medium**, and **Hard** levels, optional word hints for early readers, streak tracking, confetti bursts, and gentle encouragement on wrong tries.
- **Mix Lab:** Interactive paint-mixing bowl with 6 jars and 9 real color-mixing recipes (Orange, Green, Purple, Pink, Sky Blue, Gray, Lime, Teal, and Brown), a discoverable recipe book, and a **Challenge Me** prompt mode.
- **Sort It:** Drag-and-drop *or* tap-to-place color sorting game with 2-basket and 3-basket rounds.
- **Sticker Book & Progress:** Local star counter, color sticker tracker, and 6 achievement badges persisted safely in `localStorage` on the user's device—zero accounts, zero tracking, zero ads.
- **Accessibility & Audio:** Built-in Web Speech API narrator and soft Web Audio API chimes with one-tap **Voice** and **Sound** toggles, keyboard navigation (arrow keys & Escape), high-contrast labels, and `prefers-reduced-motion` support.

## Project Structure

```text
color-sprout/
├── index.html           # Semantic HTML5 app shell
├── css/
│   └── styles.css       # Tactile storybook Vanilla CSS design system
├── js/
│   ├── data.js          # 12 colors, 36 objects, 9 mix recipes, badges
│   ├── illustrations.js # 36 inline SVG object illustrations & UI art
│   ├── audio.js         # Web Audio chimes + Web Speech narrator
│   ├── confetti.js      # Lightweight canvas celebration burst
│   └── app.js           # Mode controllers, games, and Sticker Book
├── LICENSE
└── README.md
```

## Run Locally

Color Sprout is a zero-build static web app—no bundler or dependencies required.

Open `index.html` directly in your browser, or run a lightweight local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Go to your repository **Settings → Pages**.
2. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose the `main` branch and `/ (root)` folder, then click **Save**.

## License

MIT — see [LICENSE](LICENSE).
