# Assets

Code is MIT; media retains separate terms. Jonathan Mann original media is CC BY 4.0 unless an asset has separate terms. Existing third-party game covers and previews retain their original rights; the code license grants no rights to those works.

## p(DOOM), added 2026-10-15

- `public/covers/pdoom.png`: generated with OpenAI image generation, using Jonathan's existing `pdoom-banner-1-flanking.png` and `title-heroes-original.png` for the label, plus the catalog's `jimothy-vs-flock-inc.webp` cartridge for silhouette and layout. Generated original preserved outside Git. Exact 800x1200 RGBA cover. Jonathan's generated artwork: CC BY 4.0.
- `public/game-gifs/pdoom.gif`: Jonathan's game trailer `pdoom-promo-mario-premix-preview-share.mp4`, 46.866-51.866 seconds (within the final 30 seconds), 9 fps, 360x540. Preview includes third-party Doom imagery, whose rights remain with its owners.
- Source game and detailed runtime terms: https://github.com/songadaymann/pdoom/blob/main/ASSETS.md

## The lab, added 2026-10-21

- `public/covers/blue-or-red.webp`: the red and blue button images from Jonathan's Blue Or Red (`blue-or-red/public/buttons/redUP.jpg` and `blueUP.jpg` in the games folder), center-cropped and placed side by side, 1200x750. Jonathan's generated artwork: CC BY 4.0.
- `public/covers/clickstr.webp`: Jonathan's Clickstr thumbnail (`stupid-clicker/thumb.jpg`, source repo https://github.com/songadaymann/clickstr), cropped to 1000x625. Jonathan's generated artwork: CC BY 4.0.
- TTTTTTTT has no cover yet; the lab page draws its title instead.

## Chuck & Hakeem Won't Leave, added 2026-11-12

- `public/covers/leave.webp`: composited from renders of the game's own models; no image-generation step was used for the cover itself. The two heads are the game's giant busts, which were made from 3D models generated with Meshy AI (likenesses of Chuck Schumer and Hakeem Jeffries; the game is satire). The two diggers are the game's player characters, adapted from the Microsoft Rocketbox Avatar Library (MIT License). The cartridge is the catalog's `sledding.webp`, its alpha untouched. The label is assembled from cut-outs of those models, the game's Capitol and its dirt, arranged as box art under the game's own title lettering (Rubik Dirt and Silkscreen, both SIL Open Font License 1.1) and hazard stripes. It is rebuilt by `tools/cover/` in the game project. Exact 800x1200 RGBA.
- `public/game-gifs/leave.gif`: the time-lapse shot recorded from the game for its launch video (`shots/v2/timelapse.mp4` in the game project), 1.5-6.5 seconds, 8 fps, 360x540, 64 colors. The launch video was not cut yet, so there was no trailer to take the loop from.
- The game's source is not public. Its credits: https://mann.cool/leave/credits.txt

## Metal Gear Huang, added 2026-11-18

- `public/covers/huang.webp`: no image-generation step. The label is two frames of the game's own footage, rendered frame by frame from the real game for its vertical ad (`ad/clips/b-hunting.mp4` at 3.2 s, the hawks Marco Rubio and Dario Amodei coming down a desert rack aisle; `ad/clips/a-jensen-clean.mp4` at 3.0 s, Jensen Huang), set as two inked panels under a title block in the game's own UI type (Archivo and IBM Plex Mono, both SIL Open Font License 1.1) and colours. The characters are the game's likeness models of public figures; the game is parody. The cartridge is the catalog's `sledding.webp`, its alpha untouched. Exact 800x1200 RGBA.
- `public/game-gifs/huang.gif`: three shots from the same ad footage (`c-box-clean` 0.4-2.3 s, a box hide; `a-jacket-get` 0-1.6 s, a jacket pickup; `c-rounder-clean` 1.4-3.1 s, pickups making Jensen rounder), top 1080x1620 of the 9:16 frame, 8 fps, 360x540, 96 colors, 5.3 s. No trailer for the game was in GADtrailers yet.
- The game's source is not public. Its credits: https://mann.cool/huang/credits.txt

## Hold The L/ne, added 2026-11-23

- `public/covers/pnp.webp`: no image-generation step. The label is drawn in code (`brand/cart.mjs` in the game project; the game moved from /hold-the-line to /pnp on 2026-11-23): the game's title in a system monospace stack, a frame of the game's own level 1 (Proof Park) from its screenshot set, the game's own Claw'd bot sprite (an original parody caricature drawn in code), its palette, and a DECLINED stamp. The cartridge is the catalog's `sledding.webp`, its alpha untouched. Exact 800x1200 RGBA.
- `public/game-gifs/pnp.gif`: recorded from the game itself (`brand/gif.mjs` in the game project): level 2 (Terracotta Flats), seed 3, the game's own scripted pilot idling until the bots reach the slash, then running in; 540x810 frames stepped at 10 fps, 8 fps, 360x540, 112 colors, about 6 s. No trailer for the game was in GADtrailers yet.
- The game's source is not public.

## Bang Bang Ballroom, added 2026-12-09

- `public/covers/ballroom.webp`: no image-generation step. The catalog's cartridge (the `pnp.webp` silhouette) with a new label laid out in HTML in the game's own Breaking UI (its Anton / Barlow Semi Condensed fonts, navy, red and yellow, the BNN bug) around one frame of the game's own footage: Destruction mode, C4 on all twelve columns plus a rocket volley, 7.0 s after detonation, rendered frame by frame from the real game. The label keeps the cartridge's own rounded corners.
- `public/game-gifs/ballroom.gif`: the same capture (720x1080, the game's ad-capture rig, HUD hidden), 2.5-8.0 s, 8 fps, 360x540, 128 colors. The game's launch ad was still being cut, so the loop is not from a trailer yet.
- Music in the game: "I Want The Ballroom Blown Up" by Jonathan Mann (Song A Day), a remix of Jennifer Welch. The game's source is not public; its credits are in Settings > Credits.

## Four Steps Back, added 2026-12-24

- `public/covers/back.webp`: no image-generation step for the cover itself. The catalog's cartridge (the `pnp.webp` silhouette) with a new label laid out in HTML in the game's own type (Caprasimo, SIL Open Font License) around one frame of the game (`tools/mann-cool/cover.mjs` in the game project): Santa Vance in the air in front of a giant wooden Trump nutcracker. Both figures are the game's own 3D models, made with Meshy AI from pictures made for the game (likenesses of JD Vance and Donald Trump; the game is satire).
- `public/game-gifs/back.gif`: recorded from the game itself (`tools/mann-cool/gif.mjs` in the game project), the run up to and past MARRIAGE EQUALITY with Trump springing up behind it; 360x540, 40 frames, 5.0 s. The game's launch ad was still being cut, so the loop is not from a trailer yet.
- Music in the game: "Everytime We Take 1 Step Back, We Turn Around, Take 3 Steps Forward (Vance Remix)" by Jonathan Mann (Song A Day #6563). The game's source is not public.

## Paid assets

No paid source pack was added for this publication.

## Existing third-party media

Historical catalog media is unchanged by this publication. It is not covered by the repository's MIT code license; individual game and artwork owners retain their rights.
