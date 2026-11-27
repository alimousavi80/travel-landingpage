# AI IMAGE PROMPTS — TRAVEL LANDING PAGE ASSET SET

> **یادداشت:** این فایل متن مرجع (انگلیسی) پرامپت‌های تولید تصویر است. فایل‌های WebP نهایی از قبل آماده شده‌اند و اسکریپت خط تولید تصویر در این بسته نیست.

How to use:
1. Send PART 1 once at the start of the conversation and ask the model to keep this style for the whole session.
2. Send PART 2 one image at a time. Generate one image per message.
3. If a result drifts, use a command from PART 3.
4. Save each output as PNG with the exact filename shown, then run the image pipeline (PART 4).

Works with any free text-to-image chat model. Tested prompt style for ChatGPT, Gemini, and similar assistants.

> Delivered set (2026-11-20): Gemini returned 1376x768 for the two wide images and 928x1152 for the six portraits. They were cropped and exported as WebP at 1200x675 / 800x450, 800x1000, and 1365x768. The authoritative paths are in `prompt-claude-web.md` section 8; the sizes below describe the original brief.

---

# PART 1 — STYLE BIBLE (send first)

You are an art director and photographer creating a cohesive image set for a Persian travel brand's landing page. The art direction is "quiet luxury travel journal": warm, sun-washed, editorial, calm.

VISUAL STYLE — keep identical in every image:
- 35mm film editorial photography, natural light, soft directional sun, long gentle shadows.
- Warm palette: sand, cream, terracotta, saffron, deep pine green, muted turquoise. Avoid cold blue-grey color casts.
- Subtle film grain, realistic textures, natural contrast, true-to-life color, gentle highlight roll-off. Not HDR, not oversaturated, no heavy vignette, no teal-and-orange grade.
- Calm, spacious composition with negative space and strong architectural geometry. Level horizons. Center-safe framing that survives a 4:5 crop.
- Cinematic but believable. No digital art, no 3D render, no illustration, no collage, no double exposure.

PEOPLE:
- No people, or only distant silhouettes seen from behind, in modest clothing. No identifiable faces. No crowds.

HARD RULES:
- No text, letters, numbers, calligraphy, signage, logos, watermarks, signatures, borders, or frames anywhere in the image.
- No brand marks, no airline liveries, no flags, no maps with labels.
- No distorted architecture, no extra domes or minarets, no warped arches. If a real landmark is likely to render incorrectly, suggest it in silhouette or atmosphere instead of detail.
- No visible watermark. If the tool adds one, regenerate with a different tool or setting.

OUTPUT:
- High resolution, sRGB, photorealistic. Aspect ratio exactly as specified per image. Keep the subject centered with safe margins.

Reply with: "Style noted. Send the first shot." and nothing else.

---

# PART 2 — SHOT LIST (send one at a time)

## IMAGE 1 of 8 — hero.png — 16:9 (2000x1125)

A sunlit Persian archway opening onto a bright, hazy horizon. A worn leather suitcase and a plain blank paper ticket rest on a low stone ledge in the foreground. Fine dust floats in a warm beam of light. Terracotta wall, sand-colored stone, deep green foliage at the edge. Shallow depth of field, a quiet sense of departure. No text on the ticket. Keep the left third visually calm for a layout element. 16:9, photorealistic, 35mm film editorial.

## IMAGE 2 of 8 — dest-mashhad.png — 4:5 (800x1000)

Dawn over Mashhad: the distant silhouette of a great domed sanctuary with slender minarets rising above a quiet city, golden light, a few doves in a pale sky, soft haze. Respectful, serene, seen from a distance. No readable inscriptions, no crowds, no close-up detail. 4:5, photorealistic, 35mm film editorial.

## IMAGE 3 of 8 — dest-kish.png — 4:5 (800x1000)

Turquoise shallow water fading into deep blue, white sand, a single leaning palm, a traditional wooden dhow on the horizon, bright midday sun with crisp reflections, minimal composition, generous sky. 4:5, photorealistic, 35mm film editorial.

## IMAGE 4 of 8 — dest-shiraz.png — 4:5 (800x1000)

A traditional Persian garden in morning light: tall cypress trees, orange trees, a long turquoise-tiled pool with still water, rose bushes, warm stone paving, soft shadows. No people, no text. 4:5, photorealistic, 35mm film editorial.

## IMAGE 5 of 8 — dest-isfahan.png — 4:5 (800x1000)

A historic arched stone bridge over calm water at blue hour, warm lamps glowing along the arches, clear reflections, a few distant silhouetted figures, cool sky with a warm horizon. No text. 4:5, photorealistic, 35mm film editorial.

## IMAGE 6 of 8 — dest-istanbul.png — 4:5 (800x1000)

A ferry crossing the Bosphorus at golden hour, a white wake, seagulls, the hazy silhouette of domes and minarets on the distant skyline, warm light on rippling water. No text or markings on the ferry. 4:5, photorealistic, 35mm film editorial.

## IMAGE 7 of 8 — dest-dubai.png — 4:5 (800x1000)

Warm desert dunes in late-afternoon light with a distant modern skyline floating in haze on the horizon, fine sand texture, long shadows, quiet and vast. No text. 4:5, photorealistic, 35mm film editorial.

## IMAGE 8 of 8 — cta-1600.png — 16:9 (1600x900)

Overhead flat lay on warm natural linen: an unbranded passport, a blank boarding pass, sunglasses, a film camera, a small notebook, a sprig of olive, a little scattered sand. Strong afternoon shadows from the side, terracotta and sand palette. Keep the right third calm and uncluttered for text overlay. No text on any object. 16:9, photorealistic, 35mm film editorial.

---

# PART 3 — FOLLOW-UP COMMANDS

Use these exact fixes instead of rewriting the whole prompt:

- Style drift: "Keep the style bible exactly: 35mm film editorial, warm sand and terracotta palette, natural light, subtle grain, no HDR."
- Text appeared: "Remove all text, letters, calligraphy, and signage. Regenerate with no text anywhere in the frame."
- Watermark: "There is a visible watermark. Regenerate without any watermark, or tell me the setting that removes it."
- Architecture looks wrong: "The architecture is distorted. Show the landmark only as a distant silhouette with no decorative detail, and keep the horizon level."
- Wrong crop: "Regenerate at 4:5 with the subject centered and safe margins for a mobile crop."
- Too digital: "Make it more photographic: softer natural light, less contrast, real film grain, muted color, no 3D-render look."
- Too empty or too busy: "Keep the same style but simplify the composition and leave more negative space at the top."
- Iteration: "Same style and same palette, one variation with a lower camera angle. Do not change anything else."

---

# PART 4 — SAVE, VALIDATE, AND PREPARE

1. Save every output as PNG with the exact base name from PART 2 into `assets/img/_source/`:
   `hero.png`, `dest-mashhad.png`, `dest-kish.png`, `dest-shiraz.png`, `dest-isfahan.png`, `dest-istanbul.png`, `dest-dubai.png`, `cta-1600.png`.
2. Check each file: no text, no watermark, no faces, level horizon, correct aspect ratio.
3. Do not upscale. If the model returns a smaller image, regenerate at a larger size instead.
4. Run `tools/prepare_images.py` to crop and export the exact WebP files used by the page:
   `hero-2000.webp`, `hero-1200.webp`, `dest-*.webp` at 800x1000, `cta-1600.webp` at 1600x900.
5. If Python or Pillow is unavailable, keep the PNGs and ask the project builder to run the conversion. Do not rename files by hand; the page expects the exact names in PART 2.

Note: text-to-image models render Persian script unreliably. That is why this set contains no text at all, and why the logo and icons are original SVG files instead of generated bitmaps.
