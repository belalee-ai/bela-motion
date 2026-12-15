<div align="center">

<p><a href="./README.md">简体中文</a> · <strong>English</strong></p>

<a href="https://motion-demo.belaleeai.com/"><img src="docs/images/bela-motion.webp" width="100%" alt="Bela Motion interactive motion library — click to open online"></a>

# Bela Motion · Interactive Motion Library

**297 live, tunable motion demos across 30 categories. See the motion first, then describe the exact rhythm to AI — or reuse the React / Remotion components directly.**

[**Open Live Library ↗**](https://motion-demo.belaleeai.com/)　·　[GIF Gallery](docs/GALLERY.md)　·　[Full Catalog (001–297)](CATALOG.md)　·　[Local Render](#run-locally--reuse)　·　[Changelog](#changelog)

</div>

Describing motion in plain words is hard: asking AI to "make the subtitle bounce" often sends the whole line jumping at once, when what you really wanted was **each word trailing slightly behind, gently overshooting the baseline, and settling smoothly**.

Bela Motion turns motion into clickable, tunable cards. Try searching `011` on the [live site](https://motion-demo.belaleeai.com/), type your own headline, dial in the tempo, and click **Copy Prompt**.

[![Live motion showcase: cipher decode, puffy type, trajectory ball, pendulum type, race bars, and radial spectrum](https://cdn.belaleeai.com/bela-motion/docs/previews/showcase.gif)](https://motion-demo.belaleeai.com/)

---

## Pick a Motion for Your Next Video

| **Introduce a Concept** | **Drive Rhythm & Pacing** |
| :--- | :--- |
| [![046 Acronym Expand](https://cdn.belaleeai.com/bela-motion/docs/previews/monogram.gif)](https://motion-demo.belaleeai.com/) | [![047 Counter-Scrolling Bands](https://cdn.belaleeai.com/bela-motion/docs/previews/bands.gif)](https://motion-demo.belaleeai.com/) |
| `046` Letters scale and rearrange while definitions reveal alongside. | `047` Dual opposing typographic ribbons cycling cleanly. |
| [![125 Isometric Cube Layers](https://cdn.belaleeai.com/bela-motion/docs/previews/cube-layers.gif)](https://motion-demo.belaleeai.com/) | [![155 Sankey Flow](https://cdn.belaleeai.com/bela-motion/docs/previews/sankey.gif)](https://motion-demo.belaleeai.com/) |
| `125` Staggered isometric blocks for architecture & model layers. | `155` Animated flow ribbons mapping sources to outcomes. |
| [![278 Rolling Spectrogram](https://cdn.belaleeai.com/bela-motion/docs/previews/spectrogram.gif)](https://motion-demo.belaleeai.com/) | [![279 Beat Track](https://cdn.belaleeai.com/bela-motion/docs/previews/beat-track.gif)](https://motion-demo.belaleeai.com/) |
| `278` Rolling frequency matrix to visualize voiceover energy. | `279` Timeline beat markers lighting up on edit points. |

All GIFs above are rendered frame-by-frame directly from the real components (looped silently). Browse 13 more animated loops in the [GIF Gallery](docs/GALLERY.md) or inspect exact presets in [manifest.json](docs/previews/manifest.json).

---

## 3-Step Workflow: Preview → Tune → Prompt

[![Live screenshot showing 048 Image Window and 049 Stacked Carousel side by side](docs/images/live-gallery.jpg)](https://motion-demo.belaleeai.com/)

1. **Find the move**: Filter by category or search by ID (e.g., `053` for Bento Expand). Cards with **Try It** switch into direct interactive mode.
2. **Dial in timing**: Open **Settings** to customize copy, font, palette, and speed. Toggle **Sound** beside the title to audition paired SFX (muted by default).
3. **Take the spec with you**: Click **Copy Prompt** to copy the ID, title, and precise motion description, then add your content & duration for any AI assistant or motion editor:

> Reference Bela Motion #053 ("Bento Expand") for a 4-second intro. Expand the center card while drawing the line chart left-to-right, counting up the KPI, and advancing the progress bar to 80%. Hold 0.5s for readability, then smoothly collapse the grid. Keep the original typography and palette.

For frame-accurate renders, pull the [React / Remotion components](src/) directly — see [Getting Started & Video Export →](docs/GETTING-STARTED.md).

<details>
<summary><strong>Interface screenshots: Settings, SFX audition & Copy Prompt</strong></summary>

[![Live comparison of word-by-word reveal vs. blur-up typography](docs/images/live-type.jpg)](https://motion-demo.belaleeai.com/)

![Settings panel for copy, typography, palette, speed, and intensity](docs/images/settings.png)

| Sound Effects | Copy Motion Prompt |
| --- | --- |
| ![SFX selector with volume and audition button](docs/images/sound-options.png) | ![Copied confirmation toast on card](docs/images/copy-prompt.png) |

</details>

---

## Run Locally & Reuse

No login or API key is needed online. For component editing or local Remotion video rendering, install **Node.js 22.12+** and npm.

### Ask Your AI Coding Assistant
Send this prompt to Claude Code, Codex, Cursor, Antigravity, or Gemini CLI:

```text
Read the README at https://github.com/belalee-ai/bela-motion,
clone the repository locally, run npm ci and npm run dev -- --port 3108,
and help me select and customize a motion demo ID for my current project.
```

### Manual Setup

```bash
git clone https://github.com/belalee-ai/bela-motion.git
cd bela-motion
npm ci
npm run dev -- --port 3108
```

Visit [http://127.0.0.1:3108/](http://127.0.0.1:3108/). The web preview loads fonts and sample media from CDN; before rendering locally with Remotion Studio, run `npm run assets:restore` followed by `npm run studio`.

---

## Changelog

- **2026-12-14**: Added bilingual Chinese/English README (`README.en.md`), AI assistant quick-start prompt, and clear version log.
- **2026-12-12**: Launched custom domain `motion-demo.belaleeai.com` with CDN-hosted previews, automated Cloudflare deployment, and live screenshots.
- **2026-11-25**: Added `#297` Interactive Legend Filtering, reaching **297 demos across 30 categories**.
- **2026-11-15**: Renamed to **Bela Motion** and shipped `#295` Scroll Reveal Header & `#296` Chart Window Zoom.

<details>
<summary><strong>Update Cadence, Boundaries & Licensing</strong></summary>

- New motion candidates are audited every 5 days for source license, deduplication, and live rendering ([UPDATES.md](docs/intake/UPDATES.md) · [UPDATE-POLICY.md](docs/intake/UPDATE-POLICY.md) · [RELEASE-CHECK.md](docs/RELEASE-CHECK.md)). Cloning does not install background jobs.
- Respects `prefers-reduced-motion`; custom image/audio uploads stay browser-local. Voice, captcha, and OS widgets are UI motion demonstrations only.
- Demos `001–030` include ChatCut payload generators; later demos are React/Remotion components (not an Agent Skill).
- Original code and docs are [MIT licensed](LICENSE); third-party fonts, photos, and Remotion follow their own licenses ([LICENSING.md](docs/LICENSING.md) · [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)).

</details>

---

Created by [Bela Li](https://github.com/belalee-ai/belalee-ai/blob/main/README.en.md)　·　[Open Live Library](https://motion-demo.belaleeai.com/)　·　[Report an Issue or Suggest a Motion](https://github.com/belalee-ai/bela-motion/issues)
