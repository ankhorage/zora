# Supplied Screen Recognition

Read this reference when the user supplies an existing UI screenshot or screen design and asks to
reconstruct it, determine its ZORA components, convert it to a manifest screen, or use it as the
starting point for a redesigned screen.

This path analyzes supplied evidence. It does not replace `screen` or `screens` generation.

## Run deterministic recognition first

Before free-form visual interpretation, inspect the released owners and run the local analyzer from
the target repository:

```text
bun .agents/skills/zora-designer/scripts/owner-api.ts inspect
bun .agents/skills/zora-designer/scripts/analyze-screen.ts screen-analysis-input.json
```

The analyzer uses the current canonical core ZORA metadata from released `@ankhorage/zora` and
consumes the generic recognition primitives of released `@ankhorage/image`. Image owns image
normalization, deterministic contour consolidation, the visual graph, OCR evidence and regional OCR
recovery; the skill owns the ZORA component matching and `ScreenSpec` mapping:

```text
supplied image
  -> Image: Sharp normalization
  -> Image: OpenCV contour consolidation and visual graph
  -> Image: optional local Tesseract OCR evidence and regional OCR recovery
  -> skill: owner-metadata component matching
  -> skill: global tree validation
  -> Contracts ScreenSpec
```

No remote model or API is required for this pass.

## Input

Write one temporary JSON input file in the target repository. Image paths are resolved from the
target repository root.

```json
{
  "image": "design/screens/home.png",
  "screen": {
    "id": "home",
    "name": "Home",
    "title": "Home"
  },
  "minConfidence": 0.42
}
```

OCR is supplementary. Enable it only when text evidence helps distinguish visually similar
components. When `ocr` is given, `langPath` is required: it points to a local directory of trained
data (resolved against the target repository), and no trained data is ever fetched remotely.
`language` optionally selects the Tesseract language.
The whole screen is read with automatic page segmentation and regional crops with single-line
segmentation, both from the normalized screen bytes that also define the geometry:

```json
{
  "image": "design/screens/home.png",
  "screen": { "id": "home", "name": "Home" },
  "ocr": {
    "language": "eng",
    "langPath": "design/tessdata"
  }
}
```

Geometry-only analysis remains valid if OCR setup or recognition fails; the output records an OCR
diagnostic instead of replacing the visual graph.

## Local engine boundary

`@ankhorage/image` owns the generic recognition implementation and declares its Sharp, OpenCV and
Tesseract engines. The skill resolves Image through the installed `@ankhorage/devtools` dependency,
so the target repository adds no separate image or engine dependency.

Do not add a copied matcher, OpenCV wrapper, fallback parser, remote vision service, or alternate
component catalogue to the skill.

## Treat the result as evidence

The analyzer returns:

- canonical Contracts `ScreenSpec`;
- visual graph evidence;
- aggregate confidence;
- ranked component candidates by region;
- unresolved diagnostics;
- the exact core component names and owner version provenance, including `@ankhorage/image`, used for the pass.

Use the generated `ScreenSpec` as the structural baseline. Do not discard a high-confidence exact
metadata match merely because another component looks visually similar.

When confidence is low, preserve the analyzer's alternatives and resolve the ambiguity using the
screen's semantic responsibility and the user's stated product intent. If metadata declares an
unresolved element, the analyzer uses that explicit owner-owned gap instead of inventing a ZORA
component or prop.

## Refine only what pixels cannot prove

After recognition, reason about the parts a static image cannot establish reliably:

- purpose and primary task;
- actions and event bindings;
- navigation and back/cancel behavior;
- state transitions and validation;
- data sources and bindings;
- accessibility and focus behavior;
- responsive behavior beyond the observed viewport;
- loading, empty, error, offline, pressed, selected, and other unseen states.

Then run the normal `screen` composition rules and owner-backed manifest validation. A screenshot is
visual evidence, not proof of runtime behavior.
