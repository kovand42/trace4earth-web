# trace4earth.com – Angular source (revision after the first-impression test, Nov 2026)

Standalone Angular 22 application (no NgModules, zoneless, signals) that keeps the routes and the
`/assets/...` paths of the current site, and implements the recommendations of
*“Trace4Earth – Első benyomás teszt: videó és weboldal”* (28 Nov 2026).

## Run

```bash
npm install
npm start            # http://localhost:4200
npm run build        # production build in dist/trace4earth-web/browser
```

The build output is a static SPA: serve `index.html` for unknown paths (SPA fallback), as today.

## Copy your existing assets first

This repository contains **no images, video, fonts or datasets** of the current site.
Copy the current `assets` folder to `public/assets/` – the paths are unchanged:

| Path | Used by |
|---|---|
| `assets/images/*.png` (logo, video_poster, moreThan80Citizens, shopping, invoices, humandonotcount, img, half-deadTree, transparency, contact) | Home, header |
| `assets/logos/InBug-White.png` | header |
| `assets/videos/trace4earthwebsite.mp4`, `assets/videos/solution_co2_balance_flow.gif` | Home, Solution |
| `assets/fonts/{Roboto,Karla,OpenSans}/…woff2` | global styles |
| `assets/data/models/global_primary_energy_calc.csv` | Models |
| `assets/data/co2_by_country_sector.csv`, `assets/data/API_NE.CON.PRVT.CD_DS2_en_csv_v2_80731.csv`, `assets/data/ced_surface_website_data_with_original.csv` | CED analysis |
| `assets/js/video-analytics.js` | not referenced any more – add it back to `src/index.html` if you still need it |

New files that **are** included:

* `public/assets/data/substitution-factor.json` – monthly inputs of the CO₂ substitution factor (add one line per month).
* `public/assets/legal/impressum.html` – copied from the current site.
  **`privacy.html` and `terms.html` are not included:** export the current texts into
  `public/assets/legal/privacy.html` and `public/assets/legal/terms.html` (plain HTML fragments).

## What changed, mapped to the review

### Immediately (small effort, big effect)
| Review recommendation | Implementation |
|---|---|
| Make clear it is a proposal / framework, not an app | Badge “Early-stage proposal · not an app” and lead text on the first screen; “Where we are now” band directly below (`pages/home`). |
| Put the About page’s first sentence on top of Home, above the video | It is the H1 of Home; the video sits beside it (below it on mobile). |
| Short line about the early stage and what one can do now | “Where we are now” band + audience cards with concrete next steps. |
| Browser tab title of About should be “Trace4Earth - About” | Every route has its own title (`app.routes.ts`). |

### Short term
| Review recommendation | Implementation |
|---|---|
| New video cut, sample receipt instead of the abstract grid | Video itself is out of scope of the code – see `docs/video-recut-script.md`. On the page a sample receipt with a CO₂ column explains the idea without the video. |
| Small words flash too fast | A sentence-level transcript (“Read the text of the video”), also in Hungarian. |
| Separate entry points for individuals, companies, policymakers | “What it means for you” cards, each with a next step: follow on LinkedIn / become a pilot partner / review the methodology. |
| Move CED charts and the 3D plot from Home to Insights; simpler chart on mobile | Home has no charts. The country chart and the CED plots are on `/ced-analysis`; the 3D surface is shown only on screens ≥ 900 px, everyone gets a 2D line chart. Plotly is loaded only on pages with charts. |

### Medium term
| Review recommendation | Implementation |
|---|---|
| Correlation is not causation (CED) | Correlation is computed live for levels **and** for year-over-year changes; the interpretation text adapts to the result; new “Limitations” section. |
| “Material consumption” vs USD data | Renamed to “private consumption expenditure (current US$)” everywhere, with an explanation. |
| Caption that does not match the chart | Removed; every chart has a caption describing exactly what it shows. |
| “More than 70% accuracy” too strong (Models) | Replaced by computed statistics (model ÷ measured for the whole period and for single years, range, standard deviation) and a “How to read this” paragraph. |
| Unusual unit (10⁴⁰ molecules) | Values in GtCO₂ with a switch to ppm. Emission factors: IPCC 2006; 1 ppm ≈ 7.78 GtCO₂. **See note below.** |
| No comparison with existing methods | New insight `/existing-methods` (GHG Protocol, ISO 14067, PEF, consumption-based accounts, CBAM) incl. “where existing methods are ahead today”. |
| Solution flowchart letters too small | The 3329×332 px image is replaced by an HTML step flow with large text (stacked on mobile). |
| Hungarian video subtitles and website | EN/HU switch in the header (remembers the choice, defaults to the browser language). Home and About are fully translated, the video transcript too; Insights are English with a Hungarian note. Add keys in `src/app/i18n/hu.ts` to translate more. |
| Verify with real measurements | Simple Analytics stays in `index.html`; buttons and links have distinct texts so clicks can be tracked. User tests are outside the code. |

## Please check before publishing

1. **Models page numbers.** The page now *computes* the model from `global_primary_energy_calc.csv`
   (coal/oil/gas TWh × IPCC factors − ocean and land sink columns, compared with the change of the `co2 ppm` column).
   This is a transparent re-implementation, not your current code, so the figures can differ from the published
   0.71 / 0.2975. If you want to keep your own calculation, replace `fossilGt()` and `model()` in
   `src/app/pages/models/models.ts` – only the units need to change to address the review.
   The `absortion_ocean` / `absortion_land` columns are assumed to be GtCO₂ per year (Global Carbon Budget).
2. **Content added by us that the team should confirm:**
   * Home: receipt example (illustrative values, marked as such) and the “Where we are now” text.
   * Solution: section “Open questions we are working on”.
   * `/existing-methods`: the whole article (written to be factual and non-competitive – please have it reviewed).
   * `/co2-substitution-factor`: published here as an Insight; the October 2026 inputs are in the JSON file.
3. **Legal pages:** add `privacy.html` and `terms.html` (see above).

## Structure

```
src/app/
  app.ts / app.routes.ts / app.config.ts   shell (header, language switch, footer), routes, router config
  core/      lang.service.ts + t.pipe.ts (EN/HU), plotly.service.ts (lazy CDN load), data.ts (CSV + statistics)
  i18n/      en.ts, hu.ts
  shared/    article.ts (frame for Insight pages), chart.ts (Plotly wrapper), insights.data.ts (list of Insights)
  pages/     home, about, insights, solution, models, ced, methods, substitution, legal
public/assets/  data/substitution-factor.json, legal/impressum.html  (+ your existing assets)
docs/video-recut-script.md
```
