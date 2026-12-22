# Freshly Dropped – website

Desktop website for **Freshly Dropped**, a meal-kit brand: fresh ingredients and easy recipes, dropped at your door every week.
UI/UX case study by Shahab Fotouhian (Code Labs Academy, UX/UI Product Design, 2026).

Designed in Figma (style guide, component library, hi-fi screens), then built here as a plain HTML/CSS/JS site – no build step.

## Pages

Each screen is its own HTML page. They share one header, footer and stylesheet, and `js/app.js` fills in each page's content from the same recipe data, so cards and components look identical everywhere.

| File | Screen |
| --- | --- |
| `index.html` | Home – hero, quick picks, this week's drop, promo, seasonal recipes, how it works |
| `recipes.html` | Search & filter – live search, 6 filter groups, sort, pagination |
| `recipe.html?id=<id>` | Recipe – servings stepper (amounts recalculate), ingredients/nutrition tabs, method, add to list |
| (pop-up on recipe) | Add to list – "I have it" chips leave items off the list |
| `list.html` | Shopping list – merged by aisle or by recipe, tick → "Clear ticked" → "In basket" |
| `favourites.html` | Favourites – filters, empty state when nothing is saved |
| `about.html` | About – values, numbers, team, FAQ accordion, careers (sample roles) |
| `checkout.html` | Checkout – plan → account → delivery → payment (`?step=`), order summary, form validation, promo code FRESH50 |
| `confirmation.html` | Order confirmation – first delivery date, box recipes, delivery details |
| `account.html?tab=` | Account – no box yet state; my deliveries (next box, change recipes, day/time, skip, pause), plan & payment (plan change, card, billing, cancel), details & address, preferences (diet, allergies, units, theme). All data stays in the browser |
| `help.html` | Help centre – topic cards, delivery facts, FAQ with topic filter (`?topic=delivery|box|pay`) |
| `contact.html` | Contact form with validation and a “Message sent” state (nothing is sent anywhere) |
| `legal.html#imprint` | Legal – imprint, privacy, cookies, accessibility, terms. Case-study sample texts that describe how this demo works |
| `cook.html?id=<id>` | Cook mode – one step at a time, ← → keys, built-in timer, screen stays on, “Dinner’s served” at the end |

All 16 recipes have full ingredients, method, nutrition and cook mode.

Everything works in the browser without a server: favourites, shopping list, order and newsletter sign-up are kept in localStorage (clear site data to reset). There are no real payments: card details are checked in the page and never stored or sent, and no emails go out.

## Design system

All values come from the Figma file (pages 07 Style Guide and 10 Component Library).

- **Colours:** plum `#2A1A3A` (text, borders, shadows) · cream `#FFF6E9` (page) · white (surfaces) · lime `#C8F169` (selected/active, icon discs) · leaf `#17743F` (primary action, hover `#0F5C31`) · sunny `#FFC93C` (attention: stickers, badges, notices, timer) · pink `#FFB8C8` (care: favourites, allergens, help) · lilac `#D6CCE0` (quiet: pause, avatar) · tomato `#FF5A3C` (promo blocks + errors, never text) · muted `#5E4C6E`. Colour rotation only in marketing blocks (Home, About); info and transaction pages use white cards + one accent
- **Type:** Bricolage Grotesque for the loud parts (Display 72/72, H1 56/60, H2 40/44, H3 28/32, Label L 700 20/28, Button, Tag 800 14/20) · DM Sans for reading (Body L 20/28, Body 16/24, Caption 14/20, Label 600 16/24, Label S 600 14/20) · Caveat Bold 28/32 for one handwritten note per page, never for information
- **Spacing:** 4 px grid (4, 8, 12, 16, 24, 32, 48, 64, 96) · radius 8 / 16 / 24 / pill
- **Elevation:** hard offset shadows in the border colour (plum on light, cream on dark). Rest 4 px → hover lifts to 6 px → pressed sits flat (0). Floating modal 8 px. Toasts are flat.
- **Motion:** 100 ms ease-out-back for hover/press, 200–300 ms for toggles and sliding pills
- **Icons:** Iconly-style line icons, 24 px, 2 px stroke – exact paths from the Figma icon sets
- **Borders:** 3 px on containers (cards, panels, hero, modal, photos) · 2 px on every control (buttons, chips, fields, search, toggles, icon buttons). Icons on a 2 px border are 24 px

## Structure

```
index.html, recipes.html, recipe.html,
favourites.html, list.html, about.html,
account.html, help.html, contact.html, legal.html
                one file per screen (shared header, footer, toast, pop-up)
css/style.css   tokens, type, buttons, chips, cards, header, footer, toast, modal
css/pages.css   page layouts
js/app.js       recipe data, saved state, page content, interactions
img/            recipe photos + logo SVGs
```

## Recipes and photos

All 40 recipes live in `js/recipes.js` (data only; `js/app.js` is the logic). Amounts are per serving and scale with the servings stepper.

**Photos.** Every recipe has its own photo at `img/recipes/<id>.webp` (960×720, 4:3). Cook mode shows a photo for every step from `img/steps/<id>-<step>.webp` (960×768, 5:4); the last step uses the recipe photo. To replace one, save a landscape WebP with the recipe's id as the name. If a file is missing, the card shows a soft plate placeholder (`img/plate.svg`). The home hero, promo and About photos are `img/veg-box.webp`, `img/feast.webp` and `img/chopping.webp`.

## Recipe sources (for the copyright check)

- **Recipe text.** Titles, descriptions, tips, ingredient lists and method steps were written from scratch for this project (by Claude, Dec 2026). They describe common home dishes (shakshuka, dal, carbonara and so on). Dish ideas and ingredient lists are not protected by copyright; the wording is original and not copied from any cookbook or website.
- **Nutrition.** Calories, protein, carbs, fat, fibre and salt are rough per-serving estimates based on typical values for the ingredients, in the spirit of USDA FoodData Central (public domain, https://fdc.nal.usda.gov). They were not calculated ingredient by ingredient and should not be presented as exact.
- **Cooking times and temperatures** are standard home-cooking values, not taken from a single source.
- **Photos.** All recipe and site photos are AI-generated for this project (Figma AI, Gemini 3.1 Flash Lite Image, Dec 2026). They show the dish idea, not a cooked and photographed recipe.

## Run locally

Open `index.html` in a browser, or serve the folder (for example with the VS Code Live Server extension, or `npx serve .`).

## Deploy

Push to GitHub, import the repo in Vercel and deploy with the default settings (framework preset: Other, no build command, output directory = root).

## Credits
- Fonts (Bricolage Grotesque, DM Sans, Caveat) are hosted in `fonts/` (no Google Fonts request), SIL Open Font License – see `fonts/OFL-LICENSE.txt`.
- Accounts are simulated in the browser: log in, log out and the password reset (4-digit code shown on screen) only work on the device where the box was ordered.
- Empty shopping list illustration: “NoItemsCart”, “EmptyInbox” and “NoMessages” from *12 Empty States Icons* by Boris Kozelev (@visarts), free for commercial use with credit. Recoloured and animated for Freshly Dropped.
