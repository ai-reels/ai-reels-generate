---
name: ai-short
description: Make a whole vertical Short, Reel or TikTok out of AI-generated shots, from an idea to a finished MP4 - hook, shot list, matching first frames (Nano Banana), animated clips with sound (Gemini Omni, Veo), then cutting, captions and music. Use when the user wants a Short, Reel, TikTok or video ad generated from an idea, a product or a photo, or several AI clips that belong together. For an ad with a presenter or avatar talking about a product use ugc-ad. Not for one image or one clip (use ai-reels-generate), nor for slideshow reels of the user's own photos or clips cut from a long video (use the ai-reels plugin).
---

# A Short from an idea

Order of work: plan → price → frames → clips → assembly. Images cost a fraction of a video, so
everything that can be fixed is fixed in the frames, before anything is animated.

Tools come from two connectors on the same account and credits:

- **AI Reels Generate** (required): `list_models`, `generate_image`, `get_image`, `generate_video`,
  `get_video`, `add_music`, `get_music`.
- **AI Reels** (for assembly): `merge_media`, `cut_video`, `add_subtitles`, `get_reel`. If these are
  missing, say so before the price: the user will get separate clips, not one video, unless they
  switch that connector on. One clip (up to 15 seconds) can be a complete Short without it.

## 1. Plan

Ask only for what is missing, in one message: what it is about, who it is for, what the viewer
should do at the end, and whether they have a photo of the product or person. Facts on screen
(prices, dates, names, claims) come from the user, never invented.

Then show a short plan and let the user change it:

- **Hook**: what is seen and read in the first 2 seconds. Start in the middle of the action or on
  the result; no logo, greeting or slow establishing shot.
- **Shots**: 1–4, each one a single action. Different shot sizes (wide, medium, close-up) make the
  cuts work.
- **Look**: one line for light, colours and lens, repeated word for word in every prompt.
- **Subject**: one line describing the person or product, also repeated word for word.
- **Captions**: up to about 6 words each, and the last one is the call to action.
- **Sound**: ambient, one spoken line, or music.

Usually 2–5 seconds of a clip end up in the cut. With Gemini Omni Flash, order each shot about 2
seconds longer than it will be used (`seconds`, 3 to 15): shorter clips cost less, and there is room to
trim. Veo clips are always 8 seconds; one can give two moments, so plan fewer clips than cuts.

### Shapes that work

| Shape | Shots |
|---|---|
| Product | the product in an unexpected or dramatic moment → being used → hero close-up with the offer |
| Before / after | a glimpse of the result → the "before" → the change → the full result |
| Mini-story | the problem mid-action → the turn → the payoff, same character throughout |
| Talking head | one person, one spoken line that is the hook → a cutaway that shows it |
| POV | the viewer's own eyes and hands, "POV: …" as the first caption → the surprise |

A before / after of generated pictures is an illustration. Don't present it as a real customer's
result, and don't write a generated person's words as a real testimonial.

## 2. Price

Call `list_models` once. Add up: one image per shot, one clip per shot, and for the assembly the
edits (1 credit each: join, cut, one sound, captions) and music if wanted. Use Gemini Omni
Flash without asking which model; Veo 3.1 Fast or Veo 3.1 only when the user asks for Veo, with the
difference in credits. Use one model for
all shots of a video, so they look alike.

Show the total with its parts and the balance, and get one OK for all of it. Redone frames or clips
are extra: say what each one costs and ask again. If the balance doesn't cover the total, offer a
version with fewer shots.

Give every paid call its own `idempotency_key` (`shot1-frame`, `shot1-clip`, …, with a prefix for
this video) and reuse the same key if a call times out. A redo needs a new key.

## 3. Frames

1. `generate_image` for the shot that shows the subject best, `9:16`. If the user has a photo of the
   product or person, pass it as a reference and say what must stay the same.
2. When it is `done`, make the other frames with that image in `reference_image_ids`, and say in the
   prompt: "the same person/product as in the reference, same light and colours", then the new shot.
3. Show all frames together and ask which to change. Look at them yourself first: hands, faces,
   product shape, the same clothes in every shot.

The frame is the first moment of the clip, so show the action about to happen, not finished. Leave
room for captions, and no added text in the picture: it warps when it moves.

People in frames should be clearly adults; the video model may refuse children and real public
figures.

## 4. Clips

Only after the user approves the frames. `generate_video` with `reference_image_id`, `9:16`, the same
`style` for every shot, and a prompt in this order:

> shot size and camera movement; subject and one action; setting; light; sound

- One continuous shot with one action and one camera movement. No cuts, on-screen text or logos.
- Start the action at once ("already pouring"), so there is no dead first second.
- Describe the movement; the frame already shows how things look.
- Speech: one short line in quotes, about 15 words at most, and who says it. If music comes later,
  ask for "no music, only natural sound".

Start all clips, then check each with `get_video` every 30–60 seconds. Show the thumbnails and links
as they finish. A failed clip gives its credits back: simplify its prompt and offer to try again.

## 5. Assembly

Each step makes a new `rel_…` that the next one takes. Wait for `done` in `get_reel` between steps.

1. **Join**: `merge_media` with the clips' MP4 links from `get_video`, in order. Skip it for one clip.
2. **Cut**: ask the user which moments are best, or propose times (you see thumbnails, not the
   moving picture, so say that they are a proposal). `cut_video` on the joined video, with all parts
   in one call. In it, each clip starts where the one before it ends (three 5-second clips: 0–5, 5–10, 10–15 s); keep a part inside one clip.
   Never cut inside a spoken line, and slow down only parts whose sound will be replaced.
3. **One sound**: every clip comes with its own background sound, often much louder or quieter than
   the next one, and sometimes with music nobody asked for. Unless someone speaks in the clips, put
   one sound under the whole cut: `merge_media` with only the cut video, `audio` set to the link of
   the calmest clip and `audio_mode: "replace"`. Clips with speech keep their own sound; tell the
   user to listen for jumps at the cuts.
4. **Captions**: `add_subtitles` with times counted in the *cut* video. The first caption starts at
   0. Use `middle` or `top`: apps cover the bottom of the screen with their own buttons and text.
5. **Music**: `add_music` last, with a mood that fits, then `get_music`.

Finish with the MP4 link (valid 7 days; the video stays in the user's AI Reels library), the credits
spent, and a post caption with 3–5 hashtags. Offer one concrete improvement, usually a different hook.
Remind the user that the platforms ask for a label on realistic AI-generated video.
