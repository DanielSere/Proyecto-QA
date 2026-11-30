# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: a11y.spec.js >> A11Y-02 - pantalla inicial de datasets/dashboard cumple WCAG 2.2 AA
- Location: tests/a11y.spec.js:41:1

# Error details

```
Error: La pantalla dashboard-datasets presenta 3 violación(es) WCAG. Revisar el JSON adjunto.

expect(received).toEqual(expected) // deep equality

- Expected  -    1
+ Received  + 1184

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
+       Object {
+         "all": Array [],
+         "any": Array [
+           Object {
+             "data": Object {
+               "bgColor": "#e9ecef",
+               "contrastRatio": 3.95,
+               "expectedContrastRatio": "4.5:1",
+               "fgColor": "#6c757d",
+               "fontSize": "10.8pt (14.4px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<p class=\"dataset-id\">ID: d7f12717-3299-4ee8-a331-1e01745c9f93</p>",
+                 "target": Array [
+                   ".dataset-card:nth-child(1) > .dataset-info > p",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<p class=\"dataset-id\">ID: d7f12717-3299-4ee8-a331-1e01745c9f93</p>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".dataset-card:nth-child(1) > .dataset-info > p",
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
+               "fontSize": "10.8pt (14.4px)",
+               "fontWeight": "normal",
+               "messageKey": null,
+             },
+             "id": "color-contrast",
+             "impact": "serious",
+             "message": "Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+             "relatedNodes": Array [
+               Object {
+                 "html": "<p class=\"dataset-id\">ID: 8eebf98c-745d-4f52-9692-f5f3e36d1326</p>",
+                 "target": Array [
+                   ".dataset-card:nth-child(2) > .dataset-info > p",
+                 ],
+               },
+             ],
+           },
+         ],
+         "failureSummary": "Fix any of the following:
+   Element has insufficient color contrast of 3.95 (foreground color: #6c757d, background color: #e9ecef, font size: 10.8pt (14.4px), font weight: normal). Expected contrast ratio of 4.5:1",
+         "html": "<p class=\"dataset-id\">ID: 8eebf98c-745d-4f52-9692-f5f3e36d1326</p>",
+         "impact": "serious",
+         "none": Array [],
+         "target": Array [
+           ".dataset-card:nth-child(2) > .dataset-info > p",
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
- generic [ref=e4]:
  - complementary [ref=e5]:
    - heading "Filtros" [level=2] [ref=e7]
    - generic [ref=e8]:
      - button "Aplicar Filtros" [ref=e9] [cursor=pointer]
      - button "Limpiar Todo" [ref=e10] [cursor=pointer]
      - button "Guardar y Usar" [ref=e11] [cursor=pointer]
    - generic [ref=e13]:
      - generic [ref=e15]:
        - generic [ref=e16]:
          - generic [ref=e17]: Edad
          - generic [ref=e18]: 17 - 98
        - generic [ref=e19]:
          - slider: "17"
          - slider: "98"
      - generic [ref=e23]:
        - generic [ref=e24]:
          - generic [ref=e25]: Duración
          - generic [ref=e26]: 0 - 4918
        - generic [ref=e27]:
          - slider: "0"
          - slider: "4910"
      - generic [ref=e31]:
        - generic [ref=e32]:
          - generic [ref=e33]: Contactos
          - generic [ref=e34]: 1 - 56
        - generic [ref=e35]:
          - slider: "1"
          - slider: "56"
      - generic [ref=e39]:
        - generic [ref=e40]:
          - generic [ref=e41]: Días desde contacto
          - generic [ref=e42]: 0 - 999
        - generic [ref=e43]:
          - slider: "0"
          - slider: "999"
      - generic [ref=e47]:
        - heading "job" [level=4] [ref=e48]
        - generic [ref=e49]:
          - button "⚪ admin." [ref=e50] [cursor=pointer]:
            - generic [ref=e51]: ⚪
            - generic [ref=e52]: admin.
          - button "⚪ blue-collar" [ref=e53] [cursor=pointer]:
            - generic [ref=e54]: ⚪
            - generic [ref=e55]: blue-collar
          - button "⚪ entrepreneur" [ref=e56] [cursor=pointer]:
            - generic [ref=e57]: ⚪
            - generic [ref=e58]: entrepreneur
          - button "⚪ housemaid" [ref=e59] [cursor=pointer]:
            - generic [ref=e60]: ⚪
            - generic [ref=e61]: housemaid
          - button "⚪ management" [ref=e62] [cursor=pointer]:
            - generic [ref=e63]: ⚪
            - generic [ref=e64]: management
          - button "⚪ retired" [ref=e65] [cursor=pointer]:
            - generic [ref=e66]: ⚪
            - generic [ref=e67]: retired
          - button "⚪ self-employed" [ref=e68] [cursor=pointer]:
            - generic [ref=e69]: ⚪
            - generic [ref=e70]: self-employed
          - button "⚪ services" [ref=e71] [cursor=pointer]:
            - generic [ref=e72]: ⚪
            - generic [ref=e73]: services
          - button "⚪ student" [ref=e74] [cursor=pointer]:
            - generic [ref=e75]: ⚪
            - generic [ref=e76]: student
          - button "⚪ technician" [ref=e77] [cursor=pointer]:
            - generic [ref=e78]: ⚪
            - generic [ref=e79]: technician
          - button "⚪ unemployed" [ref=e80] [cursor=pointer]:
            - generic [ref=e81]: ⚪
            - generic [ref=e82]: unemployed
      - generic [ref=e84]:
        - heading "marital" [level=4] [ref=e85]
        - generic [ref=e86]:
          - button "⚪ divorced" [ref=e87] [cursor=pointer]:
            - generic [ref=e88]: ⚪
            - generic [ref=e89]: divorced
          - button "⚪ married" [ref=e90] [cursor=pointer]:
            - generic [ref=e91]: ⚪
            - generic [ref=e92]: married
          - button "⚪ single" [ref=e93] [cursor=pointer]:
            - generic [ref=e94]: ⚪
            - generic [ref=e95]: single
      - generic [ref=e97]:
        - heading "education" [level=4] [ref=e98]
        - generic [ref=e99]:
          - button "⚪ basic.4y" [ref=e100] [cursor=pointer]:
            - generic [ref=e101]: ⚪
            - generic [ref=e102]: basic.4y
          - button "⚪ basic.6y" [ref=e103] [cursor=pointer]:
            - generic [ref=e104]: ⚪
            - generic [ref=e105]: basic.6y
          - button "⚪ basic.9y" [ref=e106] [cursor=pointer]:
            - generic [ref=e107]: ⚪
            - generic [ref=e108]: basic.9y
          - button "⚪ high.school" [ref=e109] [cursor=pointer]:
            - generic [ref=e110]: ⚪
            - generic [ref=e111]: high.school
          - button "⚪ illiterate" [ref=e112] [cursor=pointer]:
            - generic [ref=e113]: ⚪
            - generic [ref=e114]: illiterate
          - button "⚪ professional.course" [ref=e115] [cursor=pointer]:
            - generic [ref=e116]: ⚪
            - generic [ref=e117]: professional.course
          - button "⚪ university.degree" [ref=e118] [cursor=pointer]:
            - generic [ref=e119]: ⚪
            - generic [ref=e120]: university.degree
      - generic [ref=e122]:
        - heading "default" [level=4] [ref=e123]
        - generic [ref=e124]:
          - button "⚪ yes" [ref=e125] [cursor=pointer]:
            - generic [ref=e126]: ⚪
            - generic [ref=e127]: "yes"
          - button "⚪ no" [ref=e128] [cursor=pointer]:
            - generic [ref=e129]: ⚪
            - generic [ref=e130]: "no"
      - generic [ref=e132]:
        - heading "housing" [level=4] [ref=e133]
        - generic [ref=e134]:
          - button "⚪ yes" [ref=e135] [cursor=pointer]:
            - generic [ref=e136]: ⚪
            - generic [ref=e137]: "yes"
          - button "⚪ no" [ref=e138] [cursor=pointer]:
            - generic [ref=e139]: ⚪
            - generic [ref=e140]: "no"
      - generic [ref=e142]:
        - heading "loan" [level=4] [ref=e143]
        - generic [ref=e144]:
          - button "⚪ yes" [ref=e145] [cursor=pointer]:
            - generic [ref=e146]: ⚪
            - generic [ref=e147]: "yes"
          - button "⚪ no" [ref=e148] [cursor=pointer]:
            - generic [ref=e149]: ⚪
            - generic [ref=e150]: "no"
      - generic [ref=e152]:
        - heading "contact" [level=4] [ref=e153]
        - generic [ref=e154]:
          - button "⚪ cellular" [ref=e155] [cursor=pointer]:
            - generic [ref=e156]: ⚪
            - generic [ref=e157]: cellular
          - button "⚪ telephone" [ref=e158] [cursor=pointer]:
            - generic [ref=e159]: ⚪
            - generic [ref=e160]: telephone
      - generic [ref=e162]:
        - heading "month" [level=4] [ref=e163]
        - generic [ref=e164]:
          - button "⚪ jan" [ref=e165] [cursor=pointer]:
            - generic [ref=e166]: ⚪
            - generic [ref=e167]: jan
          - button "⚪ feb" [ref=e168] [cursor=pointer]:
            - generic [ref=e169]: ⚪
            - generic [ref=e170]: feb
          - button "⚪ mar" [ref=e171] [cursor=pointer]:
            - generic [ref=e172]: ⚪
            - generic [ref=e173]: mar
          - button "⚪ apr" [ref=e174] [cursor=pointer]:
            - generic [ref=e175]: ⚪
            - generic [ref=e176]: apr
          - button "⚪ may" [ref=e177] [cursor=pointer]:
            - generic [ref=e178]: ⚪
            - generic [ref=e179]: may
          - button "⚪ jun" [ref=e180] [cursor=pointer]:
            - generic [ref=e181]: ⚪
            - generic [ref=e182]: jun
          - button "⚪ jul" [ref=e183] [cursor=pointer]:
            - generic [ref=e184]: ⚪
            - generic [ref=e185]: jul
          - button "⚪ aug" [ref=e186] [cursor=pointer]:
            - generic [ref=e187]: ⚪
            - generic [ref=e188]: aug
          - button "⚪ sep" [ref=e189] [cursor=pointer]:
            - generic [ref=e190]: ⚪
            - generic [ref=e191]: sep
          - button "⚪ oct" [ref=e192] [cursor=pointer]:
            - generic [ref=e193]: ⚪
            - generic [ref=e194]: oct
          - button "⚪ nov" [ref=e195] [cursor=pointer]:
            - generic [ref=e196]: ⚪
            - generic [ref=e197]: nov
          - button "⚪ dec" [ref=e198] [cursor=pointer]:
            - generic [ref=e199]: ⚪
            - generic [ref=e200]: dec
      - generic [ref=e202]:
        - heading "day of week" [level=4] [ref=e203]
        - generic [ref=e204]:
          - button "⚪ mon" [ref=e205] [cursor=pointer]:
            - generic [ref=e206]: ⚪
            - generic [ref=e207]: mon
          - button "⚪ tue" [ref=e208] [cursor=pointer]:
            - generic [ref=e209]: ⚪
            - generic [ref=e210]: tue
          - button "⚪ wed" [ref=e211] [cursor=pointer]:
            - generic [ref=e212]: ⚪
            - generic [ref=e213]: wed
          - button "⚪ thu" [ref=e214] [cursor=pointer]:
            - generic [ref=e215]: ⚪
            - generic [ref=e216]: thu
          - button "⚪ fri" [ref=e217] [cursor=pointer]:
            - generic [ref=e218]: ⚪
            - generic [ref=e219]: fri
      - generic [ref=e221]:
        - heading "poutcome" [level=4] [ref=e222]
        - generic [ref=e223]:
          - button "⚪ failure" [ref=e224] [cursor=pointer]:
            - generic [ref=e225]: ⚪
            - generic [ref=e226]: failure
          - button "⚪ nonexistent" [ref=e227] [cursor=pointer]:
            - generic [ref=e228]: ⚪
            - generic [ref=e229]: nonexistent
          - button "⚪ success" [ref=e230] [cursor=pointer]:
            - generic [ref=e231]: ⚪
            - generic [ref=e232]: success
  - generic [ref=e233]:
    - navigation [ref=e234]:
      - generic [ref=e235]:
        - button "◀" [ref=e236] [cursor=pointer]
        - generic [ref=e237]:
          - link "📊 Dashboard" [ref=e238] [cursor=pointer]:
            - /url: /
            - generic [ref=e239]: 📊
            - text: Dashboard
          - link "📈 Tabla" [ref=e240] [cursor=pointer]:
            - /url: /tabla
            - generic [ref=e241]: 📈
            - text: Tabla
          - link "🧠 Simulacion" [ref=e242] [cursor=pointer]:
            - /url: /simulacion
            - generic [ref=e243]: 🧠
            - text: Simulacion
          - link "👥 Usuarios" [ref=e244] [cursor=pointer]:
            - /url: /usuarios
            - generic [ref=e245]: 👥
            - text: Usuarios
      - button "Q qa.gerencia@example.test Gerencia ▼" [ref=e248] [cursor=pointer]:
        - generic [ref=e249]: Q
        - generic [ref=e250]:
          - generic [ref=e251]: qa.gerencia@example.test
          - generic [ref=e252]: Gerencia
        - generic [ref=e253]: ▼
    - main [ref=e254]:
      - generic [ref=e255]:
        - generic [ref=e256]:
          - heading "Gestión de Datasets" [level=2] [ref=e257]
          - button "📁 Subir CSV" [ref=e259] [cursor=pointer]
        - generic [ref=e260]:
          - heading "Datasets Disponibles" [level=3] [ref=e261]
          - generic [ref=e262]:
            - generic [ref=e263] [cursor=pointer]:
              - generic [ref=e264]: 📋
              - generic [ref=e265]:
                - heading "bank-additional.csv" [level=4] [ref=e266]
                - paragraph [ref=e267]: "ID: d7f12717-3299-4ee8-a331-1e01745c9f93"
                - generic [ref=e268]:
                  - generic [ref=e269]: 📅 11/28/2026
                  - generic [ref=e270]: 📊 3090 filas
                - generic [ref=e271]: uploaded
            - generic [ref=e273] [cursor=pointer]:
              - generic [ref=e274]: 📋
              - generic [ref=e275]:
                - heading "<img src=x onerror=alert(1)>.csv" [level=4] [ref=e276]
                - paragraph [ref=e277]: "ID: 8eebf98c-745d-4f52-9692-f5f3e36d1326"
                - generic [ref=e278]:
                  - generic [ref=e279]: 📅 11/28/2026
                  - generic [ref=e280]: 📊 3090 filas
                - generic [ref=e281]: uploaded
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
     |     ^ Error: La pantalla dashboard-datasets presenta 3 violación(es) WCAG. Revisar el JSON adjunto.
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