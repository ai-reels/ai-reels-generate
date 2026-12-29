---
name: ai-reels-generate
description: Generate AI images (Nano Banana), AI video clips of 3 to 15 seconds with sound (Gemini Omni, Veo) and background music for a finished reel (Lyria) with the AI Reels Generate connector - text-to-image, image edits from reference photos, text-to-video and image-to-video. Use when the user asks for an AI image, an AI video clip, a product shot, a first frame for a video or AI music under a reel. For a whole Short or Reel made of AI shots from an idea, use the ai-short skill; for a product ad with a person talking to the camera, ugc-ad. Not for reels made from the user's own photos or clips cut from a long video (use the ai-reels plugin).
---

# AI Reels Generate

Tools from the `ai-reels-generate` connector: `list_models`, `list_avatars`, `generate_image`, `get_image`,
`generate_video`, `get_video`, `add_music`, `get_music`, `get_balance`. If they're missing, see *Connect* below.

## Always show the price first

Generation spends the user's AI Reels credits (a video costs much more than an image).

1. `list_models` once per conversation: models, credits per result, aspect ratios, video styles
   and the balance.
2. Call `generate_image` or `generate_video` with `dry_run: true`, then tell the user the model,
   the price in credits and their balance. Ask before spending.
3. On their OK, make the real call with an `idempotency_key` (any short unique string, e.g.
   `bike-hero-1`). If the call times out or you're unsure it went through, repeat it with the
   **same** key: it returns the same result and doesn't charge again. Use a new key for each new
   image or video.

Several images or videos: price them all together and ask once.

## Images

- Default model: Nano Banana 2 (fast, good for most images). Nano Banana Pro for the best quality
  and text inside the image.
- Aspect ratio: `9:16` for Reels/TikTok/Shorts (default), `4:5` for feed posts, `1:1`, `16:9`.
- Write the prompt as a scene: subject, setting, light, camera/lens, style, and any text in quotes.
- Reference photos (up to 3) keep a real product, person or style: `project_id` plus
  `reference_photos` (photo numbers from the ai-reels connector's `list_assets`), or
  `reference_image_ids` (`img_…` ids of earlier results). Say in the prompt how to use them
  ("this bottle on a beach at sunset").
- With `project_id` the finished image is also added to that project as its next photo, ready for
  a reel with the ai-reels plugin.
- `get_image` after about 15 seconds; repeat while it says `generating`. When `done` it shows the
  image and a download link (valid 7 days).

## Videos

- Model: always Gemini Omni Flash (the default, the cheapest), without asking which one. Veo 3.1 Fast
  or Veo 3.1 (the most expensive) only when the user asks for Veo.
- Every clip has sound, `9:16` (default) or `16:9`, and a `style` from `list_models`.
- Length: `seconds`, 3 to 15 with Gemini Omni Flash (default 8), always 8 with Veo. The price follows the
  length (`lengths` in `list_models`). A longer clip is still one shot, so give it enough to happen.
- Prompt one continuous shot: subject, action, camera movement, setting, light, sound or a short
  line of dialogue in quotes. No cuts, on-screen text or logos.
- Image-to-video: one first frame, `project_id` + `reference_photo`, or `reference_image_id`. A
  good path is to make the frame with `generate_image`, show it, then animate it.
- `get_video` after about a minute; repeat every 30–60 seconds while it says `generating`. When
  `done`: MP4 link (valid 7 days) and a thumbnail.

## Music for a reel

- `add_music` puts an instrumental AI track under a finished reel: `reel_id` (`rel_…`, from the
  ai-reels connector's `list_reels`) and a `mood` from `list_models`. Price it with `dry_run: true`
  and ask first, like the rest.
- It makes a new version; the original stays. Calling it on a version that already has music from
  this tool replaces the track.
- `get_music` after about 30 seconds; repeat until `done`, then share the MP4 link.
- The user's own music file: `merge_media` in the ai-reels connector, with a direct link.

## Failures and refusals

- `failed`: the credits are already back. Reword the prompt (models refuse real public figures,
  logos of other brands, violence and similar) and offer to try again with a new key.
- "Not enough credits": give the price, the balance and the top-up link from the error
  (https://aireels.co/credits). Don't retry until the user has added credits.
- A photo or id "not found": check `list_assets` in the ai-reels connector or the id you used.
- A prompt that keeps failing or gives a poor result the user wants to report: `submit_feedback`
  with the prompt, the `img_`/`vid_` id and what went wrong in their words. Show them the report
  and send it only after they agree; nothing else from the conversation goes in it.

## Connect

- **Claude Code:** this plugin adds the connector; run `/mcp`, pick `ai-reels-generate`,
  *Authenticate*. Without the plugin:
  `claude mcp add --transport http ai-reels-generate https://aireels.co/mcp/gen`.
- **claude.ai / Claude Desktop:** *Settings → Connectors → Add custom connector*, name
  *AI Reels Generate*, URL `https://aireels.co/mcp/gen`, then *Connect*.

Sign in with the same AI Reels account as the ai-reels connector; both share credits and projects.
Guide: https://aireels.co/connect/generate
