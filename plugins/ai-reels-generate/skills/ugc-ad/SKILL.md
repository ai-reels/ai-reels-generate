---
name: ugc-ad
description: Make a creator-style (UGC) product ad with an AI avatar - a fictional person who looks filmed on a phone, talks to the camera and shows the user's product (shoes, clothes, cosmetics, gadgets, food, home, fitness, apps, local services). Casts one of ten ready avatars or a new one, keeps the same face in every shot, writes the spoken lines, then makes frames (Nano Banana), talking clips (Gemini Omni, Veo) and the finished vertical video. Use when the user wants a UGC ad, an AI creator, avatar, presenter or influencer, or a person talking about a product. For a Short without a presenter use ai-short; for one image or clip use ai-reels-generate.
---

# A UGC ad with an AI avatar

Order of work: brief → avatar → script → price → frames → clips → assembly. The face is fixed in a
portrait, the product comes from the user's photo, and nothing is animated before the user approves
the frames.

Tools: **AI Reels Generate** (`list_models`, `list_avatars`, `generate_image`, `get_image`, `generate_video`,
`get_video`, `add_music`, `get_music`) and, to join and caption, **AI Reels** (`create_project`,
`add_assets`, `list_assets`, `merge_media`, `cut_video`, `add_subtitles`, `get_reel`). Without the
second one the user gets separate clips; say so before the price.

## Honest ads

The avatar is a fictional presenter, not a customer. So:

- Lines show and describe: "Look at this sole", "It comes in four colours". Never a made-up
  experience or result: no "I've worn them for a month", "it cleared my skin", "my doctor says",
  no invented reviews, ratings or numbers. If the user asks for a testimonial, offer to put a real
  customer's words on screen as a quote, with their permission.
- Facts (price, material, delivery, discount, effects) come only from the user.
- Avatars are adults and don't resemble a real public figure. A real person's photo is used only when
  the user says that it is them or that the person agreed.
- At the end, remind the user to label the video as AI-generated where the platform asks for it.

## 1. Brief

Ask in one message only for what is missing:

- the product and a photo of it (a real photo matters most: without it the model invents the product);
- two or three facts worth saying, and the offer or call to action;
- who buys it, the language of the voice, and where it will be published;
- an avatar: "pick for me" is fine.

Put the product photo in a project (`create_project`, `add_assets`), so frames can use it as
`reference_photos`.

## 2. Avatar

Three ways, in this order:

1. **The user's own avatar**: use its `img_…` id again, don't make a new one.
2. **A ready avatar**: `list_avatars` gives the ten below with their portraits. Suggest two that fit
   the buyer and show the portrait links. `avatar: "zoe"` in `generate_image` draws that very person,
   so no portrait is made or paid for.
3. **A new one**: only when the user wants somebody else, or when `list_avatars` isn't there. Make the
   portrait with Nano Banana Pro (`9:16`) and the prompt below.

| Avatar | Good for | Look |
|---|---|---|
| Mia, 27 | cosmetics, skincare | light freckles, shoulder-length wavy auburn hair, minimal makeup, oversized cream knit sweater; bright bathroom with white tiles and a plant |
| Adam, 35 | gadgets, software, apps | short dark brown hair, neat short beard, thin round glasses, charcoal t-shirt under an open denim shirt; home office with a bookshelf |
| Clara, 45 | kitchen, food, home | brown hair in a loose bun with grey strands, laugh lines, blue linen shirt; lived-in kitchen with jars and herbs |
| Victor, 60 | travel, services, comfort | short silver hair, trimmed grey stubble, tanned skin with wrinkles, navy polo and light beige jacket; garden terrace |
| Jay, 26 | sneakers, streetwear, audio | Black man, short fade haircut, clean-shaven, plain grey hoodie, simple silver chain; city street with a brick wall |
| Hana, 30 | running shoes, sport, drinks | East Asian woman, black hair in a high ponytail, sage green running top with a short zip; park path in the morning |
| Sofia, 38 | family, cleaning, everyday items | Latina woman, long dark curly hair, small hoop earrings, mustard cardigan over a white t-shirt; bright living room |
| Ravi, 32 | coffee, restaurants, local shops | South Asian man, wavy black hair, short moustache and stubble, dark green overshirt over a white t-shirt; small café |
| Zoe, 29 | fashion, jewellery, bags | Black woman, natural short curly hair, gold stud earrings, terracotta blazer over a black top; bedroom corner with a clothes rail |
| Tom, 42 | tools, garden, outdoor, boots | short sandy hair, reddish full beard, weathered skin, red and black checked flannel shirt; tidy home workshop |

Portrait prompt for a new avatar:

> Photorealistic vertical smartphone selfie-style portrait of a fictional [age]-year-old [description].
> Looks straight into the camera, relaxed, as if about to speak. [Place], soft daylight. Framed from
> mid-chest up, head in the upper half, both hands and the phone out of frame, not a mirror photo.
> Looks like a real phone front-camera photo: natural skin
> texture, slightly imperfect framing, no studio light, no retouching, no text, no logos.

Show a new portrait and get a yes. Then keep its `img_…` id: give it to the user with the avatar's name, so the
same person can come back in the next ad. The same description makes a similar person, not the same one; only
the portrait as a reference keeps the face.

## 3. Script

15–25 seconds, three or four shots, one short line per shot. Count about 2 words a second: 14 words
fit in 8 seconds with room to breathe.

| Shot | Job | Example for shoes |
|---|---|---|
| Hook, 3–5 s | a claim or a question while something already happens | shoes land on the table: "Stop scrolling if your sneakers hurt by noon." |
| Show, 5–8 s | the product close to the lens, one fact | bends the sole in both hands: "The sole is this soft. And they weigh 240 grams." |
| Use, 4–6 s | the product doing its job, voice optional | feet walking down stairs, no face |
| Offer, 4–6 s | the avatar and the call to action | holds one shoe up: "Four colours, free returns. Link's below." |

The weight, colours and returns above are placeholders: use the user's facts.

### Angles by product

| Product | Hook that works | Shot that sells |
|---|---|---|
| Shoes | try-on from the floor, or "three outfits, one pair" | the sole bending; steps from ankle height |
| Clothes, bags | "how I'd style it" in front of a mirror | fabric between the fingers; what fits inside |
| Cosmetics | texture on the back of the hand | the product spreading; the packaging in real light |
| Gadgets, audio | the annoying problem, then one press | the button, the light or the sound working |
| Food, coffee | the first pour, cut or bite | steam, crunch, close-up |
| Kitchen, cleaning | mess first | the tool halfway through, both halves visible |
| Sport | already moving | the detail that matters: grip, stretch, bounce |
| Homes, rentals | the view or the light as the door opens | walking from the living room into the kitchen; real photos of that very home only |
| Apps, services | "you don't have to do this by hand" | the avatar reacting; a real screenshot added by the user, never an invented screen |
| Local shops | "found this two streets away" | the place, the hands at work, the counter |

Offer two hooks for the same body: only the first shot changes, so a second version costs one frame
and one clip more.

## 4. Price

`list_models` once. Add up: the portrait (if new), one frame per shot, one clip per shot by its length, the
edits (1 credit each) and music if wanted. Use Gemini Omni Flash without asking
which model; Veo only when the user asks for it. Show the total with its
parts and the balance, and get one OK. Redone frames or clips are extra; ask again. Give each paid
call its own `idempotency_key`, and reuse it only to repeat a call that timed out.

## 5. Frames

`generate_image`, Nano Banana Pro, `9:16`, one per shot, with both references in the same call: the
product with `project_id` and `reference_photos`, the person with `avatar` (a ready one) or the
portrait in `reference_image_ids` (the user's own). Up to 3 pictures together, the avatar's portrait
included; it comes last. A shot without the avatar needs only the product.
In the prompt:

- "The same person as in the last reference: same face, hair and clothes. The product exactly as in the
  first reference: same shape, colours, sole and logo placement."
- the action one moment before it happens, at phone distance, with the product large in the frame;
- the same room and light in every shot.

Check before showing: the face, five fingers per hand, a left and a right shoe, the product's shape
and colour against the real photo. Redraw what is wrong: a mistake in the frame stays in the clip.
Keep small print on the product out of close-ups, since it warps when it moves.

## 6. Clips

After the user approves the frames: `generate_video` with `reference_image_id`, `9:16`, style
`realistic`, `seconds` for the length in the script plus about 1. Prompt:

> Handheld phone video, slight natural shake. [The avatar in one line] [one action with the product].
> Speaks to the camera in [language], [tone]: "[line]" Natural gestures and blinking. Sound: clear
> voice close to the phone, quiet room tone, no music.

- Start with the line right away: "begins speaking immediately". One line and one action per clip. Spell out numbers and prices as they are said.
- Repeat the voice description word for word in every speaking clip ("warm, slightly husky, mid-20s"),
  or the voice changes between shots. It can still differ a little; if the user minds, let the
  avatar speak in one longer clip and put the other shots over silence or music.
- `get_video` every 30–60 seconds. Ask the user to listen to each line: you see a thumbnail, not the
  sound.

## 7. Assembly

Wait for `done` in `get_reel` after each step.

1. `merge_media` with the clips' links from `get_video`, in order.
2. `cut_video` in one call: cut the silence before and after each line, never inside it. A clip can
   start with up to two seconds without speech.
3. `polish_video` with `sound: "level"` and `look: "keep"`: voices in generated clips are quiet, this
   brings them to the usual loudness of a Short.
4. `add_subtitles` with the exact spoken words, up to 6 at a time, `top` when the head and the
   product fill the middle, so neither is covered.
5. Music only if the user wants it: `add_music` sits under the voice.

You can't hear the clips, so work out the times of the lines from a transcript if you have a tool
for it, or ask the user when each line starts and ends.

Give the MP4 link (valid 7 days), the credits spent, the avatar's name or `img_…` id, a post caption, and the
second hook as the next thing to test.
