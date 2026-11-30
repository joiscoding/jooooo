#!/usr/bin/env python3
"""Build "Gridfit Serif", the webfont used by the /amazon-2000 retro page.

The July 2000 page was laid out by a browser that rounded every glyph advance
to whole pixels (GDI-era hinting), so 16px Times New Roman text wrapped at
different words than a modern browser with fractional advances. This script
takes Liberation Serif (metric-compatible with Times New Roman, SIL OFL 1.1),
snaps every advance width to its own grid-fitted value at 16 ppem, and sets
the vertical metrics to a 20px line with the baseline 16px down, which is what
the original rendering used.

Requirements: fonttools, brotli, freetype-py, and the Liberation Serif TTFs
(Debian/Ubuntu: `apt install fonts-liberation`).

    python3 scripts/build-gridfit-serif.py

The output is a Modified Version under the OFL. It must keep a name that does
not contain "Liberation", and must ship with OFL-GridfitSerif.txt.
"""
import argparse
from pathlib import Path

import freetype
from fontTools import subset
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.ttLib import TTFont

PPEM = 16
CODEPOINTS = (
    list(range(0x20, 0x7F))
    + list(range(0xA0, 0x100))
    + [0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2122]
)
STYLES = (
    ("Regular", "LiberationSerif-Regular.ttf"),
    ("Bold", "LiberationSerif-Bold.ttf"),
)
DESCRIPTION = (
    "Liberation Serif outlines with advance widths snapped to their own "
    "16 ppem grid-fitted values."
)


def grid_fitted_advances(path, ppem):
    face = freetype.Face(str(path))
    face.set_pixel_sizes(0, ppem)
    advances = {}
    for codepoint in CODEPOINTS:
        glyph_index = face.get_char_index(codepoint)
        if glyph_index == 0:
            continue
        face.load_glyph(glyph_index, freetype.FT_LOAD_TARGET_MONO)
        advances[codepoint] = int(round(face.glyph.advance.x / 64))
    return advances


def snap_advances(font, advances_px):
    unit = font["head"].unitsPerEm // PPEM
    cmap = font.getBestCmap()
    glyf = font["glyf"]
    hmtx = font["hmtx"]
    glyph_set = font.getGlyphSet()
    done = set()
    for codepoint, px in advances_px.items():
        name = cmap[codepoint]
        if name in done:
            continue
        done.add(name)
        old_advance, _ = hmtx[name]
        new_advance = px * unit
        if glyf[name].numberOfContours == 0:
            hmtx[name] = (new_advance, 0)
            continue
        # Drawing through a pen decomposes composites, so component offsets
        # are not shifted a second time.
        pen = TTGlyphPen(glyph_set)
        shift = round((new_advance - old_advance) / 2)
        glyph_set[name].draw(TransformPen(pen, (1, 0, 0, 1, shift, 0)))
        glyph = pen.glyph()
        glyf[name] = glyph
        glyph.recalcBounds(glyf)
        hmtx[name] = (new_advance, glyph.xMin if glyph.numberOfContours else 0)


def subset_font(font):
    options = subset.Options()
    options.layout_features = []
    options.hinting = False
    options.drop_tables += [
        "kern", "FFTM", "GDEF", "GPOS", "GSUB", "hdmx", "VDMX", "gasp", "DSIG",
    ]
    options.name_IDs = [0, 1, 2, 3, 4, 5, 6, 10, 13, 14]
    options.name_languages = [0x409]
    options.notdef_outline = True
    options.glyph_names = False
    subsetter = subset.Subsetter(options)
    subsetter.populate(unicodes=CODEPOINTS)
    subsetter.subset(font)


def set_vertical_metrics(font, ascent, descent, line_gap):
    hhea = font["hhea"]
    os2 = font["OS/2"]
    hhea.ascent, hhea.descent, hhea.lineGap = ascent, -descent, line_gap
    os2.sTypoAscender, os2.sTypoDescender, os2.sTypoLineGap = ascent, -descent, line_gap
    os2.usWinAscent, os2.usWinDescent = ascent, descent
    os2.fsSelection &= ~(1 << 7)


def rename(font, family, style):
    postscript_name = f"{family}-{style}".replace(" ", "")
    full_name = family if style == "Regular" else f"{family} {style}"
    names = font["name"]
    for record in list(names.names):
        if record.nameID == 1:
            record.string = family
        elif record.nameID == 2:
            record.string = style
        elif record.nameID == 3:
            record.string = f"{postscript_name};1.0"
        elif record.nameID == 4:
            record.string = full_name
        elif record.nameID == 6:
            record.string = postscript_name
    names.setName(DESCRIPTION, 10, 3, 1, 0x409)


def build(source, destination, family, style, ascent, descent, line_gap):
    advances_px = grid_fitted_advances(source, PPEM)
    font = TTFont(str(source))
    snap_advances(font, advances_px)
    subset_font(font)
    set_vertical_metrics(font, ascent, descent, line_gap)
    rename(font, family, style)
    font.flavor = "woff2"
    font.save(str(destination))
    return len(advances_px)


def main():
    repo_root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    parser.add_argument("--src", default="/usr/share/fonts/truetype/liberation")
    parser.add_argument("--out", default=str(repo_root / "src/retro-amazon/fonts"))
    parser.add_argument("--family", default="Gridfit Serif")
    parser.add_argument("--ascent", type=int, default=2048)
    parser.add_argument("--descent", type=int, default=512)
    parser.add_argument("--line-gap", type=int, default=0)
    args = parser.parse_args()

    out_dir = Path(args.out)
    out_dir.mkdir(parents=True, exist_ok=True)
    for style, filename in STYLES:
        destination = out_dir / f"{args.family.replace(' ', '')}-{style}.woff2"
        count = build(
            Path(args.src) / filename,
            destination,
            args.family,
            style,
            args.ascent,
            args.descent,
            args.line_gap,
        )
        print(f"{destination} {destination.stat().st_size} bytes, {count} codepoints")


if __name__ == "__main__":
    main()
