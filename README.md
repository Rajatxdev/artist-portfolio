# Julian Vale — Artist Showcase Website

A clean, 4-page artist showcase website built with vanilla **HTML, CSS, and JavaScript** featuring:

- **Empty image spaces** ready for the real artist's photos and artworks (all demo images removed)
- **About the Artist** featured on both `index.html` and `contact.html`
- **Actual social media app icons** (WhatsApp, Instagram, Email, Call) — no raw phone numbers, emails, or handles displayed on screen
- **Dark / Light theme toggle** with sun/moon icon in the header (saved in `localStorage`)

## Setup

1. **Add your images:** Place your photos inside `images/` and replace the `.img-placeholder` blocks in the HTML files with `<img src="images/your-file.jpg" alt="..." class="art-img" />` (and fill in `data-src="images/your-file.jpg"` on gallery cards).
2. **Connect the real artist:** Open `script.js` and edit `ARTIST_CONTACT` at the top with the real email, WhatsApp number, and Instagram username. All social app icon buttons update automatically.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the defaults (**Framework Preset**: `Other`, **Root Directory**: `./`, no build command needed).
4. Click **Deploy**.
