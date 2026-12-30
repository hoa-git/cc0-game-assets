# CC0 game assets for you and your coding agent

![Explosions, spells, monsters, props and items from this repo](docs/preview.gif)

**1,450 free game assets with one searchable catalog**: sounds, textures, pixel effects, icons, UI, button prompts, parallax
backgrounds, PS1 style props and two rigged monsters. All CC0: commercial games are fine, no credit needed.

**[Look and listen in the browser](https://hoa-git.github.io/cc0-game-assets/)** · [catalog.json](skills/cc0-game-assets/catalog.json) · [the skill](skills/cc0-game-assets/SKILL.md)

## Use it with a coding agent

For Claude Code, Codex, Cursor and others:

```bash
npx skills add hoa-git/cc0-game-assets
```

Or as a Claude Code plugin:

```
/plugin marketplace add hoa-git/cc0-game-assets
/plugin install cc0-game-assets@hoakit-assets
```

Then ask for what the game needs: *"add a coin sound with a few variations, an explosion when the enemy dies, and a stone texture for the
walls"*. The agent searches the catalog, copies only those files into your project, and knows the length, frame rate, tile size and clip
names without guessing.

## Use it by hand

```bash
git clone https://github.com/hoa-git/cc0-game-assets
cd cc0-game-assets/skills/cc0-game-assets/scripts
node assets.mjs find coin pickup
node assets.mjs get pickup_coin_01 explosion_large --to ~/my-game/assets
```

No Node? Every file is in [assets](assets), sorted by pack. A single file also works straight from its address:

```js
new Audio("https://cdn.jsdelivr.net/gh/hoa-git/cc0-game-assets@main/assets/retro-sounds/pickup/pickup_coin_01.ogg").play();
```

## What is in it

| Pack | Free here | What | In the full pack |
|---|--:|---|--:|
| [UI Sound Effects Pack](assets/ui-sounds) | 189 | sound | [339](https://hoakit.itch.io/ui-sound-effects-pack) |
| [Retro 8-bit Sound Effects Pack](assets/retro-sounds) | 152 | sound | [242](https://hoakit.itch.io/retro-8-bit-sound-effects-pack) |
| [PSX Horror Sound Effects Pack](assets/psx-horror-sounds) | 112 | sound | [276](https://hoakit.itch.io/psx-horror-sound-effects-pack) |
| [Game UI Icons Pack](assets/ui-icons) | 169 | icon | [272](https://hoakit.itch.io/game-ui-icons-pack) |
| [Pixel RPG Item Icons](assets/rpg-item-icons) | 76 | icon | [285](https://hoakit.itch.io/pixel-rpg-item-icons) |
| [Pixel Input Prompts](assets/input-prompts) | 203 | input-prompt | [1,218](https://hoakit.itch.io/pixel-input-prompts) |
| [Seamless Textures Pack](assets/seamless-textures) | 90 | texture | [148](https://hoakit.itch.io/seamless-textures-pack) |
| [Pixel Art Textures](assets/pixel-textures) | 100 | texture | [195](https://hoakit.itch.io/pixel-art-textures) |
| [PSX Horror Textures Pack](assets/psx-horror-textures) | 65 | texture | [118](https://hoakit.itch.io/psx-horror-textures-pack) |
| [Pixel VFX Pack](assets/pixel-vfx) | 78 | effect | [128](https://hoakit.itch.io/pixel-vfx-pack) |
| [Pixel Spell VFX](assets/pixel-spells) | 60 | effect | [100](https://hoakit.itch.io/pixel-spell-vfx) |
| [Low Poly PSX Props Pack](assets/psx-props) | 103 | model | [176](https://hoakit.itch.io/low-poly-psx-props-pack) |
| [PSX Horror Props Pack](assets/psx-horror-props) | 39 | model | [137](https://hoakit.itch.io/psx-horror-props-pack) |
| [PSX Horror Monsters Pack](assets/psx-horror-monsters) | 2 | model | [8](https://hoakit.itch.io/psx-horror-monsters-pack) |
| [Pixel Parallax Backgrounds](assets/parallax-backgrounds) | 9 | background | [72](https://hoakit.itch.io/pixel-parallax-backgrounds) |
| [Pixel UI Kit](assets/pixel-ui) | 3 | ui-kit | [10](https://hoakit.itch.io/pixel-ui-kit) |

- **Sounds** (453): OGG, trimmed, with length and loop in the catalog
- **Effects**: PNG sprite sheet, JSON with every frame, and a GIF to look at
- **Textures**: they tile. 512 px stylized, 32 px pixel art, and PS1 horror
- **Models**: GLB with the texture inside, 1 unit = 1 m. The monsters have 6 animations each
- **Button prompts**: keyboard, mouse, Xbox, PlayStation and Switch, normal and pressed

The files work in Godot, Unity, Unreal, Phaser, three.js and on plain web pages. For pixel art and PS1 models, set the texture
filter to nearest.

## The full packs

**[HoaKit Complete](https://hoakit.itch.io/hoakit-complete)** is all 16 full packs in one purchase (4,914 assets), plus every pack released later.

This repo is the free part of the [HoaKit packs on itch.io](https://hoakit.itch.io). The full packs have more of each kind, larger sizes and
other formats (WAV, FBX, OBJ, normal maps), also CC0. The last column of the table links to them. You do not need them to use anything here.

## License

[CC0 1.0](LICENSE). Use, change, sell and share it, with or without credit. Something missing or broken?
[Open an issue](https://github.com/hoa-git/cc0-game-assets/issues).
