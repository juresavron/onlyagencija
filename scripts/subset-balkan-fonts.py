"""Regenerate small variable-font subsets without changing glyph metrics.

Requires fonttools with WOFF2 support: pip install fonttools brotli
"""

from pathlib import Path

from fontTools import subset

fonts = Path(__file__).resolve().parents[1] / "public" / "fonts"
codepoints = [0x0106, 0x0107, 0x010C, 0x010D, 0x0110, 0x0111,
              0x0160, 0x0161, 0x017D, 0x017E]

for family in ("Inter", "SpaceGrotesk"):
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    font = subset.load_font(fonts / f"{family}-var-latin-ext.woff2", options)
    job = subset.Subsetter(options=options)
    job.populate(unicodes=codepoints)
    job.subset(font)
    subset.save_font(font, fonts / f"{family}-var-balkan.woff2", options)
