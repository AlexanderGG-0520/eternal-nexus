# Eternal Nexus

## Game direction
- Target cooperative PvE for one to three players; the current game is single-player until multiplayer is implemented and verified.
- Item roles are recommendations, not restrictions. Useful stats such as lethality can appear on components and intermediate items as well as core items.

## Art direction
- Style line: hand-painted low-poly fantasy, teal shadow and amber rune light, chunky elegant silhouettes, warm cinematic haze.
- Palette: #07131b obsidian teal, #17433f jade, #28b7a3 sea glass, #f1b85b amber, #e8e4d8 parchment, #d75d48 ember.
- Camera: third person, behind and slightly above the hero, orbiting with mouse.
- Light and mood: ancient dungeon lit by amber runes, teal fog, soft dramatic shadows.
- Type: Cinzel for titles, Inter for interface.
- Sound: restrained orchestral pulse, low strings and glassy elemental chimes; crisp blade and rune impacts.

## Asset plan
- Title and lobby key art: Palcade generate_image, 1536x1024; use as title backdrop.
- Hero, foes, dungeon: composed stylized Three.js meshes with custom materials and animation, because generated 3D assets are not part of this first playable slice.
- BGM: Palcade generate_music, instrumental loop for dungeon combat.
- Combat/UI SFX: Web Audio synthesis, distinct per action and outcome.
