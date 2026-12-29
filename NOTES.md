# Grinwood Park

2D cartoon horror browser game, by Witherbloom Studios: survive rounds of monsters in an abandoned amusement park as Wick, a candle whose flame is his health. Plain JavaScript on a 2D canvas, no build step. Live on GitHub Pages from `main`, so a push is a release.

## Rules

- Must work with touch, keyboard and mouse, and controller, including Edge on Xbox.
- Must keep working as a single downloaded file, so everything stays inside `index.html`.
- Art and sound are made in code.
- Up to 3 players online. Check that new features work for guests, not only the host.

## Where things are

The whole game is `index.html`, one `<script>` per part. Each starts with a label, so jump with `grep -n 'js/weapons.js \*/' index.html`. Everything hangs off the global `G`. The `js/...` names are labels, not files.

| To change | Section |
|---|---|
| Any number: guns, monsters, bosses, prices, rounds, perks, heroes | `js/config.js` (`G.Config`). Start here |
| Parks | `js/maps/*.js`; how to add one is in the comment above `G.Maps.grinwood` |
| Park picking screen | `js/world.js` (`G.World.parks`) |
| Monster behavior | `js/enemyAI.js`, `js/enemies.js` |
| Bosses and park hazards | `js/boss.js`, `js/parkevents.js` |
| Rounds and unlocks | `js/rounds.js` |
| Guns; wonder weapons | `js/weapons.js`; `js/wonder.js` |
| Drawing characters and scenery | `js/art/*.js` |
| Online play | `js/net.js` |
| Menus and in-game display | `js/menus.js`, `js/ui.js` |
| Controls | `js/input.js`, `js/gamepad.js`, `js/xbox.js` |
| Permanent upgrades | `js/prizes.js` |
| Game loop and drawing order | `js/game.js` |

Parks (key, boss, how it unlocks):

- `grinwood`: Mr. Giggles, open from the start
- `soggy`: Mr. Giggles, open from the start
- `zoo`: King Mange, round 10 in grinwood or soggy
- `aquarium`: Captain Chum, round 10 in zoo
- `frost`: The Abominable Stan, round 8 in any park
- `multiverse`: round 5 in any park

## Easy to break

- **Saves** are in localStorage under `grinwood.*` (settings, bests, reached, prizes and more). Never rename a key. Tolerate missing fields.
- **Online:** the host runs monsters, rounds, gates and the Lucky Dip; each player runs their own character, bullets and tickets. If messages between players change, raise `PROTO` in `js/net.js` so old and new versions refuse to mix.
- **New monster, gun or park** needs its config entry and its art. A park also needs an entry in `G.World.parks`.
- **Xbox runs short of graphics memory.** Painted pictures are cached, and `G.safe` keeps them in ordinary memory. Do not add big canvases without a reason.
- Line 13 is a 14,000-character icon. Do not print it.

## Finding your way

- Lines here are very long. Find things with `grep -n PATTERN FILE | cut -c1-200`, then read only the few lines you need. Never print a whole source file.
- Edit in place with small replacements. Do not rewrite or reformat a file to change part of it.
- Test once, at the end, on only what changed.
