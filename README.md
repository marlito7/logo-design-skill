<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/img/header-dark.png">
  <img src="docs/img/header-light.png" alt="logo-design" width="100%">
</picture>

<p align="center">A skill for Claude that designs logos the way an identity designer does:<br>one idea, built by hand in SVG, tested at 16 px before you see it.</p>

<p align="center"><a href="#install">Install</a> · <a href="#how-it-works">How it works</a> · <a href="#examples">Examples</a> · <a href="#scripts">Scripts</a></p>

<br>

![Twelve logos made with the skill, shown on a specimen sheet](docs/img/specimen.png)

Every mark above was made with this skill from a one-line brief. The SVG files are in [`examples/`](examples).

## Install

Claude Code:

```bash
git clone https://github.com/marlito7/logo-design-skill.git
cp -r logo-design-skill/logo-design ~/.claude/skills/
```

Claude apps: zip the `logo-design` folder and add it as a custom skill in settings.

The scripts need Python 3 and nothing else. To render, they use whatever is on your machine: cairosvg,
rsvg-convert, Inkscape or headless Chrome.

## Use

You don’t have to name the skill. Ask for a logo:

```text
Make me a logo for “Vanessas Blumen”, a flower shop in Berlin. Bold colours. Surprise me.
```

```text
Critique ./old-logo.svg and tell me what to fix.
```

```text
Turn my logo into a favicon, an app icon and a web icon set.
```

## How it works

1. **Brief.** Up to five questions: name, audience, three to five adjectives, competitors, constraints. If you’d rather
   not answer, Claude states its assumptions and starts.
2. **Research.** It looks at the category in a classified library of 1,400+ logos and writes down the clichés.
   Those are off limits. For a florist: roses, watercolour, script fonts, leaf wreaths.
3. **Concepts.** Eight to twelve one-sentence ideas across different kinds of marks. The three strongest are built.
4. **Build.** Plain SVG on a 256 grid. Exact angles, real holes, no live text, no filters.
5. **Test.** Claude renders each mark and looks at it, then runs the audit and the test sheet: 16 px, one colour,
   reversed, blurred, mirrored, next to competitors. At least two rounds of fixes.
6. **Checkpoint.** You get three concepts, a recommendation and one honest risk for each. Nothing else is built
   until you pick one.
7. **Kit.** For the direction you choose: palette, lockups, a small-size cut, favicon, app icon, web icons, a
   presentation board with mockups for your industry, and a one-page usage guide.

There are also modes for critique, redesign, identity systems and icon export.

## Tested at 16 px

![The same marks at 64, 32 and 16 pixels](docs/img/sizes.png)

Shown at true size. Detailed marks like the allium lose their dots at 16 px, so the kit adds a simplified cut for
small sizes, like `12` on the specimen sheet.

## Examples

| Brief | Concepts |
|---|---|
| Vanessas Blumen, a florist in Berlin. Bold colour. | **V-Strauß**: the V is the paper cone of the bouquet. **Admiral**: *Vanessa* is the genus of the Red Admiral butterfly; its wings make the V. **Allium Tower**: an allium shaped like Berlin’s TV tower. |
| Ruderal, a wild-flower shop. One colour. | **Allium Tower**. **Pavement Joint**: a flower in the gap between paving stones. **Crack**: the crack in the concrete is the plant. |
| Names for an AI studio. | **Latent**: an L resolving out of noise. **Weft**: two threads woven into a W. **Morsel**: an m stepping up. **Phyllo**: seeds placed by the golden angle. **pod**: p and d sharing one bowl. |

## Scripts

Everything is in [`logo-design/scripts`](logo-design/scripts).

| Script | Does |
|---|---|
| `render_png.py` | SVG to PNG at exact sizes, HTML screenshots, `favicon.ico` |
| `svg_audit.py` | Flags live text, rasters, filters, near-miss angles, tiny details, off-centre marks |
| `preview_sheet.py` | Test sheet: size ladder, pixel test, one colour, blur, mirror, app icon, shelf test |
| `concept_sheet.py` | One image with all concepts, for the checkpoint |
| `presentation_board.py` | Client presentation with mockups for the industry |
| `export_variants.py` | Black, white, mono, square, favicon, app icon, web icon set |
| `search_library.py` | Searches the reference library by type, technique, geometry, subject, industry, colour, mood |

## Reference library

The skill uses classifications of 1,400+ real-world logos: mark type, technique, geometry, subject, typography,
mood, industry. This repo includes the classifications in `logo-design/assets/library/catalog.json`.

It does not include the logo files. They are trademarks of their owners. If you have your own collection, put the
SVGs in `logo-design/assets/library/svg/` with the file names from the catalog, and the shelf test will use them.
Without them it skips that comparison.

## Limits

- No trademark clearance. Get a professional search before you print anything.
- Fonts must be licensed for logo use. The skill tells you which ones it assumed.
- It draws with code, so it is best at constructed, geometric marks. Hand lettering and illustration are not its
  strength.

## Repo

```text
logo-design/   the skill (copy this folder)
examples/      every mark on the specimen sheet, as SVG
docs/          README images and the HTML they are rendered from
tools/         scripts that rebuild the README images
```

## License

[MIT](LICENSE)
