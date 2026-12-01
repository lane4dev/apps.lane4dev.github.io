# Beyond Words Hero video

Replace the Hero screenshot with the supplied English or Chinese app demo for
the corresponding page language. Display the complete video inside the supplied
Sony Xperia SVG frame, with responsive sizing and accessible playback controls.
Use muted, inline, looping playback and respect reduced-motion preferences.

Validation: site validation, a clean Jekyll build, and desktop/mobile inspection
of both languages, including navigation and legal links.

## Result

Implemented localized video sources and accessible labels in the app data,
SVG-aligned video containment, native playback controls, and reduced-motion
handling. The supplied SVG and videos remain unchanged.

Passed site validation, the non-incremental Jekyll build, JavaScript syntax and
diff checks. Browser checks passed for both languages at 1440×1000 and 390×844:
correct source, decoded playback, frame loading, preserved aspect ratio, no
horizontal overflow, working navigation/legal links, and the mobile menu.
Reduced-motion checks passed for both languages, including manual playback.
Visual screenshots were inspected for all four language/viewport combinations.
