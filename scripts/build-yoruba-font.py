"""Build Yesirat Editorial from the pinned upstream Fraunces Italic TTF.

Run with Python and fontTools[woff]. The only shaping change attaches
gravecmb to odotbelow. The display face pins the approved softness and
alternate-shape values. The upstream OFL and copyright accompany the result.
"""
import argparse
import hashlib
from io import BytesIO

from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

UPSTREAM_SHA256 = "b24448c43702fac4ee856781d461a0dfba8d8e594b6e8e190234b75fed2c0e01"
FAMILY = "Yesirat Editorial"
POSTSCRIPT = "YesiratEditorial-Italic"
MARK_ATTACHMENT = """
languagesystem DFLT dflt;
languagesystem latn dflt;
markClass gravecmb <anchor 226 1137> @graveTone;
feature mark {
  pos base odotbelow <anchor 602 1137> mark @graveTone;
} mark;
"""


def build(source, output):
    with open(source, "rb") as handle:
        original = handle.read()
    if hashlib.sha256(original).hexdigest() != UPSTREAM_SHA256:
        raise ValueError("The input must match the approved upstream Fraunces binary.")

    font = TTFont(BytesIO(original), recalcTimestamp=False)
    layout = font["GPOS"].table

    # Build one isolated lookup so the upstream kerning and its indices survive.
    attachment = TTFont(BytesIO(original), recalcTimestamp=False)
    addOpenTypeFeaturesFromString(attachment, MARK_ATTACHMENT, tables=["GPOS"])
    added = attachment["GPOS"].table
    feature = added.FeatureList.FeatureRecord[0]
    feature.Feature.LookupListIndex = [layout.LookupList.LookupCount]
    layout.LookupList.Lookup.extend(added.LookupList.Lookup)
    layout.LookupList.LookupCount = len(layout.LookupList.Lookup)
    mark_index = len(layout.FeatureList.FeatureRecord)
    layout.FeatureList.FeatureRecord.append(feature)
    layout.FeatureList.FeatureCount = len(layout.FeatureList.FeatureRecord)
    for entry in layout.ScriptList.ScriptRecord:
        if entry.ScriptTag not in {"DFLT", "latn"}:
            continue
        script = entry.Script
        for lang in [script.DefaultLangSys, *(item.LangSys for item in script.LangSysRecord)]:
            if lang is not None:
                lang.FeatureIndex.append(mark_index)
                lang.FeatureCount = len(lang.FeatureIndex)

    names = font["name"]
    for entry in names.names:
        original_name = entry.toUnicode()
        replacements = {
            1: FAMILY, 2: "Italic", 3: POSTSCRIPT + ";1", 4: FAMILY + " Italic",
            6: POSTSCRIPT, 16: FAMILY, 17: "Italic", 25: "YesiratEditorial",
        }
        if entry.nameID in replacements:
            entry.string = replacements[entry.nameID]
        elif original_name.startswith("Fraunces") and entry.nameID >= 256:
            entry.string = original_name.replace("Fraunces", FAMILY, 1)

    # The site uses these values for the display treatment. Keep the optical
    # size and weight axes, all Unicode mappings, and the mark attachment.
    instantiateVariableFont(font, {"SOFT": 0, "WONK": 1}, inplace=True)
    font.flavor = "woff2"
    font.save(output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("upstream_ttf")
    parser.add_argument("output_woff2")
    args = parser.parse_args()
    build(args.upstream_ttf, args.output_woff2)
