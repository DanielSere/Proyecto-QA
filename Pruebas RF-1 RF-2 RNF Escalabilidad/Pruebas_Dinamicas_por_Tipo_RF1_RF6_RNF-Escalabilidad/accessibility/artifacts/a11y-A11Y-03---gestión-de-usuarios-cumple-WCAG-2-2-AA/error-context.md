# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: a11y.spec.js >> A11Y-03 - gestión de usuarios cumple WCAG 2.2 AA
- Location: tests/a11y.spec.js:47:1

# Error details

```
Error: La pantalla user-management presenta 4 violación(es) WCAG. Revisar el JSON adjunto.

expect(received).toEqual(expected) // deep equality

- Expected  -    1
+ Received  + 1343

- Array []
+ Array [
+   Object {
+     "description": "Ensure the contrast between foreground and background colors meets WCAG 2 AA minimum contrast ratio thresholds",
+     "help": "Elements must meet minimum color contrast ratio thresholds",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/color-contrast?application=playwright",
+     "id": "color-contrast",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#e9ecef",
+               "contrastRatio": 3.95,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#6c757d",
+               "fontSize": "8.4pt (11.2px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<span class=\"slider-values\">17 - 98</span>",
+                 "target": Array [
+                   ".filter-section:nth-child(1) > .range-slider.compact > .slider-header > .slider-values",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"slider-values\">17 - 98</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".filter-section:nth-child(1) > .range-slider.compact > .slider-header > .slider-values",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#e9ecef",
+               "contrastRatio": 3.95,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#6c757d",
+               "fontSize": "8.4pt (11.2px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<span class=\"slider-values\">0 - 4918</span>",
+                 "target": Array [
+                   ".filter-section:nth-child(2) > .range-slider.compact > .slider-header > .slider-values",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"slider-values\">0 - 4918</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".filter-section:nth-child(2) > .range-slider.compact > .slider-header > .slider-values",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#e9ecef",
+               "contrastRatio": 3.95,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#6c757d",
+               "fontSize": "8.4pt (11.2px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<span class=\"slider-values\">1 - 56</span>",
+                 "target": Array [
+                   ".filter-section:nth-child(3) > .range-slider.compact > .slider-header > .slider-values",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"slider-values\">1 - 56</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".filter-section:nth-child(3) > .range-slider.compact > .slider-header > .slider-values",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#e9ecef",
+               "contrastRatio": 3.95,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#6c757d",
+               "fontSize": "8.4pt (11.2px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<span class=\"slider-values\">0 - 999</span>",
+                 "target": Array [
+                   ".filter-section:nth-child(4) > .range-slider.compact > .slider-header > .slider-values",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 8.4pt (11.2px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<span class=\"slider-values\">0 - 999</span>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".filter-section:nth-child(4) > .range-slider.compact > .slider-header > .slider-values",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.color",
+       "wcag2aa",
+       "wcag143",
+       "TTv5",
+       "TT13.c",
+       "EN-301-549",
+       "EN-9.1.4.3",
+       "ACT",
+       "RGAAv4",
+       "RGAA-3.2.1",
+     ],
+   },
+   Object {
+     "description": "Ensure every form element has a label",
+     "help": "Form elements must have labels",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/label?application=playwright",
+     "id": "label",
+     "impact": "critical",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"range\" min=\"17\" max=\"98\" step=\"1\" class=\"slider-thumb slider-thumb-min\" value=\"17\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"17\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"range\" min=\"17\" max=\"98\" step=\"1\" class=\"slider-thumb slider-thumb-max\" value=\"98\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"98\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"range\" min=\"0\" max=\"4918\" step=\"10\" class=\"slider-thumb slider-thumb-min\" value=\"0\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "input[max=\"4918\"][step=\"10\"][value=\"0\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"range\" min=\"0\" max=\"4918\" step=\"10\" class=\"slider-thumb slider-thumb-max\" value=\"4918\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"4918\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"range\" min=\"1\" max=\"56\" step=\"1\" class=\"slider-thumb slider-thumb-min\" value=\"1\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"1\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"range\" min=\"1\" max=\"56\" step=\"1\" class=\"slider-thumb slider-thumb-max\" value=\"56\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"56\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"range\" min=\"0\" max=\"999\" step=\"1\" class=\"slider-thumb slider-thumb-min\" value=\"0\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           ".slider-thumb-min[max=\"999\"][value=\"0\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"range\" min=\"0\" max=\"999\" step=\"1\" class=\"slider-thumb slider-thumb-max\" value=\"999\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"999\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"email\" required=\"\" class=\"form-input\" value=\"\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "input[type=\"email\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-placeholder",
+             "impact": "critical",
+             "message": "Element has no placeholder attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element has no placeholder attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<input type=\"password\" required=\"\" class=\"form-input\" value=\"\">",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "input[type=\"password\"]",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.forms",
+       "wcag2a",
+       "wcag412",
+       "section508",
+       "section508.22.n",
+       "TTv5",
+       "TT5.c",
+       "EN-301-549",
+       "EN-9.4.1.2",
+       "ACT",
+       "RGAAv4",
+       "RGAA-11.1.1",
+     ],
+   },
+   Object {
+     "description": "Ensure select element has an accessible name",
+     "help": "Select element must have an accessible name",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/select-name?application=playwright",
+     "id": "select-name",
+     "impact": "critical",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": null,
+             "id": "implicit-label",
+             "impact": "critical",
+             "message": "Element does not have an implicit (wrapped) <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "explicit-label",
+             "impact": "critical",
+             "message": "Element does not have an explicit <label>",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-label",
+             "impact": "critical",
+             "message": "aria-label attribute does not exist or is empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "aria-labelledby",
+             "impact": "critical",
+             "message": "aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "messageKey": "noAttr",
+             },
+             "id": "non-empty-title",
+             "impact": "critical",
+             "message": "Element has no title attribute",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": null,
+             "id": "presentational-role",
+             "impact": "critical",
+             "message": "Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+             "relatedNodes": Array [],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element does not have an implicit (wrapped) <label>
+   Element does not have an explicit <label>
+   aria-label attribute does not exist or is empty
+   aria-labelledby attribute does not exist, references elements that do not exist or references elements that are empty
+   Element has no title attribute
+   Element's default semantics were not overridden with role=\"none\" or role=\"presentation\"",
+         "html": "<select class=\"form-select\"><option value=\"ejecutivo\">Ejecutivo</option><option value=\"gerencia\">Gerencia</option></select>",
+         "impact": "critical",
+         "none": Array [],
+         "target": Array [
+           "select",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.forms",
+       "wcag2a",
+       "wcag412",
+       "section508",
+       "section508.22.n",
+       "TTv5",
+       "TT5.c",
+       "EN-301-549",
+       "EN-9.4.1.2",
+       "ACT",
+       "RGAAv4",
+       "RGAA-11.1.1",
+     ],
+   },
+   Object {
+     "description": "Ensure touch targets have sufficient size and space",
+     "help": "All touch targets must be 24px large, or leave sufficient space",
+     "helpUrl": "https://dequeuniversity.com/rules/axe/4.14/target-size?application=playwright",
+     "id": "target-size",
+     "impact": "serious",
+     "nodes": Array [
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "height": 20,
+               "minSize": 24,
+               "width": 190,
+             },
+             "id": "target-size",
+             "impact": "serious",
+             "message": "Target has insufficient size (190px by 20px, should be at least 24px by 24px)",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "closestOffset": 0,
+               "minOffset": 24,
+             },
+             "id": "target-offset",
+             "impact": "serious",
+             "message": "Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<input type=\"range\" min=\"17\" max=\"98\" step=\"1\" class=\"slider-thumb slider-thumb-max\" value=\"98\">",
+                 "target": Array [
+                   "input[value=\"98\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Target has insufficient size (190px by 20px, should be at least 24px by 24px)
+   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+         "html": "<input type=\"range\" min=\"17\" max=\"98\" step=\"1\" class=\"slider-thumb slider-thumb-min\" value=\"17\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"17\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "height": 20,
+               "minSize": 24,
+               "width": 190,
+             },
+             "id": "target-size",
+             "impact": "serious",
+             "message": "Target has insufficient size (190px by 20px, should be at least 24px by 24px)",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "closestOffset": 0,
+               "minOffset": 24,
+             },
+             "id": "target-offset",
+             "impact": "serious",
+             "message": "Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<input type=\"range\" min=\"17\" max=\"98\" step=\"1\" class=\"slider-thumb slider-thumb-min\" value=\"17\">",
+                 "target": Array [
+                   "input[value=\"17\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Target has insufficient size (190px by 20px, should be at least 24px by 24px)
+   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+         "html": "<input type=\"range\" min=\"17\" max=\"98\" step=\"1\" class=\"slider-thumb slider-thumb-max\" value=\"98\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"98\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "height": 20,
+               "minSize": 24,
+               "width": 190,
+             },
+             "id": "target-size",
+             "impact": "serious",
+             "message": "Target has insufficient size (190px by 20px, should be at least 24px by 24px)",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "closestOffset": 0,
+               "minOffset": 24,
+             },
+             "id": "target-offset",
+             "impact": "serious",
+             "message": "Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<input type=\"range\" min=\"0\" max=\"4918\" step=\"10\" class=\"slider-thumb slider-thumb-max\" value=\"4918\">",
+                 "target": Array [
+                   "input[value=\"4918\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Target has insufficient size (190px by 20px, should be at least 24px by 24px)
+   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+         "html": "<input type=\"range\" min=\"0\" max=\"4918\" step=\"10\" class=\"slider-thumb slider-thumb-min\" value=\"0\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "input[max=\"4918\"][step=\"10\"][value=\"0\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "height": 20,
+               "minSize": 24,
+               "width": 190,
+             },
+             "id": "target-size",
+             "impact": "serious",
+             "message": "Target has insufficient size (190px by 20px, should be at least 24px by 24px)",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "closestOffset": 0,
+               "minOffset": 24,
+             },
+             "id": "target-offset",
+             "impact": "serious",
+             "message": "Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<input type=\"range\" min=\"0\" max=\"4918\" step=\"10\" class=\"slider-thumb slider-thumb-min\" value=\"0\">",
+                 "target": Array [
+                   "input[max=\"4918\"][step=\"10\"][value=\"0\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Target has insufficient size (190px by 20px, should be at least 24px by 24px)
+   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+         "html": "<input type=\"range\" min=\"0\" max=\"4918\" step=\"10\" class=\"slider-thumb slider-thumb-max\" value=\"4918\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"4918\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "height": 20,
+               "minSize": 24,
+               "width": 190,
+             },
+             "id": "target-size",
+             "impact": "serious",
+             "message": "Target has insufficient size (190px by 20px, should be at least 24px by 24px)",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "closestOffset": 0,
+               "minOffset": 24,
+             },
+             "id": "target-offset",
+             "impact": "serious",
+             "message": "Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<input type=\"range\" min=\"1\" max=\"56\" step=\"1\" class=\"slider-thumb slider-thumb-max\" value=\"56\">",
+                 "target": Array [
+                   "input[value=\"56\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Target has insufficient size (190px by 20px, should be at least 24px by 24px)
+   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+         "html": "<input type=\"range\" min=\"1\" max=\"56\" step=\"1\" class=\"slider-thumb slider-thumb-min\" value=\"1\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"1\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "height": 20,
+               "minSize": 24,
+               "width": 190,
+             },
+             "id": "target-size",
+             "impact": "serious",
+             "message": "Target has insufficient size (190px by 20px, should be at least 24px by 24px)",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "closestOffset": 0,
+               "minOffset": 24,
+             },
+             "id": "target-offset",
+             "impact": "serious",
+             "message": "Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<input type=\"range\" min=\"1\" max=\"56\" step=\"1\" class=\"slider-thumb slider-thumb-min\" value=\"1\">",
+                 "target": Array [
+                   "input[value=\"1\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Target has insufficient size (190px by 20px, should be at least 24px by 24px)
+   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+         "html": "<input type=\"range\" min=\"1\" max=\"56\" step=\"1\" class=\"slider-thumb slider-thumb-max\" value=\"56\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"56\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "height": 20,
+               "minSize": 24,
+               "width": 190,
+             },
+             "id": "target-size",
+             "impact": "serious",
+             "message": "Target has insufficient size (190px by 20px, should be at least 24px by 24px)",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "closestOffset": 0,
+               "minOffset": 24,
+             },
+             "id": "target-offset",
+             "impact": "serious",
+             "message": "Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<input type=\"range\" min=\"0\" max=\"999\" step=\"1\" class=\"slider-thumb slider-thumb-max\" value=\"999\">",
+                 "target": Array [
+                   "input[value=\"999\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Target has insufficient size (190px by 20px, should be at least 24px by 24px)
+   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+         "html": "<input type=\"range\" min=\"0\" max=\"999\" step=\"1\" class=\"slider-thumb slider-thumb-min\" value=\"0\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".slider-thumb-min[max=\"999\"][value=\"0\"]",
+         ],
+       },
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "height": 20,
+               "minSize": 24,
+               "width": 190,
+             },
+             "id": "target-size",
+             "impact": "serious",
+             "message": "Target has insufficient size (190px by 20px, should be at least 24px by 24px)",
+             "relatedNodes": Array [],
+           },
+           Object {
+             "data": Object {
+               "closestOffset": 0,
+               "minOffset": 24,
+             },
+             "id": "target-offset",
+             "impact": "serious",
+             "message": "Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<input type=\"range\" min=\"0\" max=\"999\" step=\"1\" class=\"slider-thumb slider-thumb-min\" value=\"0\">",
+                 "target": Array [
+                   ".slider-thumb-min[max=\"999\"][value=\"0\"]",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Target has insufficient size (190px by 20px, should be at least 24px by 24px)
+   Target has insufficient space to its closest neighbors. Safe clickable space has a diameter of 0px instead of at least 24px.",
+         "html": "<input type=\"range\" min=\"0\" max=\"999\" step=\"1\" class=\"slider-thumb slider-thumb-max\" value=\"999\">",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           "input[value=\"999\"]",
+         ],
+       },
+     ],
+     "tags": Array [
+       "cat.sensory-and-visual-cues",
+       "wcag22aa",
+       "wcag258",
+       "EN-301-549v4",
+       "EN-9.2.5.8",
+     ],
+   },
+ ]
```

# Page snapshot

```yaml
- generic [ref=f1e4]:
  - complementary [ref=f1e5]:
    - heading "Filtros" [level=2] [ref=f1e7]
    - generic [ref=f1e8]:
      - button "Aplicar Filtros" [ref=f1e9] [cursor=pointer]
      - button "Limpiar Todo" [ref=f1e10] [cursor=pointer]
      - button "Guardar y Usar" [ref=f1e11] [cursor=pointer]
    - generic [ref=f1e13]:
      - generic [ref=f1e15]:
        - generic [ref=f1e16]:
          - generic [ref=f1e17]: Edad
          - generic [ref=f1e18]: 17 - 98
        - generic [ref=f1e19]:
          - slider: "17"
          - slider: "98"
      - generic [ref=f1e23]:
        - generic [ref=f1e24]:
          - generic [ref=f1e25]: Duración
          - generic [ref=f1e26]: 0 - 4918
        - generic [ref=f1e27]:
          - slider: "0"
          - slider: "4910"
      - generic [ref=f1e31]:
        - generic [ref=f1e32]:
          - generic [ref=f1e33]: Contactos
          - generic [ref=f1e34]: 1 - 56
        - generic [ref=f1e35]:
          - slider: "1"
          - slider: "56"
      - generic [ref=f1e39]:
        - generic [ref=f1e40]:
          - generic [ref=f1e41]: Días desde contacto
          - generic [ref=f1e42]: 0 - 999
        - generic [ref=f1e43]:
          - slider: "0"
          - slider: "999"
      - generic [ref=f1e47]:
        - heading "job" [level=4] [ref=f1e48]
        - generic [ref=f1e49]:
          - button "⚪ admin." [ref=f1e50] [cursor=pointer]:
            - generic [ref=f1e51]: ⚪
            - generic [ref=f1e52]: admin.
          - button "⚪ blue-collar" [ref=f1e53] [cursor=pointer]:
            - generic [ref=f1e54]: ⚪
            - generic [ref=f1e55]: blue-collar
          - button "⚪ entrepreneur" [ref=f1e56] [cursor=pointer]:
            - generic [ref=f1e57]: ⚪
            - generic [ref=f1e58]: entrepreneur
          - button "⚪ housemaid" [ref=f1e59] [cursor=pointer]:
            - generic [ref=f1e60]: ⚪
            - generic [ref=f1e61]: housemaid
          - button "⚪ management" [ref=f1e62] [cursor=pointer]:
            - generic [ref=f1e63]: ⚪
            - generic [ref=f1e64]: management
          - button "⚪ retired" [ref=f1e65] [cursor=pointer]:
            - generic [ref=f1e66]: ⚪
            - generic [ref=f1e67]: retired
          - button "⚪ self-employed" [ref=f1e68] [cursor=pointer]:
            - generic [ref=f1e69]: ⚪
            - generic [ref=f1e70]: self-employed
          - button "⚪ services" [ref=f1e71] [cursor=pointer]:
            - generic [ref=f1e72]: ⚪
            - generic [ref=f1e73]: services
          - button "⚪ student" [ref=f1e74] [cursor=pointer]:
            - generic [ref=f1e75]: ⚪
            - generic [ref=f1e76]: student
          - button "⚪ technician" [ref=f1e77] [cursor=pointer]:
            - generic [ref=f1e78]: ⚪
            - generic [ref=f1e79]: technician
          - button "⚪ unemployed" [ref=f1e80] [cursor=pointer]:
            - generic [ref=f1e81]: ⚪
            - generic [ref=f1e82]: unemployed
      - generic [ref=f1e84]:
        - heading "marital" [level=4] [ref=f1e85]
        - generic [ref=f1e86]:
          - button "⚪ divorced" [ref=f1e87] [cursor=pointer]:
            - generic [ref=f1e88]: ⚪
            - generic [ref=f1e89]: divorced
          - button "⚪ married" [ref=f1e90] [cursor=pointer]:
            - generic [ref=f1e91]: ⚪
            - generic [ref=f1e92]: married
          - button "⚪ single" [ref=f1e93] [cursor=pointer]:
            - generic [ref=f1e94]: ⚪
            - generic [ref=f1e95]: single
      - generic [ref=f1e97]:
        - heading "education" [level=4] [ref=f1e98]
        - generic [ref=f1e99]:
          - button "⚪ basic.4y" [ref=f1e100] [cursor=pointer]:
            - generic [ref=f1e101]: ⚪
            - generic [ref=f1e102]: basic.4y
          - button "⚪ basic.6y" [ref=f1e103] [cursor=pointer]:
            - generic [ref=f1e104]: ⚪
            - generic [ref=f1e105]: basic.6y
          - button "⚪ basic.9y" [ref=f1e106] [cursor=pointer]:
            - generic [ref=f1e107]: ⚪
            - generic [ref=f1e108]: basic.9y
          - button "⚪ high.school" [ref=f1e109] [cursor=pointer]:
            - generic [ref=f1e110]: ⚪
            - generic [ref=f1e111]: high.school
          - button "⚪ illiterate" [ref=f1e112] [cursor=pointer]:
            - generic [ref=f1e113]: ⚪
            - generic [ref=f1e114]: illiterate
          - button "⚪ professional.course" [ref=f1e115] [cursor=pointer]:
            - generic [ref=f1e116]: ⚪
            - generic [ref=f1e117]: professional.course
          - button "⚪ university.degree" [ref=f1e118] [cursor=pointer]:
            - generic [ref=f1e119]: ⚪
            - generic [ref=f1e120]: university.degree
      - generic [ref=f1e122]:
        - heading "default" [level=4] [ref=f1e123]
        - generic [ref=f1e124]:
          - button "⚪ yes" [ref=f1e125] [cursor=pointer]:
            - generic [ref=f1e126]: ⚪
            - generic [ref=f1e127]: "yes"
          - button "⚪ no" [ref=f1e128] [cursor=pointer]:
            - generic [ref=f1e129]: ⚪
            - generic [ref=f1e130]: "no"
      - generic [ref=f1e132]:
        - heading "housing" [level=4] [ref=f1e133]
        - generic [ref=f1e134]:
          - button "⚪ yes" [ref=f1e135] [cursor=pointer]:
            - generic [ref=f1e136]: ⚪
            - generic [ref=f1e137]: "yes"
          - button "⚪ no" [ref=f1e138] [cursor=pointer]:
            - generic [ref=f1e139]: ⚪
            - generic [ref=f1e140]: "no"
      - generic [ref=f1e142]:
        - heading "loan" [level=4] [ref=f1e143]
        - generic [ref=f1e144]:
          - button "⚪ yes" [ref=f1e145] [cursor=pointer]:
            - generic [ref=f1e146]: ⚪
            - generic [ref=f1e147]: "yes"
          - button "⚪ no" [ref=f1e148] [cursor=pointer]:
            - generic [ref=f1e149]: ⚪
            - generic [ref=f1e150]: "no"
      - generic [ref=f1e152]:
        - heading "contact" [level=4] [ref=f1e153]
        - generic [ref=f1e154]:
          - button "⚪ cellular" [ref=f1e155] [cursor=pointer]:
            - generic [ref=f1e156]: ⚪
            - generic [ref=f1e157]: cellular
          - button "⚪ telephone" [ref=f1e158] [cursor=pointer]:
            - generic [ref=f1e159]: ⚪
            - generic [ref=f1e160]: telephone
      - generic [ref=f1e162]:
        - heading "month" [level=4] [ref=f1e163]
        - generic [ref=f1e164]:
          - button "⚪ jan" [ref=f1e165] [cursor=pointer]:
            - generic [ref=f1e166]: ⚪
            - generic [ref=f1e167]: jan
          - button "⚪ feb" [ref=f1e168] [cursor=pointer]:
            - generic [ref=f1e169]: ⚪
            - generic [ref=f1e170]: feb
          - button "⚪ mar" [ref=f1e171] [cursor=pointer]:
            - generic [ref=f1e172]: ⚪
            - generic [ref=f1e173]: mar
          - button "⚪ apr" [ref=f1e174] [cursor=pointer]:
            - generic [ref=f1e175]: ⚪
            - generic [ref=f1e176]: apr
          - button "⚪ may" [ref=f1e177] [cursor=pointer]:
            - generic [ref=f1e178]: ⚪
            - generic [ref=f1e179]: may
          - button "⚪ jun" [ref=f1e180] [cursor=pointer]:
            - generic [ref=f1e181]: ⚪
            - generic [ref=f1e182]: jun
          - button "⚪ jul" [ref=f1e183] [cursor=pointer]:
            - generic [ref=f1e184]: ⚪
            - generic [ref=f1e185]: jul
          - button "⚪ aug" [ref=f1e186] [cursor=pointer]:
            - generic [ref=f1e187]: ⚪
            - generic [ref=f1e188]: aug
          - button "⚪ sep" [ref=f1e189] [cursor=pointer]:
            - generic [ref=f1e190]: ⚪
            - generic [ref=f1e191]: sep
          - button "⚪ oct" [ref=f1e192] [cursor=pointer]:
            - generic [ref=f1e193]: ⚪
            - generic [ref=f1e194]: oct
          - button "⚪ nov" [ref=f1e195] [cursor=pointer]:
            - generic [ref=f1e196]: ⚪
            - generic [ref=f1e197]: nov
          - button "⚪ dec" [ref=f1e198] [cursor=pointer]:
            - generic [ref=f1e199]: ⚪
            - generic [ref=f1e200]: dec
      - generic [ref=f1e202]:
        - heading "day of week" [level=4] [ref=f1e203]
        - generic [ref=f1e204]:
          - button "⚪ mon" [ref=f1e205] [cursor=pointer]:
            - generic [ref=f1e206]: ⚪
            - generic [ref=f1e207]: mon
          - button "⚪ tue" [ref=f1e208] [cursor=pointer]:
            - generic [ref=f1e209]: ⚪
            - generic [ref=f1e210]: tue
          - button "⚪ wed" [ref=f1e211] [cursor=pointer]:
            - generic [ref=f1e212]: ⚪
            - generic [ref=f1e213]: wed
          - button "⚪ thu" [ref=f1e214] [cursor=pointer]:
            - generic [ref=f1e215]: ⚪
            - generic [ref=f1e216]: thu
          - button "⚪ fri" [ref=f1e217] [cursor=pointer]:
            - generic [ref=f1e218]: ⚪
            - generic [ref=f1e219]: fri
      - generic [ref=f1e221]:
        - heading "poutcome" [level=4] [ref=f1e222]
        - generic [ref=f1e223]:
          - button "⚪ failure" [ref=f1e224] [cursor=pointer]:
            - generic [ref=f1e225]: ⚪
            - generic [ref=f1e226]: failure
          - button "⚪ nonexistent" [ref=f1e227] [cursor=pointer]:
            - generic [ref=f1e228]: ⚪
            - generic [ref=f1e229]: nonexistent
          - button "⚪ success" [ref=f1e230] [cursor=pointer]:
            - generic [ref=f1e231]: ⚪
            - generic [ref=f1e232]: success
  - generic [ref=f1e233]:
    - navigation [ref=f1e234]:
      - generic [ref=f1e235]:
        - button "◀" [ref=f1e236] [cursor=pointer]
        - generic [ref=f1e237]:
          - link "📊 Dashboard" [ref=f1e238] [cursor=pointer]:
            - /url: /
            - generic [ref=f1e239]: 📊
            - text: Dashboard
          - link "📈 Tabla" [ref=f1e240] [cursor=pointer]:
            - /url: /tabla
            - generic [ref=f1e241]: 📈
            - text: Tabla
          - link "🧠 Simulacion" [ref=f1e242] [cursor=pointer]:
            - /url: /simulacion
            - generic [ref=f1e243]: 🧠
            - text: Simulacion
          - link "👥 Usuarios" [ref=f1e244] [cursor=pointer]:
            - /url: /usuarios
            - generic [ref=f1e245]: 👥
            - text: Usuarios
      - button "Q qa.gerencia@example.test Gerencia ▼" [ref=f1e248] [cursor=pointer]:
        - generic [ref=f1e249]: Q
        - generic [ref=f1e250]:
          - generic [ref=f1e251]: qa.gerencia@example.test
          - generic [ref=f1e252]: Gerencia
        - generic [ref=f1e253]: ▼
    - main [ref=f1e254]:
      - generic [ref=f1e255]:
        - heading "Gestión de Usuarios" [level=1] [ref=f1e256]
        - generic [ref=f1e257]:
          - generic [ref=f1e258]:
            - heading "Crear Nuevo Usuario" [level=2] [ref=f1e259]
            - generic [ref=f1e260]:
              - generic [ref=f1e261]:
                - generic [ref=f1e262]: →Email
                - textbox [ref=f1e263]
              - generic [ref=f1e264]:
                - generic [ref=f1e265]: →Contraseña
                - textbox [ref=f1e266]
              - generic [ref=f1e267]:
                - generic [ref=f1e268]: →Rol
                - combobox [ref=f1e269] [cursor=pointer]:
                  - option "Ejecutivo" [selected]
                  - option "Gerencia"
              - button "Crear Usuario" [ref=f1e270] [cursor=pointer]
          - generic [ref=f1e271]:
            - heading "Usuarios Existentes" [level=2] [ref=f1e272]
            - table [ref=f1e274]:
              - rowgroup [ref=f1e275]:
                - row [ref=f1e276]:
                  - columnheader "Email" [ref=f1e277]
                  - columnheader "Rol" [ref=f1e278]
                  - columnheader "Acciones" [ref=f1e279]
              - rowgroup [ref=f1e280]:
                - row [ref=f1e281]:
                  - cell "gerencia@banco.com" [ref=f1e282]
                  - cell "gerencia" [ref=f1e283]
                  - cell [ref=f1e285]:
                    - generic [ref=f1e286]:
                      - button "🔄" [ref=f1e287] [cursor=pointer]
                      - button "🚫" [ref=f1e288] [cursor=pointer]
                      - button "🗑️" [ref=f1e289] [cursor=pointer]
                - row [ref=f1e290]:
                  - cell "ejecutivo@banco.com" [ref=f1e291]
                  - cell "ejecutivo" [ref=f1e292]
                  - cell [ref=f1e294]:
                    - generic [ref=f1e295]:
                      - button "🔄" [ref=f1e296] [cursor=pointer]
                      - button "🚫" [ref=f1e297] [cursor=pointer]
                      - button "🗑️" [ref=f1e298] [cursor=pointer]
                - row [ref=f1e299]:
                  - cell "qa.gerencia@example.test" [ref=f1e300]
                  - cell "gerencia" [ref=f1e301]
                  - cell [ref=f1e303]:
                    - generic [ref=f1e304]:
                      - button "🔄" [ref=f1e305] [cursor=pointer]
                      - button "🚫" [ref=f1e306] [cursor=pointer]
                      - button "🗑️" [ref=f1e307] [cursor=pointer]
                - row [ref=f1e308]:
                  - cell "qa.ejecutivo@example.test" [ref=f1e309]
                  - cell "ejecutivo" [ref=f1e310]
                  - cell [ref=f1e312]:
                    - generic [ref=f1e313]:
                      - button "🔄" [ref=f1e314] [cursor=pointer]
                      - button "🚫" [ref=f1e315] [cursor=pointer]
                      - button "🗑️" [ref=f1e316] [cursor=pointer]
                - row [ref=f1e317]:
                  - cell "qa-system-d19a257d52@example.test" [ref=f1e318]
                  - cell "ejecutivo" [ref=f1e319]
                  - cell [ref=f1e321]:
                    - generic [ref=f1e322]:
                      - button "🔄" [ref=f1e323] [cursor=pointer]
                      - button "🚫" [ref=f1e324] [cursor=pointer]
                      - button "🗑️" [ref=f1e325] [cursor=pointer]
                - row [ref=f1e326]:
                  - cell "qa-system-bd37eaa5bb@example.test" [ref=f1e327]
                  - cell "ejecutivo" [ref=f1e328]
                  - cell [ref=f1e330]:
                    - generic [ref=f1e331]:
                      - button "🔄" [ref=f1e332] [cursor=pointer]
                      - button "🚫" [ref=f1e333] [cursor=pointer]
                      - button "🗑️" [ref=f1e334] [cursor=pointer]
                - row [ref=f1e335]:
                  - cell "qa-system-3caecf83ed@example.test" [ref=f1e336]
                  - cell "ejecutivo" [ref=f1e337]
                  - cell [ref=f1e339]:
                    - generic [ref=f1e340]:
                      - button "🔄" [ref=f1e341] [cursor=pointer]
                      - button "🚫" [ref=f1e342] [cursor=pointer]
                      - button "🗑️" [ref=f1e343] [cursor=pointer]
                - row [ref=f1e344]:
                  - cell "qa-system-084f86e8d2@example.test" [ref=f1e345]
                  - cell "ejecutivo" [ref=f1e346]
                  - cell [ref=f1e348]:
                    - generic [ref=f1e349]:
                      - button "🔄" [ref=f1e350] [cursor=pointer]
                      - button "🚫" [ref=f1e351] [cursor=pointer]
                      - button "🗑️" [ref=f1e352] [cursor=pointer]
                - row [ref=f1e353]:
                  - cell "qa-system-d5790db56b@example.test" [ref=f1e354]
                  - cell "ejecutivo" [ref=f1e355]
                  - cell [ref=f1e357]:
                    - generic [ref=f1e358]:
                      - button "🔄" [ref=f1e359] [cursor=pointer]
                      - button "🚫" [ref=f1e360] [cursor=pointer]
                      - button "🗑️" [ref=f1e361] [cursor=pointer]
                - row [ref=f1e362]:
                  - cell "qa-system-e143ae788f@example.test" [ref=f1e363]
                  - cell "ejecutivo" [ref=f1e364]
                  - cell [ref=f1e366]:
                    - generic [ref=f1e367]:
                      - button "🔄" [ref=f1e368] [cursor=pointer]
                      - button "🚫" [ref=f1e369] [cursor=pointer]
                      - button "🗑️" [ref=f1e370] [cursor=pointer]
```

# Test source

```ts
  1  | const { test, expect } = require('@playwright/test');
  2  | const AxeBuilder = require('@axe-core/playwright').default;
  3  | 
  4  | const MANAGER_EMAIL = process.env.QA_MANAGER_EMAIL;
  5  | const MANAGER_PASSWORD = process.env.QA_MANAGER_PASSWORD;
  6  | 
  7  | async function loginAsManager(page) {
  8  |   if (!MANAGER_EMAIL || !MANAGER_PASSWORD) {
  9  |     throw new Error('Configure QA_MANAGER_EMAIL y QA_MANAGER_PASSWORD con credenciales sintéticas.');
  10 |   }
  11 | 
  12 |   await page.goto('/login');
  13 |   await page.getByLabel('Correo electrónico').fill(MANAGER_EMAIL);
  14 |   await page.getByLabel('Contraseña').fill(MANAGER_PASSWORD);
  15 |   await page.getByRole('button', { name: 'Iniciar Sesión' }).click();
  16 |   await page.waitForURL('**/', { timeout: 15000 });
  17 | }
  18 | 
  19 | async function auditWcag22(page, screenName) {
  20 |   const results = await new AxeBuilder({ page })
  21 |     .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
  22 |     .analyze();
  23 | 
  24 |   await test.info().attach(`${screenName}-axe-results.json`, {
  25 |     body: Buffer.from(JSON.stringify(results, null, 2)),
  26 |     contentType: 'application/json',
  27 |   });
  28 | 
  29 |   expect(
  30 |     results.violations,
  31 |     `La pantalla ${screenName} presenta ${results.violations.length} violación(es) WCAG. Revisar el JSON adjunto.`
> 32 |   ).toEqual([]);
     |     ^ Error: La pantalla user-management presenta 4 violación(es) WCAG. Revisar el JSON adjunto.
  33 | }
  34 | 
  35 | test('A11Y-01 - pantalla de inicio de sesión cumple WCAG 2.2 AA', async ({ page }) => {
  36 |   await page.goto('/login');
  37 |   await expect(page.getByRole('button', { name: 'Iniciar Sesión' })).toBeVisible();
  38 |   await auditWcag22(page, 'login');
  39 | });
  40 | 
  41 | test('A11Y-02 - pantalla inicial de datasets/dashboard cumple WCAG 2.2 AA', async ({ page }) => {
  42 |   await loginAsManager(page);
  43 |   await expect(page.getByRole('heading', { name: 'Gestión de Datasets' })).toBeVisible();
  44 |   await auditWcag22(page, 'dashboard-datasets');
  45 | });
  46 | 
  47 | test('A11Y-03 - gestión de usuarios cumple WCAG 2.2 AA', async ({ page }) => {
  48 |   await loginAsManager(page);
  49 |   await page.goto('/usuarios');
  50 |   await expect(page.getByRole('heading', { name: 'Gestión de Usuarios' })).toBeVisible();
  51 |   await auditWcag22(page, 'user-management');
  52 | });
  53 | 
```