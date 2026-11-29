---
name: cat-cobalt-documentary
description: End-to-end production pipeline for viral Cat Niche historical, evolutionary, and science documentary videos in the Tail Theory Cobalt-Blueprint illustrated style. Covers topic generation, high-retention scripting, neural voiceover with WordBoundary timestamps, zero-repetition 2D comic-ink illustrations, typewriter text animations, flush pixel-targeted circle zoom masks, 3D frosted-spine binder page flips, real-time blueprint scan wipes, scene-matched SFX + ducked BGM (-14 LUFS), 4-worker parallel 1080p rendering, and white-background high-CTR thumbnails.
---

# Cat Cobalt Documentary — End-to-End Production Skill

Use this skill whenever the user wants to create a **Cat Niche** (or animal history/science) documentary video in the **`@Tail_TheoryYT` Cobalt-Blueprint** illustrated editing style.

---

## 1. Channel Concept & Title Strategy
- **Niche:** Deep-dive **Cat History, Evolution, Archaeology & Behavioral Science** (`10–22 min`, `155–165 WPM`, `~1,600–3,500 words`).
- **Avoid:** Generic pet-care Q&As (*"Why does my cat lick me?"*).
- **Proven Title Formulas:**
  - Global Evolutionary Mystery: *"Why Every Alley Cat on Earth Looks Almost Identical"*
  - Origin Story: *"The Single Cat That Started Every [Breed] Alive Today"*
  - Forgotten History: *"What Did Cats Eat Before Cat Food?"*
  - Myth-Busting: *"The Ancient Egyptian Cat Law That Carried the Death Penalty"*

---

## 2. High-Retention Script Rules
1. **0:00–0:25 Hook (Maximally Engaging):**
   - Start **in media res** with a vivid sensory historical detail, archaeological find, or shocking law (zero throat-clearing, never *"Have you ever wondered..."*).
   - Drop an immediate surprising twist + clear roadmap open-loop (*"That is one era. There are 11 more..."*).
2. **Body Structure:**
   - Ground every chapter in real dates, places, studies, and named historians/archaeologists. Never invent fake studies.
   - Crisp, documentary narration (`10–14 words/sentence`, calm authoritative tone).
3. **Clean TTS Format:**
   - Pure spoken text only — zero `[stage cues]`, zero `Chapter 1:` labels, zero markdown bold/italics.
4. **Ending:**
   - Summarize the unifying thread and close with **1 specific community question** (*"Tell me in the comments what street cats are called where you grew up."*).

---

## 3. Voiceover & Word-Level Sync
- Run `scripts/make_vo.py` (`edge-tts` with `en-US-AndrewMultilingualNeural` and `boundary="WordBoundary"`) to generate `voiceover.mp3` + `timestamps.json`.
- If the user has `ai33.pro` credits or ElevenLabs, synthesize the narration there and run Whisper (`transcribe.py`) to produce `timestamps.json`.
- **Mandatory Rule:** Every visual cut, circle zoom, typewriter text reveal, and SFX cue MUST be timed to exact spoken word timestamps from `timestamps.json`.

---

## 4. Illustration Rules (Zero Repetition, 100% Literal)
- **Visual Pacing:** Change the visual every **4–7 seconds** (every 1–2 sentences). Never hold a static image for 15+ seconds.
- **Zero Repetition:** Every scene gets its own unique **16:9 vintage 2D comic-book ink illustration** (clean bold black ink outlines, warm muted editorial colors, zero text overlays, zero watermarks).
- **100% Literal Voice Match:** The illustration must depict the exact person, object, or action spoken in that sentence.
- **Batch Scaling Note:** For 10+ minute videos (60–80+ images), use a paid/unthrottled image API (`FAL_KEY`, `GEMINI_API_KEY`, `OPENAI_API_KEY`, or `BFL_API_KEY`) rather than rate-limited free tiers.

---

## 5. Upgraded Cobalt-Blueprint Animation Grammar
Use `templates/scene_template.html` and enforce these exact visual rules:
1. **75% Literal Full-Bleed Scenes / 25% Cobalt-Blue Evidence & Maps:**
   - Show full-bleed illustrations during narrative storytelling with continuous slow camera drift (push-in / pan).
   - Bring in Cobalt-Blue (`#0d47a1`) layouts ONLY when citing locations, dates, archaeological/DNA evidence, or multi-step lists.
2. **Cobalt-Blue Vector Maps:** Animated SVG coastline + pulsing white pin + **typewriter** city/date label.
3. **Real-Time Blueprint Scan Wipe:** Sweep a cobalt-blue high-contrast blueprint scan box (`clip-path: inset(...)`) with a glowing white leading edge across a full-color illustration.
4. **Flush Pixel-Targeted Circle Zoom Masks:**
   - Visually inspect the generated image first to get the exact `(X%, Y%)` coordinates of the spoken detail (e.g., forehead M-mark, cat in window, shaved eyebrow).
   - Place the scaled `<img>` inside a fixed `340×340` `border-radius: 50%; overflow: hidden` wrapper `div` centered at `(X%, Y%)`, and draw the outer white ring clockwise via SVG `stroke-dashoffset` so the ring and zoomed circle are **100% flush** while dimming the outer frame.
5. **True 3D Frosted-Spine Binder Page Flip:** Use a translucent frosted binder spine + `rotateY(0 -> 180deg)` flip from parchment historical text to a structured cobalt-blue evidence card.
6. **Selective Cobalt-Blue Spotlight:** Keep the focal subject in natural full color inside a crisp white-bordered frame while washing the outer background in cobalt-blue.
7. **Horizontal Conveyor Transitions:** Slide scenes directionally (`translateX`) instead of plain opacity crossfades.
8. **Typewriter Text Animation (Mandatory):** Every on-screen date stamp, map label, evidence callout, and closing question MUST animate character-by-character using `typeText(el, fullString, progress)` paired with subtle typing/tick SFX.

---

## 6. Scene-Matched Audio Mix (`-14 LUFS`)
- **Scene-Matched SFX:** Match SFX to the literal scene action (fire crackle during fire scenes, crowd tension/murmur during street scenes, parchment page flip during book/scroll flips, wind/ocean during ship scenes, subtle tick SFX during typewriter text reveals). Avoid generic repetitive whooshes.
- **Ducked BGM:** Documentary music (`mystery` → `tense` → `uplift`) with `lowpass=f=4200` and low bed level (`~0.14` volume / `-16 to -18 dB` under speech).
- **Master Loudness:** Normalize final stereo mix with FFmpeg `loudnorm=I=-14:TP=-1.5:LRA=11`.

---

## 7. Parallel 1080p Rendering & QC
- Render `1920×1080` at `24 fps` using `scripts/render_parallel.js` (4 parallel Playwright workers → FFmpeg `libx264 -crf 19 -pix_fmt yuv420p` + `aac 192k`).
- **Mandatory Visual QC:** Extract at least 4 key frames (map, circle zoom, 3D binder flip, spotlight/ending) via FFmpeg and inspect them visually before delivering the final MP4.

---

## 8. High-CTR Thumbnail Formula
- **Pure White Top/Side Background** (`#FFFFFF`) for maximum mobile contrast.
- **2D Comic-Ink Illustration** matching the video's art style (expressive cat + dramatic historical contrast).
- **Minimal 2–4 Word Black Sans-Serif Text** mixing thin + extra-bold weight (e.g., `THEY` **`LIED`**, `Default` **`Cat?`**, `cat food, 1600s` → `today`).
- **Thin Curved Hand-Drawn Black Arrow** pointing from the text directly to the focal detail.
