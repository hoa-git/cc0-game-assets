---
name: cc0-game-assets
description: Find and add free CC0 game assets to a project from a catalog of 1,450 files with facts - sound effects (UI, retro 8-bit, horror), seamless textures, pixel art explosions and spells, icons, UI themes, keyboard and gamepad button prompts, parallax backgrounds, low poly PS1 style models and rigged monsters. Use when a game or app needs a sound, sprite, texture, icon, effect, model or background, when placeholder art should become real art, or when the user asks for free or CC0 assets. Works for Godot, Unity, Unreal, three.js, Phaser and plain web pages. Not for drawing or generating new art.
---

# CC0 game assets

Everything here is CC0: use it in commercial games, no credit needed. Search the catalog, copy only what the game uses.

## Workflow

1. **Look at the game first.** Engine, folder for assets, pixel art or 3D, tile size. Keep one style: do not mix 16 px pixel art with
   512 px textures.
2. **Search** with words for what it is or does (`S` is the folder of this file):

   ```bash
   node S/scripts/assets.mjs find coin pickup --kind sound
   node S/scripts/assets.mjs find explosion --kind effect --limit 20
   node S/scripts/assets.mjs packs
   ```

3. **Copy** by name. Without a local clone the files are downloaded from GitHub:

   ```bash
   node S/scripts/assets.mjs get pickup_coin_01 explosion_large --to assets
   ```

4. **Wire it up** with the facts from `info <name>`: length, loop, frame size, frames per second, layer speeds, clip names. Do not guess them.
5. **Check** that every path in the code exists and the game loads without a missing file. You cannot hear the sounds: say so, name the
   ones you chose and let the user listen at https://hoa-git.github.io/cc0-game-assets/

## What the files are

| Kind | Files | Facts |
|---|---|---|
| `sound` | OGG | `seconds`, `loop` |
| `effect` | PNG sprite sheet, JSON with the frames, GIF to look at | `frame_size`, `frames`, `fps`, `loop` |
| `texture` | PNG that tiles; 512 px stylized, 32 px pixel art, or PS1 size | `width`, `height` |
| `icon` | UI icons: white SVG + PNG. RPG items: 16 px colour PNG | |
| `input-prompt` | PNG for keyboard, mouse, Xbox, PlayStation, Switch; `_pressed` for the pressed state | `width`, `height` |
| `ui-kit` | PNG atlas + JSON; `slice` = 9-slice margins left, top, right, bottom | |
| `background` | `_flat.png` as a preview, then layers from back to front | `layers` with `speed` and `drift` |
| `model` | GLB with its texture inside, JPG to look at | `triangles`, `size_m` or `animations` |

## Gotchas

- **Blurry pixels:** set the texture filter to nearest and turn mipmaps off for everything marked pixel art or ps1.
- **Models:** 1 unit = 1 m, origin on the floor. PS1 style wants a low render size (320 x 240 to 480 x 270) scaled up with hard pixels.
- **Monsters move in place:** your code moves them. `ground_speed` in `animations` is the speed at which the feet do not slide.
- **No sound in a browser** before the first click or key press: start audio in that handler.
- **The same sound many times** (steps, coins): search for its numbered takes (`_01`, `_02`) and play a random one.
- **Nothing fits:** say so. Do not use a wrong asset silently. `packs` also shows how many more each full pack has.
