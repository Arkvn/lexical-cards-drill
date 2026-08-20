# Lexicon — how to put it on your phone

This folder is a complete website. Nothing needs building or compiling.

```
index.html              the app
sw.js                   service worker (makes it work offline)
manifest.webmanifest    tells the phone it is an installable app
lora.woff               bundled typeface, Latin + Cyrillic
icon-*.png              home screen icons
```

All five kinds of file must sit **together in one folder**, and `index.html`
must keep that name.

---

## 1. Put it online (once, from a computer)

The app needs a web address — `https://`, not a file. A service worker will not
run from a file opened out of Mail or Files, which is why opening the old single
file on the phone never quite worked.

**Netlify Drop** is the shortest path and is free:

1. Go to `app.netlify.com/drop`
2. Drag this whole folder (or the zip) onto the page
3. You get an address like `https://silly-name-1234.netlify.app`
4. Optional: create a free account to rename it to something like
   `lexicon-drill.netlify.app` and keep it permanently

**Cloudflare Pages** and **GitHub Pages** work equally well if you prefer them.
Any host will do as long as it serves over `https`.

## 2. Install it on the iPhone

1. Open the address in **Safari** (not Chrome — on iOS only Safari can install)
2. Tap the Share button
3. **Add to Home Screen**

It now launches full-screen with the R/Я icon, no browser bars, and works with
the phone in aeroplane mode. On Android, Chrome offers **Install app** from its
menu.

## 3. Share it

Send the link. Each person installs their own copy; cards, timings and weak
items stay on their own device and are never sent anywhere. There is no server,
no account, no analytics.

To hand someone a deck you have edited, use **Export** in the app and send them
the JSON file; they use **Import**.

## 4. Updating later

When I give you a new `index.html`, replace the file on the host and bump
`VERSION` at the top of `sw.js` (e.g. `lexicon-v2.2`). That single change is what
tells installed phones to fetch the new version. Users get it automatically, or
immediately via **Check for updates** in the appearance screen.

Built-in cards merge by id, so updates never overwrite anyone's edits, history
or timings.

---

## Offline behaviour, precisely

- The app, its icons and the bundled Lora typeface are cached on first visit and
  work with no signal at all.
- Old Standard TT, Literata and IBM Plex are fetched from Google Fonts on first
  online run and cached after that. If they never load, the app falls back to
  Lora, which is bundled. Nothing breaks; the lettering simply changes.
- If you want zero dependence on Google, select **Lora** in the appearance
  screen and the app never needs those files again.

## Storage warning worth repeating

Everything lives in the phone's browser storage. iOS can evict it if the device
runs very low on space, or if the app goes unused for a long stretch. **Export**
occasionally — the accumulated timings are the part you cannot recreate.

---

## If you publish it

- **Google Play**: PWABuilder (`pwabuilder.com`) turns this URL into an Android
  package almost automatically. One-time $25 developer fee.
- **Apple App Store**: $99 per year, a Mac to submit, and Apple's guideline 4.2
  means a plain web wrapper may be rejected. Offline operation and a real icon —
  which this now has — are the minimum to argue it is a genuine app.
- Both stores will want a privacy policy. Yours is unusually easy to write: the
  app collects nothing and transmits nothing.

## Attribution

The bundled typeface is **Lora**, by Cyreal, under the SIL Open Font License 1.1
(`scripts.sil.org/OFL`). If you publish this anywhere, include a copy of the OFL
text alongside `lora.woff` — it is the one condition the licence attaches, and
it costs you nothing.

Old Standard TT, Literata and IBM Plex are also open licensed and are loaded
from Google Fonts rather than bundled here.

---

## The tip page (`tip.html`)

Open it in any text editor. Near the top is a block marked `TIP`. Fill in what
you want shown and delete the rest; a line is switched on by removing the two
slashes in front of it. Nothing else in the file needs touching.

The page then appears at `your-address/tip.html`, and the app links to it from
the appearance screen. To remove that link, set `TIP_URL = ""` near the top of
the script in `index.html`.

### About putting a bank card number on it

You can — `copyables` will display anything you type. But consider what a card
number is: a credential for *spending*, not an address for *receiving*. On an
open page it will be scraped by bots within days, and most issuers' terms treat
public disclosure of the number as your liability rather than theirs. It also
stops working the moment the card is reissued.

Safer identifiers that do the same job:

- **СБП by phone number** — the ordinary way to receive small transfers between
  Russian banks. A phone number in the open is a far smaller exposure than a PAN.
- **A bank payment link** — Tinkoff, Sber and others issue a permanent URL that
  opens the payer's banking app. The account behind it stays hidden.
- **Boosty** for a Russian-language audience; **Ko-fi**, **Buy Me a Coffee** or
  **PayPal.me** for colleagues abroad. These also handle receipts, which matters
  if the amounts ever stop being trivial.
- **`email`** in the config — people ask, you reply privately with whatever
  details suit that person. Zero public exposure, at the cost of one message.

If you do publish a card number anyway, use a card you can cancel without
disruption, not the one your salary arrives on.

### QR codes

Drop a file named `qr.png` into the folder and it appears on the page
automatically. Your banking app can usually generate one for a payment link.
If there is no such file, the page simply skips it.
