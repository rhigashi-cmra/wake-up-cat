# Wake Up, Cat

A rhythm game for one or two players. Throw fruit on beat 2 to wake the cat, but only when you see Zzz. Then beat the boss cat, which throws fruit back.

Play it at https://rhigashi-cmra.github.io/wake-up-cat/

## Controls

| | 1 player | 2 players |
|---|---|---|
| Keyboard | Space | A (left) and L (right) |
| Touchscreen | Tap anywhere | Tap your own half |

Press Escape or the Pause button to pause.

## Swap in new art or sounds

Every picture and sound is its own file in `assets/`, and `assets/manifest.js` lists them all.

- **Replace one:** save the new file over the old one with the same name.
- **Use a different file name or type:** change that item's line in `assets/manifest.js`. SVG, PNG and WebP pictures work, and so do WAV and MP3 sounds. New sound names also go in the `sounds` list.
- **Add a fruit:** put the picture in `assets/fruit/` and add a line to `fruits` in `assets/manifest.js`.

Pictures look best with a transparent background. New cat poses should be about the same shape as the old ones (246 by 178). Each music file is one bar long: 4 beats at 100 bpm, or 2.4 seconds.

## Change how the game plays

`js/rules.js` has the number of hits, how exact the timing must be, how often a chicken banana appears, how often the cat stirs, and how often the boss throws.

## Remake the first-draft art and sounds

These need Python 3, and the sounds also need `numpy`.

```bash
python3 tools/make_art.py
```

```bash
python3 tools/make_sounds.py
```

**Careful:** these overwrite files in `assets/` that have the same names. Commit new art before you run them.
