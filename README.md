# 🎂 Birthday Surprise — Premium Digital Gift

A luxurious, fully-responsive **birthday surprise website** built with pure
**HTML5 + CSS3 + Vanilla JavaScript** (no frameworks, no backend). It ships with
5 premium themes, a full no-code customization panel, animated sections,
music player, confetti/fireworks, and a beautiful loading screen.

Perfect as a personalized digital gift to sell on **Fiverr / Gumroad**.

---

## 📁 Folder Structure

```
index.html      → all markup / sections
config.js       → ⭐ EDIT THIS to customise everything (names, text, photos, music…)
style.css       → design system, 5 themes, animations, responsive rules
script.js       → rendering, effects, settings panel (no need to edit)
images/         → gallery & memory photos
audio/          → background music (add your .mp3 here)
README.md       → this file
```

## 🚀 Quick Start
Open `index.html` in any browser. That's it — no build step required.

Everything can be edited **without touching code** using the **⚙ Customize**
button (top-right). Changes are saved in your browser (localStorage).

---

## ✏️ How to Customize (No Code)

Click **⚙ Customize** and you can change:

- Recipient & Sender names, birthday date (drives the live countdown)
- Hero title, eyebrow, subtitle
- The full birthday letter
- Quotes (one per line, use `text | author`)
- Accent color, font style, animation speed
- Upload gallery photos & background music
- Switch between 5 themes instantly
- Show / hide any section

Press **Save Changes** to persist, or **Reset to Default** to start over.

---

## 🛠 How to Edit in Code (VS Code)

**Everything you can change lives in one file: `config.js`.** Open it in VS Code,
change the values, save the file (Ctrl/Cmd + S), then refresh the browser.

> ℹ️ Note: values you change in the on-screen **⚙ Customize** panel are saved in
> the browser and will override `config.js`. If your edits to `config.js` don't
> show up, click **⚙ Customize → Reset to Default** once to clear old browser
> data — after that `config.js` is always the source of truth.

### Change the name
```js
recipientName: "Amara",   // → your recipient
senderName: "Alex",       // → you
birthdayDate: "2000-07-04" // → powers the live countdown
```

### Replace photos
Drop your images into the `images/` folder (keep the same names, or add new
ones) then list them:
```js
photos: ["images/photo1.jpg", "images/photo2.jpg", ...],
portrait: "images/portrait.jpg"
```
(or just upload them from the Customize panel).

### Change music
Put an `.mp3` in a `music/` (or `audio/`) folder and set:
```js
audioSrc: "music/song.mp3",
trackTitle: "Our Song",
```

### Edit the timeline
```js
timeline: [
  { icon:"✨", date:"2019", title:"The Beginning", text:"..." },
  ...
]
```

### Edit reasons / memory wall / quotes
Edit the `reasons`, `wall`, and `quotes` arrays in `config.js` the same way.

---

## 🎨 Themes
5 built-in themes: Elegant Pink, Royal Blue, Luxury Black & Gold, Purple Dream,
Minimal White. Each retheme colors, backgrounds, buttons, cards, hero & footer
instantly. Defined via `[data-theme="..."]` blocks in `style.css`.

---

## 🌐 Deploy on Netlify

1. Go to [netlify.com](https://netlify.com) → **Add new site → Deploy manually**.
2. Drag & drop this whole folder (`index.html`, `style.css`, `script.js`,
   `images/`, `audio/`).
3. Done — Netlify gives you a live URL you can share instantly.

**Alternative:** connect a Git repo and Netlify auto-deploys on every push.
No build command needed — set publish directory to the project root.

---

## ✅ Highlights
- 100% responsive (mobile → desktop)
- Accessible (ARIA labels, keyboard lightbox, reduced-motion support)
- SEO-friendly meta + Open Graph tags
- Fast, dependency-free, easy to resell

Made with ♥ as a premium personalized gift.
