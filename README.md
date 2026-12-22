# Meals

Tap a meal, get its Lidl shopping list. Plain HTML/CSS/JS, works offline, data stays on the phone.

## Put it on GitHub Pages

1. Sign in at github.com, tap **+ > New repository**. Name it `meals`, choose **Public**, create it.
2. Open **uploading an existing file** and add all the files, not the zip and not a folder: `index.html`, `sw.js`, `manifest.json`, `icon-192.png`, `icon-512.png`, `icon-maskable.png`. Tap **Commit changes**.
3. Go to **Settings > Pages**. Source: **Deploy from a branch**. Branch: **main**, folder **/ (root)**. Save.
4. Wait a minute or two, then open `https://YOUR-NAME.github.io/meals/` in Chrome on the phone.
5. Chrome menu (three dots) > **Add to Home screen** > **Install**.
6. Open it once with internet and leave it open for about a minute so the photos are saved.

Clearing Chrome's site data for this address deletes your meals and photos.

## Import format

```json
{
  "name": "Piletina sa rižom",
  "emoji": "🍗",
  "servings": 6,
  "nutrition": { "kcal": 520, "protein": 38, "carbs": 55, "fat": 15 },
  "ingredients": [
    { "name": "piletina", "amount": 900, "unit": "g", "buy": true },
    { "name": "riža", "amount": 450, "unit": "g", "buy": true },
    { "name": "začini", "buy": true },
    { "name": "ulje", "amount": 30, "unit": "ml", "buy": false }
  ]
}
```

Only `name` and `ingredients` are required. `nutrition` is per serving. Optional: `"photo": "https://..."`.
For several meals use a list: `[ {...}, {...} ]`.

## Photo sources

Product photos load from lidl.rs (Lidl Srbija's product feed). They belong to Lidl and are linked for personal use.

| In the app | Lidl product shown |
|---|---|
| pileći karabatak | Domaći sveži pileći batak i karabatak |
| piletina | Domaće sveže pile |
| crni luk | Domaći crni luk |
| jaja | Jaja iz podnog uzgoja XXL |
| mleko | Pilos Sveže mleko XXL |
| paradajz | Paradajz |
| zelena salata | Iceberg salata |
| grčki jogurt | Pilos Adriatikos grčki tip jogurta |
| kačkavalj | Kačkavalj krstaš |
| šunka | Baroni Pizza šunka |
| paradajz sos | Baresa Pasirani paradajz |
| kukuruz | Freshona Kukuruz šećerac |
| pavlaka | Pilos Kisela pavlaka XXL |
| krompir | Domaći beli krompir |
| limun | Limun |
| sir | Pilos Trapist sir |
| kobasice | Carnex Domaća kobasica |

Meal photos come from Wikimedia Commons: *Lasagna.jpg* (Jon Sullivan, public domain), *Chili con carne 1.jpg* (Mark Pellegrini, CC BY-SA), *Beef Shawarma.jpg* (Hill93).
