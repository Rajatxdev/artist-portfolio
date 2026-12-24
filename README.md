# Julian Vale — Artist Showcase & Direct Connect Website

A minimalist 4-page artist showcase website built with vanilla **HTML, CSS, and JavaScript** that displays artworks and connects buyers/clients directly to the real artist.

- **4 Pages**:
  - `index.html` — Showcase hero, newly launched spotlight, selected works triptych, and **Connect Directly With the Artist** section
  - `launches.html` — New & newly launched editions, originals, books/zines, exhibitions, promotional ideas, and direct WhatsApp reservation bar
  - `gallery.html` — Filterable archive with keyboard-enabled lightbox viewer (**WhatsApp Artist** + **Inquire** buttons per piece)
  - `contact.html` — Artist biography, exhibition timeline, direct contact cards (WhatsApp, Email, Instagram, Call), VIP drop waitlist, and inquiry form with one-click WhatsApp/Email handoff
- **Dark / Light Theme Toggle**:
  - Sun/moon icon button in the header (persisted in `localStorage`)

## Connect the Real Artist (1-Step Setup)

Open `script.js` and edit the `ARTIST_CONTACT` block at the very top:

```js
const ARTIST_CONTACT = {
  name: 'Julian Vale',
  studioName: 'Atelier Vale',
  email: 'studio@julianvale.art',
  whatsappNumber: '919876543210',
  phoneDisplay: '+91 98765 43210',
  instagramHandle: 'atelier.julianvale',
  location: 'Available worldwide · Studio by appointment',
  formEndpoint: '', // Optional: paste a Formspree endpoint for silent form email delivery
};
```

Every WhatsApp, Email, Instagram, and Call button across all 4 pages updates automatically from this single object.

## Deploy on Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the defaults (**Framework Preset**: `Other`, **Root Directory**: `./`, no build command needed).
4. Click **Deploy**.
