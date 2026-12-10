# macOS native A/B

Version 27.0 (Build 26A425), scale 1 (lengths in pixels, tolerances a point's worth); system accent sRGB dark/light (0, 122, 255). Native − web; severity is |delta| over the tolerance below. Colour (body ΔE2000) is read over the flat backdrop only.

Noise floor: native capture vs backdrop where no control lies, after converting from the display profile to sRGB: max 2, p99 1 levels; web max 0.

Tolerances: width 1, height 1, radius 1, ink.height 0.5, ink.width 2, ink.left 1, ink.baseline 0.5, ink.stroke 0.15, ink.colour 3, body.deltaE 2, edge.top.outline 6, edge.top.rim 4, edge.bottom.outline 6, edge.bottom.rim 4, shadow.depth 2, shadow.reach 2, opacity 0.05, scrim 3, sharp 0.1, bend.top.pull 3, bend.bottom.pull 3, bend.top.reach 1.5, bend.bottom.reach 1.5.

## Ranked (worst theme and backdrop per slot and metric)

| # | slot | metric | native | web | native − web | severity | where |
|---|---|---|---|---|---|---|---|
| 1 | picker.segmented.disabled | width | 180 | 139 | 41 | 41 | light/flat |
| 2 | picker.segmented | width | 180 | 140 | 40 | 40 | light/flat |
| 3 | press.segmented | width | 180 | 140 | 40 | 40 | light/flat |
| 4 | disclosure.open | ink.height | 28 | 9 | 19 | 38 | dark/picture |
| 5 | press.segmented | height | 24 | 50 | -26 | 26 | light/picture/press.segmented |
| 6 | slider.disabled | width | 187 | 209 | -22 | 22 | dark/picture |
| 7 | button.glass.disabled.regular | ink.left | 15 | 35 | -20 | 20 | dark/picture |
| 8 | glass.regular.rect | edge.bottom.rim | 81.2 | 3.5 | 77.7 | 19.43 | dark/picture |
| 9 | press.toggle.switch | height | 25 | 44 | -19 | 19 | dark/flat/press.toggle.switch |
| 10 | button.bordered.regular | ink.width | 39 | 6 | 33 | 16.5 | dark/picture |
| 11 | button.bordered.extraLarge | ink.width | 39 | 6 | 33 | 16.5 | dark/picture |
| 12 | button.glass.destructive.extraLarge | ink.colour | (1, 1, 1) | (221, 35, 38) | 45.06 | 15.02 | light/picture |
| 13 | button.glass.destructive.regular | ink.colour | (0, 0, 0) | (221, 33, 36) | 44.99 | 15 | light/flat |
| 14 | button.glass.destructive.large | ink.colour | (0, 0, 0) | (221, 33, 36) | 44.99 | 15 | light/flat |
| 15 | picker.menu.disabled | width | 91 | 77 | 14 | 14 | dark/picture |
| 16 | glass.regular.rect | height | 113 | 100 | 13 | 13 | dark/picture |
| 17 | press.toggle.switch | radius | 11.52 | 24.36 | -12.84 | 12.84 | dark/flat/press.toggle.switch |
| 18 | picker.menu.disabled | edge.top.outline | -74.6 | 2.1 | -76.7 | 12.78 | dark/picture |
| 19 | glass.container.fusion | edge.bottom.outline | -82.9 | -16.4 | -66.5 | 11.08 | light/flat |
| 20 | slider | width | 209 | 220 | -11 | 11 | dark/picture |
| 21 | glass.regular.rect | ink.baseline | 2.5 | 8 | -5.5 | 11 | dark/picture |
| 22 | glass.container.fusion | edge.top.outline | -81.9 | -16.4 | -65.5 | 10.92 | light/flat |
| 23 | glass.regular.rect | edge.bottom.outline | 84 | 21.1 | 62.9 | 10.48 | dark/picture |
| 24 | glass.regular.rect | radius | 25.16 | 14.95 | 10.21 | 10.21 | dark/picture |
| 25 | press.toggle.switch | width | 54 | 64 | -10 | 10 | dark/flat/press.toggle.switch |
| 26 | glass.regular.circle | edge.top.rim | -26.8 | -65.7 | 38.9 | 9.72 | light/picture |
| 27 | picker.segmented.disabled | opacity | 0.585 | 1.061 | -0.476 | 9.52 | dark/picture |
| 28 | slider.disabled | opacity | 0.211 | 0.664 | -0.453 | 9.06 | dark/picture |
| 29 | toggle.switch.off | height | 33 | 24 | 9 | 9 | light/picture |
| 30 | toggle.switch.disabled | height | 33 | 24 | 9 | 9 | light/picture |
| 31 | press.slider [drag.slider] | height | 31 | 40 | -9 | 9 | light/flat/drag.slider |
| 32 | sidebar | body.deltaE | (198, 198, 198) | (137, 137, 137) | 17.95 | 8.97 | light/flat |
| 33 | glass.regular.circle | edge.bottom.rim | -17.5 | -52.5 | 35 | 8.75 | light/picture |
| 34 | glass.container.fusion | edge.top.rim | -31.8 | 2.9 | -34.7 | 8.68 | light/picture |
| 35 | toggle.switch.on | radius | 19.01 | 10.35 | 8.66 | 8.66 | light/picture |
| 36 | button.glass.disabled.regular | ink.width | 34 | 17 | 17 | 8.5 | dark/picture |
| 37 | picker.segmented.disabled | radius | 5.29 | 13.78 | -8.49 | 8.49 | light/picture |
| 38 | press.segmented | radius | 5.29 | 13.78 | -8.49 | 8.49 | light/picture |
| 39 | picker.segmented | radius | 5.29 | 13.74 | -8.45 | 8.45 | light/picture |
| 40 | glass.container.fusion | edge.bottom.rim | -35.5 | -1.9 | -33.6 | 8.4 | light/flat |
| 41 | toggle.switch.disabled | radius | 18.73 | 10.35 | 8.38 | 8.38 | dark/picture |
| 42 | button.bordered.extraLarge | ink.height | 9 | 5 | 4 | 8 | dark/picture |
| 43 | button.bordered.extraLarge | ink.baseline | 5 | 1 | 4 | 8 | dark/picture |
| 44 | toggle.switch.on | height | 32 | 24 | 8 | 8 | light/picture |
| 45 | toggle.checkbox.disabled | height | 6 | 14 | -8 | 8 | dark/picture |
| 46 | press.slider | height | 18 | 26 | -8 | 8 | light/flat |
| 47 | slider | height | 19 | 26 | -7 | 7 | light/flat |
| 48 | menu | radius | 17.95 | 11.01 | 6.94 | 6.94 | light/picture/menu |
| 49 | picker.menu.disabled | edge.top.rim | -24.3 | 2.8 | -27.1 | 6.78 | dark/picture |
| 50 | toggle.switch.disabled | opacity | 0.832 | 0.496 | 0.336 | 6.72 | dark/flat |
| 51 | button.glass.disabled.regular | edge.bottom.rim | 23.4 | -3.2 | 26.6 | 6.65 | dark/picture |
| 52 | button.glassProminent.disabled.regular | edge.bottom.rim | 22.4 | -3.1 | 25.5 | 6.38 | dark/picture |
| 53 | button.glassProminent.disabled.regular | edge.top.rim | 29.2 | 3.7 | 25.5 | 6.38 | dark/flat |
| 54 | toggle.checkbox.disabled | opacity | 0.074 | 0.391 | -0.317 | 6.34 | dark/picture |
| 55 | button.glass.regular | edge.top.rim | 30.3 | 5.9 | 24.4 | 6.1 | dark/flat |
| 56 | button.glass.destructive.regular | edge.top.rim | 30.3 | 5.9 | 24.4 | 6.1 | dark/flat |
| 57 | button.glass.disabled.regular | ink.height | 9 | 6 | 3 | 6 | dark/picture |
| 58 | toggle.checkbox.disabled | width | 52 | 58 | -6 | 6 | dark/picture |
| 59 | glass.regular.rect | width | 248 | 242 | 6 | 6 | dark/picture |
| 60 | glass.regular.rect | edge.top.rim | 29.8 | 6 | 23.8 | 5.95 | dark/flat |
| 61 | button.glass.disabled.regular | edge.top.rim | 29.2 | 5.8 | 23.4 | 5.85 | dark/flat |
| 62 | button.glass.regular | edge.bottom.rim | 29.3 | 6.3 | 23 | 5.75 | dark/flat |
| 63 | button.glass.destructive.regular | edge.bottom.rim | 29.3 | 6.3 | 23 | 5.75 | dark/flat |
| 64 | glass.regular.circle | edge.top.outline | 11.3 | -22.8 | 34.1 | 5.68 | dark/picture |
| 65 | glass.regular.circle | edge.bottom.outline | 17 | -15.7 | 32.7 | 5.45 | dark/flat |
| 66 | textfield.roundedBorder.placeholder | radius | 3.74 | 8.77 | -5.03 | 5.03 | dark/picture |
| 67 | button.glass.regular | edge.bottom.outline | 0 | 30 | -30 | 5 | dark/flat |
| 68 | button.glass.regular | edge.top.outline | 0 | 30 | -30 | 5 | dark/flat |
| 69 | button.glass.destructive.regular | edge.bottom.outline | 0 | 30 | -30 | 5 | dark/flat |
| 70 | button.glass.destructive.regular | edge.top.outline | 0 | 30 | -30 | 5 | dark/flat |
| 71 | disclosure.open | ink.left | 39 | 34 | 5 | 5 | dark/picture |
| 72 | glass.regular.rect | shadow.reach | 12 | 2 | 10 | 5 | light/flat |
| 73 | glass.regular.rect | edge.top.outline | 0 | 30 | -30 | 5 | dark/flat |
| 74 | button.glass.disabled.regular | edge.bottom.outline | 0 | 29.9 | -29.9 | 4.98 | dark/flat |
| 75 | button.glass.disabled.regular | edge.top.outline | 0 | 29.9 | -29.9 | 4.98 | dark/flat |
| 76 | button.glassProminent.disabled.regular | edge.bottom.outline | 0 | 27.7 | -27.7 | 4.62 | dark/flat |
| 77 | button.glassProminent.disabled.regular | edge.top.outline | 0 | 27.7 | -27.7 | 4.62 | dark/flat |
| 78 | button.glassProminent.regular | edge.bottom.rim | 24.3 | 6.3 | 18 | 4.5 | dark/flat |
| 79 | button.glassProminent.regular | edge.top.rim | 24.3 | 6.3 | 18 | 4.5 | dark/flat |
| 80 | button.plain.regular | ink.stroke | 1.822 | 2.475 | -0.653 | 4.35 | dark/flat |
| 81 | button.plain.large | ink.stroke | 1.822 | 2.475 | -0.653 | 4.35 | dark/flat |
| 82 | button.plain.extraLarge | ink.stroke | 1.822 | 2.475 | -0.653 | 4.35 | dark/flat |
| 83 | press.segmented | body.deltaE | (145, 145, 145) | (122, 122, 125) | 8.4 | 4.2 | dark/flat/press.segmented |
| 84 | button.glassProminent.regular | radius | 7.93 | 3.74 | 4.19 | 4.19 | dark/flat |
| 85 | toggle.switch.off | width | 58 | 54 | 4 | 4 | dark/picture |
| 86 | toggle.switch.on | width | 58 | 54 | 4 | 4 | dark/picture |
| 87 | toggle.switch.disabled | width | 58 | 54 | 4 | 4 | dark/picture |
| 88 | picker.segmented | height | 24 | 28 | -4 | 4 | light/picture |
| 89 | picker.segmented.disabled | height | 24 | 28 | -4 | 4 | light/picture |
| 90 | button.glass.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 91 | button.glass.destructive.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 92 | button.glass.disabled.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 93 | button.glassProminent.disabled.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 94 | button.glassProminent.regular | edge.bottom.outline | 0 | 22.7 | -22.7 | 3.78 | dark/flat |
| 95 | button.glassProminent.regular | edge.top.outline | 0 | 22.7 | -22.7 | 3.78 | dark/flat |
| 96 | label.cjk | ink.colour | (50, 44, 36) | (13, 12, 10) | 10.88 | 3.63 | light/picture |
| 97 | glass.clear.capsule | edge.bottom.rim | 4.7 | -9.1 | 13.8 | 3.45 | light/picture |
| 98 | button.glassProminent.extraLarge | edge.top.outline | -3 | -23.2 | 20.2 | 3.37 | light/picture |
| 99 | button.glass.disabled.regular | ink.colour | (185, 166, 138) | (151, 141, 126) | 9.66 | 3.22 | light/picture |
| 100 | press.button.glassProminent | edge.top.outline | -4.2 | -23.5 | 19.3 | 3.22 | light/picture |
| 101 | button.glass.disabled.extraLarge | ink.colour | (178, 174, 169) | (146, 145, 143) | 9.21 | 3.07 | light/picture |
| 102 | press.button.glassProminent | edge.bottom.outline | -5.2 | -23.5 | 18.3 | 3.05 | light/picture |
| 103 | glass.regular.rect | ink.left | 102 | 99 | 3 | 3 | dark/picture |
| 104 | form.grouped | width | 323 | 320 | 3 | 3 | light/flat |
| 105 | button.glassProminent.large | edge.top.outline | -5.6 | -23.5 | 17.9 | 2.98 | light/picture |
| 106 | button.glass.disabled.large | ink.colour | (177, 172, 166) | (147, 145, 141) | 8.85 | 2.95 | light/picture |
| 107 | button.glassProminent.disabled.extraLarge | edge.top.outline | -23.7 | -41 | 17.3 | 2.88 | light/picture |
| 108 | button.glassProminent.disabled.extraLarge | ink.colour | (178, 175, 168) | (149, 148, 145) | 8.61 | 2.87 | light/picture |
| 109 | button.glassProminent.large | edge.bottom.outline | -6.5 | -23.5 | 17 | 2.83 | light/picture |
| 110 | button.glassProminent.disabled.extraLarge | edge.bottom.outline | -75.5 | -92.5 | 17 | 2.83 | light/picture |
| 111 | glass.clear.rect | radius | 14.11 | 16.9 | -2.79 | 2.79 | light/picture |
| 112 | button.glass.disabled.extraLarge | edge.bottom.outline | -75.4 | -92 | 16.6 | 2.77 | light/picture |
| 113 | button.glass.destructive.extraLarge | edge.bottom.outline | -76.2 | -92.5 | 16.3 | 2.72 | light/picture |
| 114 | button.glassProminent.disabled.large | ink.colour | (177, 173, 166) | (149, 147, 144) | 8.14 | 2.71 | light/picture |
| 115 | button.glass.disabled.extraLarge | edge.top.outline | -24.7 | -40.8 | 16.1 | 2.68 | light/picture |
| 116 | button.glass.extraLarge | edge.top.outline | -26.8 | -42.7 | 15.9 | 2.65 | light/picture |
| 117 | button.glassProminent.disabled.regular | ink.colour | (180, 170, 155) | (152, 147, 138) | 7.96 | 2.65 | light/picture |
| 118 | press.button.glass | edge.top.outline | -25.2 | -40.9 | 15.7 | 2.62 | light/picture |
| 119 | button.bordered.extraLarge | ink.stroke | 0.945 | 1.336 | -0.391 | 2.61 | dark/picture |
| 120 | button.glass.extraLarge | edge.bottom.outline | -80.2 | -95.6 | 15.4 | 2.57 | light/picture |
| 121 | button.glass.destructive.extraLarge | edge.top.outline | -26.8 | -42.2 | 15.4 | 2.57 | light/picture |
| 122 | press.button.glass | edge.bottom.outline | -28.2 | -43.4 | 15.2 | 2.53 | light/picture |
| 123 | disclosure.open | ink.width | 87 | 92 | -5 | 2.5 | dark/picture |
| 124 | button.glass.disabled.large | edge.top.outline | -26.2 | -41.1 | 14.9 | 2.48 | light/picture |
| 125 | button.glassProminent.disabled.large | edge.top.outline | -25.1 | -40 | 14.9 | 2.48 | light/picture |
| 126 | toggle.switch.off | radius | 13.32 | 10.9 | 2.42 | 2.42 | dark/flat |
| 127 | button.glass.destructive.large | edge.top.outline | -28.4 | -42.8 | 14.4 | 2.4 | light/picture |
| 128 | button.glass.large | edge.top.outline | -26.6 | -40.8 | 14.2 | 2.37 | light/picture |
| 129 | button.glass.disabled.large | edge.bottom.outline | -28.3 | -42.4 | 14.1 | 2.35 | light/picture |
| 130 | disclosure.closed | ink.stroke | 1.295 | 1.646 | -0.351 | 2.34 | dark/picture |
| 131 | glass.regular.capsule | edge.top.outline | -27.1 | -41.1 | 14 | 2.33 | light/picture |
| 132 | button.glass.large | edge.bottom.outline | -30.6 | -44.2 | 13.6 | 2.27 | light/picture |
| 133 | glass.clear.capsule | ink.stroke | 1.333 | 0.993 | 0.34 | 2.27 | light/flat |
| 134 | button.glass.destructive.large | edge.bottom.outline | -29.8 | -43.3 | 13.5 | 2.25 | light/picture |
| 135 | button.glass.cjk | ink.colour | (18, 0, 0) | (6, 6, 4) | 6.71 | 2.24 | light/picture |
| 136 | button.glassProminent.disabled.large | edge.bottom.outline | -28.3 | -41.7 | 13.4 | 2.23 | light/picture |
| 137 | glass.regular.rect | body.deltaE | (125, 125, 125) | (137, 137, 137) | 4.46 | 2.23 | dark/flat |
| 138 | glass.regular.capsule | edge.bottom.outline | -32.8 | -45.8 | 13 | 2.17 | light/picture |
| 139 | button.glass.disabled.regular | opacity | 0.751 | 0.859 | -0.108 | 2.16 | light/picture |
| 140 | glass.clear.capsule | edge.top.rim | 20.9 | 29 | -8.1 | 2.02 | light/flat |
| 141 | button.glass.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 142 | button.glass.regular | ink.height | 10 | 9 | 1 | 2 | dark/picture |
| 143 | button.glassProminent.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 144 | button.bordered.extraLarge | width | 75 | 77 | -2 | 2 | dark/picture |
| 145 | button.plain.regular | ink.height | 10 | 9 | 1 | 2 | dark/picture |
| 146 | button.glass.destructive.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 147 | button.glass.destructive.regular | ink.height | 10 | 9 | 1 | 2 | dark/picture |
| 148 | button.glass.destructive.large | ink.height | 10 | 9 | 1 | 2 | dark/picture |
| 149 | button.glass.disabled.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 150 | button.glass.disabled.large | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 151 | button.glass.disabled.large | opacity | 0.567 | 0.667 | -0.1 | 2 | light/picture |
| 152 | button.glass.disabled.extraLarge | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 153 | button.glassProminent.disabled.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 154 | button.glassProminent.disabled.regular | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 155 | button.glassProminent.disabled.large | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 156 | button.glassProminent.disabled.extraLarge | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 157 | toggle.checkbox.off | height | 16 | 14 | 2 | 2 | light/flat |
| 158 | toggle.checkbox.off | width | 60 | 58 | 2 | 2 | light/picture |
| 159 | toggle.checkbox.on | height | 16 | 14 | 2 | 2 | light/flat |
| 160 | toggle.checkbox.on | width | 60 | 58 | 2 | 2 | light/picture |
| 161 | stepper | width | 18 | 20 | -2 | 2 | dark/picture |
| 162 | slider.disabled | height | 18 | 20 | -2 | 2 | light/flat |
| 163 | picker.menu | ink.height | 15 | 14 | 1 | 2 | light/picture |
| 164 | picker.menu | ink.baseline | 8 | 7 | 1 | 2 | light/picture |
| 165 | picker.menu.disabled | height | 15 | 13 | 2 | 2 | dark/picture |
| 166 | textfield.roundedBorder.placeholder | width | 200 | 202 | -2 | 2 | dark/picture |
| 167 | button.glass.cjk | ink.height | 13 | 12 | 1 | 2 | light/flat |
| 168 | button.glass.cjk | width | 82 | 80 | 2 | 2 | light/flat |
| 169 | button.glass.cjk | ink.baseline | 6 | 7 | -1 | 2 | dark/flat |
| 170 | label.cjk | ink.height | 13 | 14 | -1 | 2 | light/flat |
| 171 | label.cjk | ink.baseline | 6 | 7 | -1 | 2 | light/flat |
| 172 | glass.clear.rect | edge.bottom.rim | 21 | 29 | -8 | 2 | light/flat |
| 173 | glass.clear.rect | edge.top.rim | 21 | 29 | -8 | 2 | light/flat |
| 174 | glass.clear.rect | width | 242 | 240 | 2 | 2 | light/flat |
| 175 | glass.regular.capsule | ink.height | 12 | 13 | -1 | 2 | dark/flat |
| 176 | glass.regular.capsule | ink.baseline | 7 | 8 | -1 | 2 | dark/flat |
| 177 | glass.clear.capsule | ink.height | 13 | 12 | 1 | 2 | light/flat |
| 178 | glass.clear.capsule | ink.left | 58 | 56 | 2 | 2 | dark/flat |
| 179 | glass.clear.capsule | width | 162 | 160 | 2 | 2 | light/flat |
| 180 | glass.clear.capsule | ink.baseline | 8 | 7 | 1 | 2 | light/flat |
| 181 | glass.container.fusion | height | 66 | 64 | 2 | 2 | light/flat |
| 182 | glass.container.fusion | width | 136 | 134 | 2 | 2 | light/flat |
| 183 | form.grouped | height | 123 | 125 | -2 | 2 | light/flat |
| 184 | press.button.glass | ink.height | 10 | 9 | 1 | 2 | dark/picture |
| 185 | press.button.glass | edge.bottom.rim | 18.6 | 10.8 | 7.8 | 1.95 | light/picture/press.button.glass |
| 186 | button.glass.disabled.extraLarge | opacity | 0.584 | 0.677 | -0.093 | 1.86 | light/picture |
| 187 | glass.clear.rect | ink.stroke | 1.293 | 1.017 | 0.276 | 1.84 | light/flat |
| 188 | button.glass.cjk | edge.top.outline | -41 | -52 | 11 | 1.83 | light/picture |
| 189 | glass.clear.rect | edge.bottom.outline | 95 | 85 | 10 | 1.67 | light/flat |
| 190 | glass.clear.rect | edge.top.outline | 95 | 85 | 10 | 1.67 | light/flat |
| 191 | searchfield | ink.colour | (141, 137, 132) | (127, 123, 118) | 4.95 | 1.65 | light/picture |
| 192 | glass.clear.capsule | edge.bottom.outline | 94.9 | 85 | 9.9 | 1.65 | light/flat |
| 193 | glass.clear.capsule | edge.top.outline | 94.9 | 85 | 9.9 | 1.65 | light/flat |
| 194 | disclosure.open | ink.stroke | 1.576 | 1.812 | -0.236 | 1.57 | dark/picture |
| 195 | press.button.glass | edge.top.rim | 17.7 | 11.6 | 6.1 | 1.52 | light/picture/press.button.glass |
| 196 | button.glass.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 197 | button.glass.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 198 | button.glass.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 199 | button.glassProminent.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 200 | button.glassProminent.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 201 | button.glassProminent.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 202 | button.glass.destructive.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 203 | button.glass.destructive.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 204 | button.glass.destructive.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 205 | button.glass.disabled.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 206 | button.glass.disabled.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 207 | button.glass.disabled.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 208 | button.glassProminent.disabled.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 209 | button.glassProminent.disabled.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 210 | button.glassProminent.disabled.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 211 | button.glass.cjk | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 212 | label.cjk | ink.width | 104 | 107 | -3 | 1.5 | dark/picture |
| 213 | glass.regular.rect | shadow.depth | -5 | -2 | -3 | 1.5 | light/flat |
| 214 | glass.regular.capsule | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 215 | glass.regular.circle | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 216 | press.button.glass | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 217 | press.button.glassProminent | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 218 | press.button.glassProminent | ink.colour | (252, 255, 255) | (242, 254, 255) | 4.4 | 1.47 | dark/picture/press.button.glassProminent |
| 219 | disclosure.open | ink.colour | (44, 47, 54) | (32, 34, 38) | 4.37 | 1.46 | light/picture |
| 220 | picker.menu | edge.bottom.rim | -4.9 | -10.7 | 5.8 | 1.45 | dark/picture |
| 221 | picker.menu | edge.top.rim | -3.1 | -8.9 | 5.8 | 1.45 | dark/picture |
| 222 | glass.container.fusion | radius | 30.34 | 31.73 | -1.39 | 1.39 | dark/flat |
| 223 | button.plain.regular | ink.colour | (49, 41, 30) | (37, 33, 25) | 3.93 | 1.31 | light/picture |
| 224 | label.cjk | ink.stroke | 1.584 | 1.78 | -0.196 | 1.31 | dark/picture |
| 225 | picker.segmented.disabled | body.deltaE | (110, 110, 110) | (104, 104, 107) | 2.6 | 1.3 | light/flat |
| 226 | glass.regular.capsule | ink.stroke | 1.188 | 0.993 | 0.195 | 1.3 | light/flat |
| 227 | press.button.glassProminent | ink.stroke | 1.33 | 1.141 | 0.189 | 1.26 | dark/picture/press.button.glassProminent |
| 228 | glass.regular.rect | ink.stroke | 1.223 | 1.036 | 0.187 | 1.25 | light/flat |
| 229 | searchfield | edge.bottom.outline | 149.9 | 142.5 | 7.4 | 1.23 | dark/picture |
| 230 | press.button.glass | ink.stroke | 1.319 | 1.136 | 0.183 | 1.22 | light/flat/press.button.glass |
| 231 | button.glassProminent.extraLarge | body.deltaE | (0, 118, 239) | (0, 124, 248) | 2.41 | 1.21 | light/flat |
| 232 | textfield.automatic | edge.top.outline | 135 | 127.8 | 7.2 | 1.2 | dark/picture |
| 233 | press.button.glassProminent | body.deltaE | (0, 96, 222) | (0, 103, 231) | 2.4 | 1.2 | light/flat/press.button.glassProminent |
| 234 | button.glassProminent.large | body.deltaE | (0, 118, 240) | (0, 124, 248) | 2.38 | 1.19 | light/flat |
| 235 | button.glassProminent.extraLarge | edge.bottom.outline | -16.1 | -23.2 | 7.1 | 1.18 | light/picture |
| 236 | button.glassProminent.disabled.extraLarge | edge.bottom.rim | 16.9 | 21.5 | -4.6 | 1.15 | light/flat |
| 237 | textfield.roundedBorder.placeholder | ink.colour | (138, 138, 140) | (128, 129, 130) | 3.46 | 1.15 | light/picture |
| 238 | button.glassProminent.regular | body.deltaE | (0, 119, 240) | (0, 125, 248) | 2.28 | 1.14 | light/flat |
| 239 | picker.menu.disabled | opacity | 0.439 | 0.496 | -0.057 | 1.14 | light/picture |
| 240 | sheet | body.deltaE | (30, 31, 33) | (32, 30, 30) | 2.22 | 1.11 | dark/flat/sheet |
| 241 | button.borderedProminent.regular | radius | 3.74 | 4.83 | -1.09 | 1.09 | light/flat |
| 242 | glass.regular.circle | radius | 29.68 | 30.76 | -1.08 | 1.08 | dark/picture |
| 243 | button.plain.extraLarge | ink.colour | (45, 46, 49) | (36, 36, 38) | 3.21 | 1.07 | light/picture |
| 244 | button.glassProminent.disabled.large | ink.stroke | 1.088 | 0.928 | 0.16 | 1.07 | light/flat |
| 245 | button.bordered.extraLarge | radius | 18.19 | 17.13 | 1.06 | 1.06 | dark/flat |
| 246 | button.plain.large | ink.colour | (45, 45, 47) | (35, 35, 36) | 3.17 | 1.06 | light/picture |
| 247 | button.bordered.regular | radius | 6.11 | 7.16 | -1.05 | 1.05 | light/flat |
| 248 | button.glassProminent.disabled.regular | ink.stroke | 1.086 | 0.928 | 0.158 | 1.05 | light/flat |
| 249 | stepper | radius | 6.11 | 7.16 | -1.05 | 1.05 | light/flat |
| 250 | picker.menu | radius | 6.11 | 7.16 | -1.05 | 1.05 | light/flat |
| 251 | button.glass.extraLarge | edge.bottom.rim | 16.9 | 21 | -4.1 | 1.02 | light/flat |
| 252 | button.glass.destructive.extraLarge | edge.bottom.rim | 16.9 | 21 | -4.1 | 1.02 | light/flat |
| 253 | button.glass.disabled.large | edge.bottom.rim | 5.3 | 1.2 | 4.1 | 1.02 | dark/picture |
| 254 | button.glass.disabled.extraLarge | edge.bottom.rim | 16.9 | 21 | -4.1 | 1.02 | light/flat |
| 255 | button.glassProminent.disabled.large | radius | 11.47 | 12.49 | -1.02 | 1.02 | dark/picture |
| 256 | button.glass.regular | ink.left | 14 | 13 | 1 | 1 | light/flat |
| 257 | button.glass.large | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 258 | button.glass.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 259 | button.glassProminent.regular | width | 67 | 66 | 1 | 1 | light/flat |
| 260 | button.glassProminent.large | width | 71 | 70 | 1 | 1 | light/flat |
| 261 | button.glassProminent.extraLarge | width | 79 | 78 | 1 | 1 | light/flat |
| 262 | button.bordered.large | width | 67 | 68 | -1 | 1 | dark/picture |
| 263 | button.bordered.extraLarge | ink.left | 18 | 19 | -1 | 1 | dark/picture |
| 264 | button.borderedProminent.regular | width | 65 | 66 | -1 | 1 | light/flat |
| 265 | button.borderedProminent.large | width | 69 | 70 | -1 | 1 | light/flat |
| 266 | button.borderedProminent.extraLarge | width | 77 | 78 | -1 | 1 | light/flat |
| 267 | button.plain.regular | ink.width | 38 | 40 | -2 | 1 | light/flat |
| 268 | button.plain.regular | ink.left | 0 | 1 | -1 | 1 | dark/flat |
| 269 | button.plain.regular | width | 39 | 40 | -1 | 1 | light/flat |
| 270 | button.plain.large | ink.width | 38 | 40 | -2 | 1 | light/flat |
| 271 | button.plain.large | ink.left | 0 | 1 | -1 | 1 | dark/flat |
| 272 | button.plain.large | width | 39 | 40 | -1 | 1 | light/flat |
| 273 | button.plain.extraLarge | ink.width | 38 | 40 | -2 | 1 | light/flat |
| 274 | button.plain.extraLarge | ink.left | 0 | 1 | -1 | 1 | dark/flat |
| 275 | button.plain.extraLarge | width | 39 | 40 | -1 | 1 | light/flat |
| 276 | button.glass.destructive.regular | ink.left | 14 | 13 | 1 | 1 | light/flat |
| 277 | button.glass.destructive.large | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 278 | button.glass.destructive.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 279 | button.glass.disabled.large | ink.left | 17 | 16 | 1 | 1 | dark/flat |
| 280 | button.glass.disabled.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/picture |
| 281 | button.glassProminent.disabled.regular | ink.left | 15 | 14 | 1 | 1 | dark/flat |
| 282 | button.glassProminent.disabled.regular | width | 67 | 66 | 1 | 1 | light/flat |
| 283 | button.glassProminent.disabled.large | ink.left | 17 | 16 | 1 | 1 | dark/flat |
| 284 | button.glassProminent.disabled.large | width | 71 | 70 | 1 | 1 | light/flat |
| 285 | button.glassProminent.disabled.extraLarge | ink.left | 21 | 20 | 1 | 1 | dark/flat |
| 286 | button.glassProminent.disabled.extraLarge | width | 79 | 78 | 1 | 1 | light/flat |
| 287 | picker.menu | ink.width | 74 | 72 | 2 | 1 | dark/picture |
| 288 | picker.menu | ink.left | 16 | 17 | -1 | 1 | dark/picture |
| 289 | textfield.roundedBorder.placeholder | ink.left | 7 | 8 | -1 | 1 | dark/picture |
| 290 | disclosure.closed | height | 10 | 11 | -1 | 1 | dark/picture |
| 291 | disclosure.closed | ink.left | 0 | 1 | -1 | 1 | dark/picture |
| 292 | disclosure.closed | ink.baseline | 5 | 4.5 | 0.5 | 1 | dark/picture |
| 293 | disclosure.open | height | 30 | 31 | -1 | 1 | dark/picture |
| 294 | disclosure.open | width | 127 | 126 | 1 | 1 | light/flat |
| 295 | disclosure.open | ink.baseline | 15 | 14.5 | 0.5 | 1 | dark/picture |
| 296 | label.cjk | ink.left | 1 | 0 | 1 | 1 | light/flat |
| 297 | glass.clear.rect | ink.left | 105 | 104 | 1 | 1 | light/picture |
| 298 | glass.regular.capsule | ink.left | 58 | 57 | 1 | 1 | dark/picture |
| 299 | glass.container.fusion | shadow.reach | 2 | 0 | 2 | 1 | dark/picture |
| 300 | press.button.glass | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 301 | press.button.glassProminent | width | 71 | 70 | 1 | 1 | light/flat |
| 302 | textfield.cjk | edge.bottom.outline | 138.6 | 132.7 | 5.9 | 0.98 | dark/picture |
| 303 | textfield.cjk | edge.top.outline | 138.9 | 133 | 5.9 | 0.98 | dark/picture |
| 304 | button.glassProminent.regular | ink.stroke | 0.996 | 1.141 | -0.145 | 0.97 | light/picture |
| 305 | button.glassProminent.large | ink.stroke | 0.996 | 1.141 | -0.145 | 0.97 | light/picture |
| 306 | button.glassProminent.extraLarge | ink.stroke | 0.996 | 1.141 | -0.145 | 0.97 | light/picture |
| 307 | button.bordered.extraLarge | edge.top.rim | -16.1 | -12.2 | -3.9 | 0.97 | dark/picture |
| 308 | picker.menu | edge.bottom.outline | -4.9 | -10.7 | 5.8 | 0.97 | dark/picture |
| 309 | picker.menu | edge.top.outline | -3.1 | -8.9 | 5.8 | 0.97 | dark/picture |
| 310 | glass.regular.capsule | edge.bottom.rim | 3.1 | 7 | -3.9 | 0.97 | dark/picture |
| 311 | glass.clear.capsule | radius | 20.7 | 21.67 | -0.97 | 0.97 | light/picture |
| 312 | press.button.glass | radius | 11.62 | 12.59 | -0.97 | 0.97 | dark/picture |
| 313 | press.button.glassProminent | radius | 11.62 | 12.59 | -0.97 | 0.97 | dark/picture |
| 314 | button.glassProminent.disabled.extraLarge | edge.top.rim | 17.7 | 21.5 | -3.8 | 0.95 | light/flat |
| 315 | button.glassProminent.disabled.extraLarge | ink.stroke | 1.071 | 0.928 | 0.143 | 0.95 | light/flat |
| 316 | textfield.cjk | ink.colour | (58, 56, 53) | (49, 48, 44) | 2.81 | 0.94 | light/picture |
| 317 | button.glass.disabled.large | radius | 11.57 | 12.49 | -0.92 | 0.92 | dark/picture |
| 318 | toolbar.group | body.deltaE | (92, 90, 92) | (90, 90, 90) | 1.83 | 0.92 | dark/flat |
| 319 | glass.regular.capsule | radius | 19.81 | 20.71 | -0.9 | 0.9 | dark/picture |
| 320 | button.glassProminent.disabled.large | edge.bottom.rim | 5.1 | 1.6 | 3.5 | 0.88 | dark/picture |
| 321 | textfield.cjk | radius | 6.11 | 6.99 | -0.88 | 0.88 | light/picture |
| 322 | button.glass.regular | ink.stroke | 1.272 | 1.141 | 0.131 | 0.87 | light/flat |
| 323 | button.glass.large | ink.stroke | 1.27 | 1.141 | 0.129 | 0.86 | light/flat |
| 324 | button.bordered.extraLarge | edge.bottom.rim | -16.6 | -13.2 | -3.4 | 0.85 | dark/picture |
| 325 | button.glass.destructive.regular | ink.stroke | 1.272 | 1.145 | 0.127 | 0.85 | light/flat |
| 326 | button.glass.extraLarge | ink.stroke | 1.266 | 1.141 | 0.125 | 0.83 | light/flat |
| 327 | button.glass.destructive.large | ink.stroke | 1.27 | 1.145 | 0.125 | 0.83 | light/flat |
| 328 | button.glass.extraLarge | edge.top.rim | 17.7 | 21 | -3.3 | 0.82 | light/flat |
| 329 | button.glass.destructive.extraLarge | edge.top.rim | 17.7 | 21 | -3.3 | 0.82 | light/flat |
| 330 | button.glass.disabled.extraLarge | edge.top.rim | 17.7 | 21 | -3.3 | 0.82 | light/flat |
| 331 | button.glass.cjk | edge.bottom.rim | 13.7 | 10.4 | 3.3 | 0.82 | light/picture |
| 332 | button.glass.destructive.extraLarge | ink.stroke | 1.266 | 1.145 | 0.121 | 0.81 | light/flat |
| 333 | button.glass.disabled.large | ink.stroke | 1.118 | 1.239 | -0.121 | 0.81 | dark/flat |
| 334 | button.bordered.large | edge.bottom.rim | -19.8 | -16.6 | -3.2 | 0.8 | dark/picture |
| 335 | button.bordered.large | edge.top.rim | -19.3 | -16.1 | -3.2 | 0.8 | dark/picture |
| 336 | textfield.automatic | radius | 6.11 | 6.91 | -0.8 | 0.8 | light/picture |
| 337 | button.glassProminent.extraLarge | radius | 17.64 | 16.86 | 0.78 | 0.78 | light/picture |
| 338 | button.glass.large | radius | 11.72 | 12.49 | -0.77 | 0.77 | dark/picture |
| 339 | button.glassProminent.large | radius | 11.72 | 12.49 | -0.77 | 0.77 | dark/picture |
| 340 | button.glass.destructive.extraLarge | radius | 17.9 | 17.13 | 0.77 | 0.77 | light/picture |
| 341 | button.glass.disabled.regular | ink.stroke | 1.124 | 1.239 | -0.115 | 0.77 | dark/flat |
| 342 | button.glass.cjk | radius | 11.72 | 12.49 | -0.77 | 0.77 | dark/picture |
| 343 | button.bordered.large | ink.colour | (236, 238, 243) | (247, 248, 252) | 2.28 | 0.76 | dark/picture |
| 344 | textfield.roundedBorder | radius | 5.98 | 6.73 | -0.75 | 0.75 | dark/picture |
| 345 | textfield.roundedBorder | ink.colour | (58, 58, 56) | (52, 51, 50) | 2.25 | 0.75 | light/picture |
| 346 | button.glass.destructive.large | edge.top.rim | 6 | 8.9 | -2.9 | 0.72 | dark/picture |
| 347 | button.glass.destructive.large | radius | 11.77 | 12.49 | -0.72 | 0.72 | dark/picture |
| 348 | button.glass.extraLarge | radius | 17.83 | 17.13 | 0.7 | 0.7 | light/picture |
| 349 | button.bordered.regular | ink.stroke | 1.051 | 1.155 | -0.104 | 0.69 | light/flat |
| 350 | button.bordered.large | ink.stroke | 1.051 | 1.155 | -0.104 | 0.69 | light/flat |
| 351 | button.bordered.extraLarge | ink.colour | (40, 43, 49) | (35, 37, 41) | 2.04 | 0.68 | light/picture |
| 352 | button.glass.disabled.extraLarge | radius | 17.8 | 17.13 | 0.67 | 0.67 | light/picture |
| 353 | glass.container.fusion | shadow.depth | -1.3 | 0 | -1.3 | 0.65 | dark/picture |
| 354 | picker.menu.disabled | edge.bottom.rim | 0.6 | -1.9 | 2.5 | 0.62 | light/picture |
| 355 | searchfield | edge.top.outline | 149.6 | 145.9 | 3.7 | 0.62 | dark/picture |
| 356 | button.glass.cjk | edge.bottom.outline | 25.5 | 21.8 | 3.7 | 0.62 | dark/picture |
| 357 | button.glass.large | edge.top.rim | 6.4 | 8.8 | -2.4 | 0.6 | dark/picture |
| 358 | button.glassProminent.extraLarge | edge.bottom.rim | 23.9 | 26.3 | -2.4 | 0.6 | light/picture |
| 359 | button.bordered.large | radius | 13.22 | 13.82 | -0.6 | 0.6 | light/picture |
| 360 | button.bordered.regular | ink.colour | (45, 43, 39) | (40, 38, 35) | 1.74 | 0.58 | light/picture |
| 361 | button.glassProminent.regular | ink.colour | (246, 255, 255) | (240, 254, 255) | 1.71 | 0.57 | dark/picture |
| 362 | button.glassProminent.large | ink.colour | (246, 255, 255) | (240, 254, 255) | 1.71 | 0.57 | dark/picture |
| 363 | button.glassProminent.extraLarge | ink.colour | (246, 255, 255) | (240, 254, 255) | 1.71 | 0.57 | dark/picture |
| 364 | button.bordered.extraLarge | edge.bottom.outline | -16.6 | -13.2 | -3.4 | 0.57 | dark/picture |
| 365 | button.glassProminent.disabled.extraLarge | radius | 17.7 | 17.13 | 0.57 | 0.57 | light/picture |
| 366 | button.glass.cjk | edge.top.rim | 15.1 | 12.8 | 2.3 | 0.57 | light/picture |
| 367 | press.button.glassProminent | edge.top.rim | 26.9 | 29.2 | -2.3 | 0.57 | light/picture/press.button.glassProminent |
| 368 | button.borderedProminent.extraLarge | radius | 16.01 | 15.45 | 0.56 | 0.56 | light/picture |
| 369 | button.bordered.extraLarge | edge.top.outline | -15.5 | -12.2 | -3.3 | 0.55 | dark/picture |
| 370 | button.glassProminent.disabled.large | edge.top.rim | 6.9 | 4.7 | 2.2 | 0.55 | dark/flat |
| 371 | button.glass.cjk | ink.stroke | 1.139 | 1.221 | -0.082 | 0.55 | light/picture |
| 372 | textfield.cjk | ink.stroke | 1.376 | 1.295 | 0.081 | 0.54 | dark/flat |
| 373 | button.glassProminent.extraLarge | edge.top.rim | 24.2 | 26.3 | -2.1 | 0.53 | light/picture |
| 374 | button.glass.disabled.extraLarge | ink.stroke | 1.159 | 1.239 | -0.08 | 0.53 | dark/flat |
| 375 | picker.menu.disabled | ink.colour | (173, 152, 121) | (168, 149, 121) | 1.58 | 0.53 | light/picture |
| 376 | button.bordered.large | edge.bottom.outline | -19.5 | -16.4 | -3.1 | 0.52 | dark/picture |
| 377 | button.glass.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 378 | button.glass.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 379 | button.glass.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 380 | button.glass.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 381 | button.glass.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 382 | button.glass.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 383 | button.glassProminent.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 384 | button.glassProminent.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 385 | button.glassProminent.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 386 | button.bordered.large | ink.width | 39 | 38 | 1 | 0.5 | dark/flat |
| 387 | button.borderedProminent.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 388 | button.borderedProminent.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 389 | button.borderedProminent.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 390 | button.glass.destructive.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 391 | button.glass.destructive.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 392 | button.glass.destructive.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 393 | button.glass.destructive.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 394 | button.glass.destructive.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 395 | button.glass.destructive.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 396 | button.glass.disabled.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 397 | button.glass.disabled.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 398 | button.glass.disabled.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 399 | button.glassProminent.disabled.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 400 | button.glassProminent.disabled.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 401 | button.glassProminent.disabled.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 402 | textfield.roundedBorder.placeholder | ink.width | 70 | 71 | -1 | 0.5 | light/flat |
| 403 | searchfield | ink.width | 58 | 59 | -1 | 0.5 | light/flat |
| 404 | disclosure.closed | ink.width | 51 | 50 | 1 | 0.5 | dark/flat |
| 405 | button.glass.cjk | ink.width | 50 | 49 | 1 | 0.5 | light/flat |
| 406 | button.glass.cjk | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 407 | glass.regular.rect | ink.colour | (4, 1, 0) | (9, 9, 9) | 1.51 | 0.5 | light/picture |
| 408 | glass.clear.rect | ink.width | 32 | 31 | 1 | 0.5 | light/flat |
| 409 | glass.regular.capsule | ink.width | 47 | 48 | -1 | 0.5 | dark/picture |
| 410 | glass.regular.capsule | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 411 | glass.clear.capsule | ink.width | 47 | 48 | -1 | 0.5 | dark/flat |
| 412 | press.button.glass | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 413 | press.button.glass | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 414 | press.button.glassProminent | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 415 | textfield.roundedBorder.placeholder | ink.stroke | 1.358 | 1.284 | 0.074 | 0.49 | dark/flat |
| 416 | button.bordered.large | edge.top.outline | -18.8 | -15.9 | -2.9 | 0.48 | dark/picture |
| 417 | picker.menu | ink.stroke | 1.035 | 1.107 | -0.072 | 0.48 | dark/picture |
| 418 | picker.menu | ink.colour | (51, 47, 41) | (47, 44, 39) | 1.43 | 0.48 | light/picture |
| 419 | button.borderedProminent.large | radius | 12.02 | 12.49 | -0.47 | 0.47 | light/flat |
| 420 | glass.clear.rect | ink.colour | (6, 3, 0) | (4, 4, 4) | 1.41 | 0.47 | light/picture |
| 421 | press.button.glassProminent | edge.bottom.rim | 27.3 | 29.2 | -1.9 | 0.47 | light/picture/press.button.glassProminent |
| 422 | textfield.automatic | edge.bottom.outline | 144.8 | 142.1 | 2.7 | 0.45 | dark/picture |
| 423 | glass.regular.capsule | edge.top.rim | 7.7 | 5.9 | 1.8 | 0.45 | dark/flat |
| 424 | picker.menu.disabled | radius | 6.73 | 6.29 | 0.44 | 0.44 | light/picture |
| 425 | button.borderedProminent.extraLarge | edge.bottom.outline | 2.6 | 0 | 2.6 | 0.43 | light/picture |
| 426 | button.borderedProminent.extraLarge | edge.top.outline | 2.5 | 0 | 2.5 | 0.42 | light/picture |
| 427 | button.glass.large | edge.bottom.rim | 7.7 | 6.1 | 1.6 | 0.4 | dark/flat |
| 428 | button.glass.destructive.large | edge.bottom.rim | 7.7 | 6.1 | 1.6 | 0.4 | dark/flat |
| 429 | textfield.roundedBorder | ink.stroke | 1.264 | 1.206 | 0.058 | 0.39 | dark/flat |
| 430 | textfield.automatic | ink.stroke | 1.264 | 1.206 | 0.058 | 0.39 | dark/flat |
| 431 | textfield.automatic | ink.colour | (56, 55, 54) | (53, 52, 51) | 1.17 | 0.39 | light/picture |
| 432 | button.glassProminent.disabled.regular | opacity | 0.083 | 0.102 | -0.019 | 0.38 | light/picture |
| 433 | button.glassProminent.disabled.large | opacity | 0.071 | 0.09 | -0.019 | 0.38 | light/picture |
| 434 | searchfield | ink.stroke | 1.215 | 1.16 | 0.055 | 0.37 | dark/flat |
| 435 | disclosure.closed | ink.colour | (230, 230, 230) | (235, 235, 235) | 1.04 | 0.35 | dark/flat |
| 436 | button.glassProminent.disabled.extraLarge | opacity | 0.06 | 0.077 | -0.017 | 0.34 | light/picture |
| 437 | menu | body.deltaE | (150, 150, 150) | (152, 152, 152) | 0.59 | 0.29 | dark/flat/menu |
| 438 | picker.menu.disabled | edge.bottom.outline | -0.4 | -2 | 1.6 | 0.27 | light/picture |
| 439 | glass.clear.capsule | ink.colour | (0, 1, 3) | (3, 3, 3) | 0.79 | 0.26 | light/picture |
| 440 | button.borderedProminent.regular | ink.colour | (253, 254, 255) | (255, 255, 255) | 0.75 | 0.25 | light/flat |
| 441 | button.borderedProminent.large | ink.colour | (253, 254, 255) | (255, 255, 255) | 0.75 | 0.25 | light/flat |
| 442 | button.borderedProminent.extraLarge | ink.colour | (253, 254, 255) | (255, 255, 255) | 0.75 | 0.25 | light/flat |
| 443 | glass.regular.circle | shadow.depth | -1 | -1.5 | 0.5 | 0.25 | dark/flat |
| 444 | glass.regular.circle | body.deltaE | (197, 197, 197) | (195, 195, 195) | 0.48 | 0.24 | light/flat |
| 445 | button.glassProminent.large | edge.bottom.rim | 25.2 | 26.1 | -0.9 | 0.23 | light/picture |
| 446 | button.glassProminent.large | edge.top.rim | 5.1 | 6 | -0.9 | 0.23 | dark/picture |
| 447 | press.button.glass | body.deltaE | (177, 177, 177) | (175, 175, 175) | 0.46 | 0.23 | light/flat/press.button.glass |
| 448 | button.plain.large | edge.bottom.outline | 4.5 | 5.8 | -1.3 | 0.22 | dark/picture |
| 449 | button.glass.disabled.large | edge.top.rim | 13.4 | 14.2 | -0.8 | 0.2 | light/picture |
| 450 | searchfield | radius | 14.64 | 14.84 | -0.2 | 0.2 | dark/flat |
| 451 | glass.container.fusion | body.deltaE | (197, 197, 196) | (195, 195, 195) | 0.4 | 0.2 | light/flat |
| 452 | sheet | scrim | -103.9 | -104.5 | 0.6 | 0.2 | dark/picture/sheet |
| 453 | alert | scrim | -104.3 | -104.9 | 0.6 | 0.2 | dark/picture/alert |
| 454 | button.borderedProminent.regular | ink.stroke | 1.51 | 1.482 | 0.028 | 0.19 | light/flat |
| 455 | button.borderedProminent.large | ink.stroke | 1.51 | 1.482 | 0.028 | 0.19 | light/flat |
| 456 | button.borderedProminent.extraLarge | ink.stroke | 1.51 | 1.482 | 0.028 | 0.19 | light/flat |
| 457 | glass.regular.capsule | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.38 | 0.19 | light/flat |
| 458 | glass.clear.rect | sharp | 0.312 | 0.331 | -0.019 | 0.19 | dark/picture |
| 459 | button.glass.regular | ink.colour | (1, 1, 0) | (4, 4, 4) | 0.55 | 0.18 | light/picture |
| 460 | button.plain.extraLarge | edge.bottom.outline | 4.1 | 5.2 | -1.1 | 0.18 | dark/picture |
| 461 | press.button.glass | ink.colour | (2, 1, 0) | (4, 4, 4) | 0.55 | 0.18 | light/picture |
| 462 | button.plain.large | edge.top.rim | -35.5 | -34.8 | -0.7 | 0.17 | dark/picture |
| 463 | textfield.roundedBorder.placeholder | edge.top.rim | 1 | 1.7 | -0.7 | 0.17 | dark/picture |
| 464 | button.glass.large | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.47 | 0.16 | light/flat |
| 465 | button.glass.extraLarge | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.47 | 0.16 | light/flat |
| 466 | button.bordered.regular | edge.bottom.rim | -16.9 | -16.3 | -0.6 | 0.15 | dark/picture |
| 467 | button.bordered.regular | edge.top.rim | -15.2 | -14.6 | -0.6 | 0.15 | dark/picture |
| 468 | button.plain.extraLarge | edge.top.rim | -34.8 | -34.2 | -0.6 | 0.15 | dark/picture |
| 469 | textfield.roundedBorder | edge.top.rim | 0.8 | 1.4 | -0.6 | 0.15 | dark/picture |
| 470 | textfield.automatic | edge.top.rim | 1 | 1.6 | -0.6 | 0.15 | dark/picture |
| 471 | searchfield | edge.top.rim | 0.4 | 1 | -0.6 | 0.15 | dark/picture |
| 472 | glass.clear.rect | shadow.depth | -0.3 | 0 | -0.3 | 0.15 | light/picture |
| 473 | button.glass.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.28 | 0.14 | light/flat |
| 474 | button.glass.destructive.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.28 | 0.14 | light/flat |
| 475 | button.glass.disabled.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.27 | 0.14 | light/flat |
| 476 | button.glassProminent.disabled.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.28 | 0.14 | light/flat |
| 477 | picker.menu.disabled | body.deltaE | (108, 108, 108) | (107, 107, 107) | 0.29 | 0.14 | light/flat |
| 478 | glass.regular.capsule | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.43 | 0.14 | light/picture |
| 479 | textfield.roundedBorder.placeholder | edge.top.outline | 1.1 | 1.9 | -0.8 | 0.13 | dark/picture |
| 480 | glass.clear.capsule | sharp | 0.282 | 0.269 | 0.013 | 0.13 | light/picture |
| 481 | button.glass.extraLarge | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.23 | 0.12 | light/flat |
| 482 | button.bordered.regular | edge.bottom.outline | -17 | -16.3 | -0.7 | 0.12 | dark/picture |
| 483 | button.borderedProminent.large | edge.bottom.outline | 0.7 | -0 | 0.7 | 0.12 | light/picture |
| 484 | button.glass.destructive.extraLarge | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.23 | 0.12 | light/flat |
| 485 | button.glass.disabled.extraLarge | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.23 | 0.12 | light/flat |
| 486 | button.glassProminent.disabled.extraLarge | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.24 | 0.12 | light/flat |
| 487 | textfield.roundedBorder.placeholder | edge.bottom.rim | 0.8 | 1.3 | -0.5 | 0.12 | dark/picture |
| 488 | textfield.roundedBorder.placeholder | edge.bottom.outline | -47.1 | -47.8 | 0.7 | 0.12 | light/picture |
| 489 | button.glass.cjk | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.24 | 0.12 | light/flat |
| 490 | form.grouped | body.deltaE | (141, 141, 141) | (142, 142, 142) | 0.25 | 0.12 | dark/flat |
| 491 | button.glass.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.19 | 0.1 | light/flat |
| 492 | button.bordered.regular | edge.top.outline | -15.2 | -14.6 | -0.6 | 0.1 | dark/picture |
| 493 | button.borderedProminent.large | edge.top.outline | 0.6 | -0 | 0.6 | 0.1 | light/picture |
| 494 | button.glassProminent.disabled.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.19 | 0.1 | light/flat |
| 495 | button.plain.large | edge.bottom.rim | -3.6 | -4 | 0.4 | 0.1 | dark/picture |
| 496 | textfield.roundedBorder | edge.bottom.rim | 0.7 | 1.1 | -0.4 | 0.1 | dark/picture |
| 497 | textfield.roundedBorder | edge.top.outline | 0.8 | 1.4 | -0.6 | 0.1 | dark/picture |
| 498 | button.glass.destructive.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.18 | 0.09 | light/flat |
| 499 | button.glass.disabled.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.18 | 0.09 | light/flat |
| 500 | glass.clear.rect | bend.top.pull | 24.2 | 24.43 | -0.23 | 0.08 | light/picture |
| 501 | alert | body.deltaE | (214, 214, 214) | (213, 213, 213) | 0.16 | 0.08 | light/flat/alert |
| 502 | button.plain.extraLarge | edge.bottom.rim | -3.2 | -3.5 | 0.3 | 0.07 | dark/picture |
| 503 | textfield.automatic | edge.bottom.rim | 0.4 | 0.7 | -0.3 | 0.07 | dark/picture |
| 504 | textfield.cjk | edge.top.rim | 0.5 | 0.8 | -0.3 | 0.07 | dark/picture |
| 505 | picker.menu.disabled | ink.stroke | 1 | 0.991 | 0.009 | 0.06 | light/picture |
| 506 | glass.clear.capsule | bend.bottom.pull | 9.45 | 9.63 | -0.18 | 0.06 | light/picture |
| 507 | button.bordered.regular | shadow.depth | -0.1 | 0 | -0.1 | 0.05 | light/picture |
| 508 | button.borderedProminent.large | shadow.depth | -0.1 | 0 | -0.1 | 0.05 | light/picture |
| 509 | textfield.roundedBorder | edge.bottom.outline | 0.7 | 1 | -0.3 | 0.05 | dark/picture |
| 510 | sheet | shadow.depth | -2.4 | -2.5 | 0.1 | 0.05 | dark/picture/sheet |
| 511 | alert | shadow.depth | -2.3 | -2.4 | 0.1 | 0.05 | light/picture/alert |
| 512 | searchfield | edge.bottom.rim | -0.1 | -0.2 | 0.1 | 0.03 | light/picture |
| 513 | textfield.cjk | edge.bottom.rim | 0.5 | 0.6 | -0.1 | 0.03 | dark/picture |
| 514 | glass.clear.rect | bend.bottom.pull | 23.95 | 24 | -0.05 | 0.02 | light/picture |
| 515 | glass.clear.capsule | bend.top.pull | 9.83 | 9.78 | 0.05 | 0.02 | light/picture |
| 516 | searchfield | body.deltaE | (40, 40, 40) | (40, 40, 40) | 0.01 | 0.01 | dark/flat |
| 517 | glass.clear.capsule | body.deltaE | (155, 155, 155) | (155, 155, 155) | 0.02 | 0.01 | light/flat |
| 518 | button.glass.regular | width | 67 | 67 | 0 | 0 | light/flat |
| 519 | button.glass.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 520 | button.glass.large | height | 30 | 30 | 0 | 0 | light/flat |
| 521 | button.glass.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 522 | button.glass.large | width | 71 | 71 | 0 | 0 | light/flat |
| 523 | button.glass.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 524 | button.glass.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 525 | button.glass.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 526 | button.glass.extraLarge | width | 79 | 79 | 0 | 0 | light/flat |
| 527 | button.glass.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 528 | button.glassProminent.regular | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 529 | button.glassProminent.regular | ink.width | 39 | 39 | 0 | 0 | light/flat |
| 530 | button.glassProminent.regular | ink.left | 14 | 14 | 0 | 0 | light/flat |
| 531 | button.glassProminent.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 532 | button.glassProminent.large | height | 30 | 30 | 0 | 0 | light/flat |
| 533 | button.glassProminent.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 534 | button.glassProminent.large | ink.width | 39 | 39 | 0 | 0 | light/flat |
| 535 | button.glassProminent.large | ink.left | 16 | 16 | 0 | 0 | light/flat |
| 536 | button.glassProminent.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 537 | button.glassProminent.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 538 | button.glassProminent.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 539 | button.glassProminent.extraLarge | ink.width | 39 | 39 | 0 | 0 | light/flat |
| 540 | button.glassProminent.extraLarge | ink.left | 20 | 20 | 0 | 0 | light/flat |
| 541 | button.glassProminent.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 542 | button.bordered.regular | height | 24 | 24 | 0 | 0 | light/flat |
| 543 | button.bordered.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 544 | button.bordered.regular | ink.left | 13 | 13 | 0 | 0 | light/flat |
| 545 | button.bordered.regular | width | 65 | 65 | 0 | 0 | light/flat |
| 546 | button.bordered.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 547 | button.bordered.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 548 | button.bordered.regular | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 549 | button.bordered.large | height | 28 | 28 | 0 | 0 | light/flat |
| 550 | button.bordered.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 551 | button.bordered.large | ink.left | 15 | 15 | 0 | 0 | light/flat |
| 552 | button.bordered.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 553 | button.bordered.large | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 554 | button.bordered.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 555 | button.bordered.large | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 556 | button.bordered.extraLarge | height | 36 | 36 | 0 | 0 | light/flat |
| 557 | button.bordered.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 558 | button.bordered.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 559 | button.bordered.extraLarge | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 560 | button.borderedProminent.regular | edge.bottom.rim | -0 | -0 | 0 | 0 | light/flat |
| 561 | button.borderedProminent.regular | height | 24 | 24 | 0 | 0 | light/flat |
| 562 | button.borderedProminent.regular | edge.top.rim | -0 | -0 | 0 | 0 | light/flat |
| 563 | button.borderedProminent.regular | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 564 | button.borderedProminent.regular | ink.left | 13 | 13 | 0 | 0 | light/flat |
| 565 | button.borderedProminent.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 566 | button.borderedProminent.regular | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 567 | button.borderedProminent.regular | edge.bottom.outline | -0 | -0 | 0 | 0 | light/flat |
| 568 | button.borderedProminent.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 569 | button.borderedProminent.regular | edge.top.outline | -0 | -0 | 0 | 0 | light/flat |
| 570 | button.borderedProminent.regular | body.deltaE | (0, 122, 255) | (0, 122, 255) | 0 | 0 | light/flat |
| 571 | button.borderedProminent.large | edge.bottom.rim | -0 | -0 | 0 | 0 | light/flat |
| 572 | button.borderedProminent.large | height | 28 | 28 | 0 | 0 | light/flat |
| 573 | button.borderedProminent.large | edge.top.rim | -0 | -0 | 0 | 0 | light/flat |
| 574 | button.borderedProminent.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 575 | button.borderedProminent.large | ink.left | 15 | 15 | 0 | 0 | light/flat |
| 576 | button.borderedProminent.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 577 | button.borderedProminent.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 578 | button.borderedProminent.large | body.deltaE | (0, 122, 255) | (0, 122, 255) | 0 | 0 | light/flat |
| 579 | button.borderedProminent.extraLarge | edge.bottom.rim | -0 | 0 | -0 | 0 | light/flat |
| 580 | button.borderedProminent.extraLarge | height | 36 | 36 | 0 | 0 | light/flat |
| 581 | button.borderedProminent.extraLarge | edge.top.rim | -0 | 0 | -0 | 0 | light/flat |
| 582 | button.borderedProminent.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 583 | button.borderedProminent.extraLarge | ink.left | 19 | 19 | 0 | 0 | light/flat |
| 584 | button.borderedProminent.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 585 | button.borderedProminent.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 586 | button.borderedProminent.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 587 | button.borderedProminent.extraLarge | body.deltaE | (0, 122, 255) | (0, 122, 255) | 0 | 0 | light/flat |
| 588 | button.plain.regular | height | 11 | 11 | 0 | 0 | light/flat |
| 589 | button.plain.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 590 | button.plain.regular | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 591 | button.plain.regular | ink.baseline | 4.5 | 4.5 | 0 | 0 | light/flat |
| 592 | button.plain.large | height | 11 | 11 | 0 | 0 | light/flat |
| 593 | button.plain.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 594 | button.plain.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 595 | button.plain.large | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 596 | button.plain.large | ink.baseline | 4.5 | 4.5 | 0 | 0 | light/flat |
| 597 | button.plain.extraLarge | height | 11 | 11 | 0 | 0 | light/flat |
| 598 | button.plain.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 599 | button.plain.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 600 | button.plain.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 601 | button.plain.extraLarge | ink.baseline | 4.5 | 4.5 | 0 | 0 | light/flat |
| 602 | button.glass.destructive.regular | width | 67 | 67 | 0 | 0 | light/flat |
| 603 | button.glass.destructive.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 604 | button.glass.destructive.large | height | 30 | 30 | 0 | 0 | light/flat |
| 605 | button.glass.destructive.large | width | 71 | 71 | 0 | 0 | light/flat |
| 606 | button.glass.destructive.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 607 | button.glass.destructive.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 608 | button.glass.destructive.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 609 | button.glass.destructive.extraLarge | width | 79 | 79 | 0 | 0 | light/flat |
| 610 | button.glass.destructive.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 611 | button.glass.disabled.regular | width | 67 | 67 | 0 | 0 | light/flat |
| 612 | button.glass.disabled.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 613 | button.glass.disabled.large | height | 30 | 30 | 0 | 0 | light/flat |
| 614 | button.glass.disabled.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 615 | button.glass.disabled.large | width | 71 | 71 | 0 | 0 | light/flat |
| 616 | button.glass.disabled.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 617 | button.glass.disabled.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 618 | button.glass.disabled.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 619 | button.glass.disabled.extraLarge | width | 79 | 79 | 0 | 0 | light/flat |
| 620 | button.glass.disabled.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 621 | button.glassProminent.disabled.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 622 | button.glassProminent.disabled.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 623 | button.glassProminent.disabled.large | height | 30 | 30 | 0 | 0 | light/flat |
| 624 | button.glassProminent.disabled.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 625 | button.glassProminent.disabled.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 626 | button.glassProminent.disabled.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 627 | button.glassProminent.disabled.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 628 | button.glassProminent.disabled.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 629 | button.plain.large | edge.top.outline | 0 | 0 | 0 | 0 | dark/picture |
| 630 | button.plain.extraLarge | edge.top.outline | 0 | 0 | 0 | 0 | dark/picture |
| 631 | stepper | height | 24 | 24 | 0 | 0 | light/flat |
| 632 | stepper | body.deltaE | (115, 115, 115) | (115, 115, 115) | 0 | 0 | light/flat |
| 633 | picker.menu | height | 24 | 24 | 0 | 0 | light/flat |
| 634 | picker.menu | width | 100 | 100 | 0 | 0 | light/flat |
| 635 | picker.menu | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 636 | picker.menu | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 637 | picker.menu | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 638 | picker.menu.disabled | shadow.reach | 4 | 4 | 0 | 0 | light/flat |
| 639 | picker.menu.disabled | shadow.depth | -5 | -5 | 0 | 0 | light/flat |
| 640 | textfield.roundedBorder | height | 26 | 26 | 0 | 0 | light/flat |
| 641 | textfield.roundedBorder | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 642 | textfield.roundedBorder | ink.width | 25 | 25 | 0 | 0 | light/flat |
| 643 | textfield.roundedBorder | ink.left | 7 | 7 | 0 | 0 | light/flat |
| 644 | textfield.roundedBorder | width | 202 | 202 | 0 | 0 | light/flat |
| 645 | textfield.roundedBorder | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 646 | textfield.roundedBorder | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 647 | textfield.roundedBorder | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 648 | textfield.roundedBorder | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 649 | textfield.roundedBorder.placeholder | height | 26 | 26 | 0 | 0 | light/flat |
| 650 | textfield.roundedBorder.placeholder | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 651 | textfield.roundedBorder.placeholder | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 652 | textfield.roundedBorder.placeholder | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 653 | textfield.roundedBorder.placeholder | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 654 | textfield.roundedBorder.placeholder | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 655 | textfield.automatic | height | 26 | 26 | 0 | 0 | light/flat |
| 656 | textfield.automatic | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 657 | textfield.automatic | ink.width | 25 | 25 | 0 | 0 | light/flat |
| 658 | textfield.automatic | ink.left | 7 | 7 | 0 | 0 | light/flat |
| 659 | textfield.automatic | width | 202 | 202 | 0 | 0 | light/flat |
| 660 | textfield.automatic | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 661 | textfield.automatic | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 662 | textfield.automatic | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 663 | textfield.automatic | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 664 | searchfield | height | 26 | 26 | 0 | 0 | light/flat |
| 665 | searchfield | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 666 | searchfield | ink.left | 8 | 8 | 0 | 0 | light/flat |
| 667 | searchfield | width | 202 | 202 | 0 | 0 | light/flat |
| 668 | searchfield | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 669 | searchfield | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 670 | searchfield | ink.baseline | 7 | 7 | 0 | 0 | light/flat |
| 671 | disclosure.closed | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 672 | disclosure.closed | width | 51 | 51 | 0 | 0 | light/flat |
| 673 | button.glass.cjk | height | 30 | 30 | 0 | 0 | light/flat |
| 674 | button.glass.cjk | ink.left | 16 | 16 | 0 | 0 | light/flat |
| 675 | textfield.cjk | height | 26 | 26 | 0 | 0 | light/flat |
| 676 | textfield.cjk | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 677 | textfield.cjk | ink.width | 64 | 64 | 0 | 0 | light/flat |
| 678 | textfield.cjk | ink.left | 7 | 7 | 0 | 0 | light/flat |
| 679 | textfield.cjk | width | 202 | 202 | 0 | 0 | light/flat |
| 680 | textfield.cjk | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 681 | textfield.cjk | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 682 | textfield.cjk | ink.baseline | 7 | 7 | 0 | 0 | light/flat |
| 683 | textfield.cjk | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 684 | picker.menu.disabled | ink.height | 14 | 14 | 0 | 0 | light/picture |
| 685 | picker.menu.disabled | ink.width | 92 | 92 | 0 | 0 | light/picture |
| 686 | picker.menu.disabled | ink.left | 4 | 4 | 0 | 0 | light/picture |
| 687 | picker.menu.disabled | ink.baseline | 7 | 7 | 0 | 0 | light/picture |
| 688 | glass.regular.rect | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 689 | glass.regular.rect | ink.width | 45 | 45 | 0 | 0 | light/flat |
| 690 | glass.clear.rect | height | 100 | 100 | 0 | 0 | light/flat |
| 691 | glass.clear.rect | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 692 | glass.clear.rect | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 693 | glass.clear.rect | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 694 | glass.clear.rect | body.deltaE | (155, 155, 155) | (155, 155, 155) | 0 | 0 | light/flat |
| 695 | glass.regular.capsule | height | 46 | 46 | 0 | 0 | light/flat |
| 696 | glass.regular.capsule | width | 162 | 162 | 0 | 0 | light/flat |
| 697 | glass.clear.capsule | height | 44 | 44 | 0 | 0 | light/flat |
| 698 | glass.clear.capsule | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 699 | glass.clear.capsule | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 700 | glass.regular.circle | height | 66 | 66 | 0 | 0 | light/flat |
| 701 | glass.regular.circle | width | 66 | 66 | 0 | 0 | light/flat |
| 702 | glass.clear.rect | bend.top.reach | 15.5 | 15.5 | 0 | 0 | light/picture |
| 703 | glass.clear.rect | bend.bottom.reach | 15.5 | 15.5 | 0 | 0 | light/picture |
| 704 | glass.clear.capsule | bend.top.reach | 10.5 | 10.5 | 0 | 0 | light/picture |
| 705 | glass.clear.capsule | bend.bottom.reach | 10.5 | 10.5 | 0 | 0 | light/picture |
| 706 | sidebar | height | 720 | 720 | 0 | 0 | light/flat |
| 707 | sidebar | width | 220 | 220 | 0 | 0 | light/flat |
| 708 | toolbar.group | height | 52 | 52 | 0 | 0 | light/flat |
| 709 | toolbar.group | width | 460 | 460 | 0 | 0 | light/flat |
| 710 | sheet | height | 120 | 120 | 0 | 0 | light/flat/sheet |
| 711 | sheet | width | 360 | 360 | 0 | 0 | light/flat/sheet |
| 712 | sheet | shadow.reach | 0 | 0 | 0 | 0 | light/flat/sheet |
| 713 | alert | height | 122 | 122 | 0 | 0 | light/flat/alert |
| 714 | alert | width | 260 | 260 | 0 | 0 | light/flat/alert |
| 715 | alert | shadow.reach | 0 | 0 | 0 | 0 | light/flat/alert |
| 716 | menu | height | 141 | 141 | 0 | 0 | light/flat/menu |
| 717 | menu | scrim | 0 | 0 | 0 | 0 | light/flat/menu |
| 718 | menu | width | 173 | 173 | 0 | 0 | light/flat/menu |
| 719 | press.button.glass | height | 30 | 30 | 0 | 0 | light/flat |
| 720 | press.button.glass | width | 71 | 71 | 0 | 0 | light/flat |
| 721 | press.button.glass | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 722 | press.button.glassProminent | height | 30 | 30 | 0 | 0 | light/flat |
| 723 | press.button.glassProminent | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 724 | press.button.glassProminent | ink.width | 39 | 39 | 0 | 0 | light/flat |
| 725 | press.button.glassProminent | ink.left | 16 | 16 | 0 | 0 | light/flat |
| 726 | press.button.glassProminent | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 727 | press.slider | width | 220 | 220 | 0 | 0 | light/flat |
| 728 | press.slider [drag.slider] | width | 220 | 220 | 0 | 0 | light/flat/drag.slider |

## Per slot (flat backdrop)

| slot | theme | box N / W | radius N / W | ink h N / W | stroke N / W | body N / W (ΔE) | edge top rows 0–3 N / W | shadow N / W | opacity N / W |
|---|---|---|---|---|---|---|---|---|---|
| button.glass.mini | light | 48×15 / – | 4.51 / – | 7 / – | 0.977 / – | – | (-88, 22, 4, 1) / – | -1 / – | – / – |
| button.glass.small | light | 57×22 / – | 4.83 / – | 8 / – | 1.095 / – | – | (-87, 22, 5, 2) / – | -1 / – | – / – |
| button.glass.regular | light | 67×26 / 67×26 | 5.39 / 5.71 | 10 / 10 | 1.272 / 1.141 | (196, 196, 196) / (195, 195, 195) (0.28) | (-87, 23, 5, 2) / (-86, 21, 2, 0) | -1 / -2 | – / – |
| button.glass.large | light | 71×30 / 71×30 | 14.16 / 14.24 | 10 / 10 | 1.27 / 1.141 | (196, 196, 196) / (195, 195, 195) (0.19) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / -2 | – / – |
| button.glass.extraLarge | light | 79×38 / 79×38 | 17.8 / 17.4 | 10 / 10 | 1.266 / 1.141 | (196, 196, 196) / (195, 195, 195) (0.23) | (-86, 18, 6, 2) / (-86, 21, 2, -0) | -1 / -2 | – / – |
| button.glassProminent.mini | light | 48×15 / – | 3.74 / – | 7 / – | 0.886 / – | – | (-20, 25, 4, 1) / – | -1 / – | – / – |
| button.glassProminent.small | light | 57×22 / – | 4.83 / – | 8 / – | 0.876 / – | – | (-19, 26, 5, 2) / – | -1 / – | – / – |
| button.glassProminent.regular | light | 67×26 / 66×26 | 5.29 / 5.29 | 10 / 10 | 1.011 / 1.141 | (0, 119, 240) / (0, 125, 248) (2.28) | (-19, 27, 6, 3) / (-24, 26, 7, 4) | -1 / -2 | – / – |
| button.glassProminent.large | light | 71×30 / 70×30 | 13.69 / 13.91 | 10 / 10 | 1.013 / 1.141 | (0, 118, 240) / (0, 124, 248) (2.38) | (-18, 26, 6, 4) / (-24, 26, 7, 4) | -1 / -2 | – / – |
| button.glassProminent.extraLarge | light | 79×38 / 78×38 | 17.67 / 16.93 | 10 / 10 | 1.011 / 1.141 | (0, 118, 239) / (0, 124, 248) (2.41) | (-18, 25, 6, 4) / (-23, 26, 7, 4) | -1 / -2 | – / – |
| button.bordered.mini | light | 46×13 / – | 4.57 / – | 7 / – | 0.882 / – | – | (0, 0, 0, -3) / – | 0 / – | – / – |
| button.bordered.small | light | 55×20 / – | 5.29 / – | 8 / – | 0.887 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.bordered.regular | light | 65×24 / 65×24 | 6.11 / 7.16 | 9 / 9 | 1.051 / 1.155 | (120, 120, 120) / (120, 120, 120) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.bordered.large | light | 69×28 / 69×28 | 14.48 / 14.32 | 9 / 9 | 1.051 / 1.155 | (120, 120, 120) / (120, 120, 120) (0) | (0, 0, 0, 0) / (-0, -0, -0, -0) | 0 / 0 | – / – |
| button.bordered.extraLarge | light | 77×36 / 77×36 | 18.69 / 17.83 | 9 / 9 | 1.051 / 1.155 | (120, 120, 120) / (120, 120, 120) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.mini | light | 46×13 / – | 2.16 / – | 7 / – | 1.1 / – | – | (-0, -0, -0, 11) / – | 0 / – | – / – |
| button.borderedProminent.small | light | 55×20 / – | 3.4 / – | 8 / – | 1.266 / – | – | (-0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.regular | light | 65×24 / 66×24 | 3.74 / 4.83 | 10 / 10 | 1.51 / 1.482 | (0, 122, 255) / (0, 122, 255) (0) | (-0, -0, -0, -0) / (-0, -0, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.large | light | 69×28 / 70×28 | 12.02 / 12.49 | 10 / 10 | 1.51 / 1.482 | (0, 122, 255) / (0, 122, 255) (0) | (0, -0, -0, -0) / (-0, -0, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | light | 77×36 / 78×36 | 16.01 / 15.49 | 10 / 10 | 1.51 / 1.482 | (0, 122, 255) / (0, 122, 255) (0) | (1, -0, -0, -0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | light | 29×7 / – | – / – | 7 / – | 1.293 / – | – | (nan, nan, nan, nan) / – | -0.6 / – | – / – |
| button.plain.small | light | 34×8 / – | – / – | 8 / – | 1.93 / – | – | (nan, nan, nan, nan) / – | -0.9 / – | – / – |
| button.plain.regular | light | 39×11 / 40×11 | – / – | 9 / 9 | 1.49 / 1.512 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.plain.large | light | 39×11 / 40×11 | – / – | 9 / 9 | 1.49 / 1.512 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.plain.extraLarge | light | 39×11 / 40×11 | – / – | 9 / 9 | 1.49 / 1.512 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.glass.destructive.mini | light | 48×15 / – | 4.51 / – | 7 / – | 0.977 / – | – | (-88, 22, 4, 1) / – | -1 / – | – / – |
| button.glass.destructive.small | light | 57×22 / – | 4.83 / – | 8 / – | 1.095 / – | – | (-87, 22, 5, 2) / – | -1 / – | – / – |
| button.glass.destructive.regular | light | 67×26 / 67×26 | 5.39 / 5.71 | 10 / 10 | 1.272 / 1.145 | (196, 196, 196) / (195, 195, 195) (0.28) | (-87, 23, 5, 2) / (-86, 21, 2, 0) | -1 / -2 | – / – |
| button.glass.destructive.large | light | 71×30 / 71×30 | 14.16 / 14.24 | 10 / 10 | 1.27 / 1.145 | (196, 196, 196) / (195, 195, 195) (0.18) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / -2 | – / – |
| button.glass.destructive.extraLarge | light | 79×38 / 79×38 | 17.8 / 17.4 | 10 / 10 | 1.266 / 1.145 | (196, 196, 196) / (195, 195, 195) (0.23) | (-86, 18, 6, 2) / (-86, 21, 2, -0) | -1 / -2 | – / – |
| button.glass.disabled.mini | light | 48×15 / – | 4.51 / – | 6 / – | 0.891 / – | – | (-88, 22, 4, 1) / – | -1 / – | 0.876 / – |
| button.glass.disabled.small | light | 57×22 / – | 4.83 / – | 8 / – | 0.96 / – | – | (-86, 23, 6, 3) / – | -1 / – | 0.887 / – |
| button.glass.disabled.regular | light | 67×26 / 67×26 | 5.39 / 5.71 | 9 / 9 | 1.086 / 1.135 | (196, 196, 196) / (195, 195, 195) (0.27) | (-87, 23, 5, 2) / (-86, 21, 2, 0) | -1 / -2 | 0.896 / 0.917 |
| button.glass.disabled.large | light | 71×30 / 71×30 | 14.16 / 14.24 | 9 / 9 | 1.088 / 1.135 | (196, 196, 196) / (195, 195, 195) (0.18) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / -2 | 0.908 / 0.926 |
| button.glass.disabled.extraLarge | light | 79×38 / 79×38 | 17.8 / 17.4 | 9 / 9 | 1.071 / 1.135 | (196, 196, 196) / (195, 195, 195) (0.23) | (-86, 18, 6, 2) / (-86, 21, 2, -0) | -1 / -2 | 0.935 / 0.948 |
| button.glassProminent.disabled.mini | light | 48×15 / – | 4.51 / – | 6 / – | 0.891 / – | – | (-88, 22, 4, 1) / – | -1 / – | 0.442 / – |
| button.glassProminent.disabled.small | light | 57×22 / – | 4.83 / – | 8 / – | 0.96 / – | – | (-86, 23, 6, 3) / – | -1 / – | 0.462 / – |
| button.glassProminent.disabled.regular | light | 67×26 / 66×26 | 5.39 / 5.71 | 9 / 9 | 1.086 / 0.928 | (196, 196, 196) / (195, 195, 195) (0.28) | (-87, 23, 5, 2) / (-85, 22, 3, 1) | -1 / -2 | 0.466 / 0.471 |
| button.glassProminent.disabled.large | light | 71×30 / 70×30 | 14.16 / 14.24 | 9 / 9 | 1.088 / 0.928 | (196, 196, 196) / (195, 195, 195) (0.19) | (-86, 21, 5, 2) / (-85, 22, 2, 1) | -1 / -2 | 0.465 / 0.471 |
| button.glassProminent.disabled.extraLarge | light | 79×38 / 78×38 | 17.8 / 17.4 | 9 / 9 | 1.071 / 0.928 | (196, 196, 196) / (195, 195, 195) (0.24) | (-86, 18, 6, 2) / (-86, 22, 2, 0) | -1 / -2 | 0.48 / 0.484 |
| button.glass.mini | dark | 48×15 / – | 5.06 / – | 7 / – | 1.002 / – | – | (0, 28, 5, 2) / – | -1 / – | – / – |
| button.glass.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.148 / – | – | (0, 30, 6, 4) / – | -1 / – | – / – |
| button.glass.regular | dark | 67×26 / 67×24 | 7.93 / 4.03 | 10 / 10 | 1.318 / 1.288 | (137, 137, 137) / (137, 137, 137) (0.11) | (0, 30, 7, 4) / (30, 6, 4, 3) | -1 / -2 | – / – |
| button.glass.large | dark | 71×28 / 71×28 | 12.49 / 12.77 | 10 / 10 | 1.319 / 1.288 | (137, 137, 137) / (137, 137, 137) (0.12) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| button.glass.extraLarge | dark | 79×36 / 79×36 | 16.3 / 15.9 | 10 / 10 | 1.319 / 1.288 | (137, 137, 137) / (137, 137, 137) (0.03) | (28, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| button.glassProminent.mini | dark | 48×15 / – | 5.06 / – | 7 / – | 0.92 / – | – | (0, 23, 3, 1) / – | -1 / – | – / – |
| button.glassProminent.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.064 / – | – | (0, 24, 4, 2) / – | -1 / – | – / – |
| button.glassProminent.regular | dark | 67×26 / 66×24 | 7.93 / 3.74 | 10 / 10 | 1.242 / 1.141 | (0, 142, 255) / (0, 144, 255) (0.94) | (0, 24, 5, 2) / (23, 6, 3, 2) | -1 / -2 | – / – |
| button.glassProminent.large | dark | 71×28 / 70×28 | 12.21 / 12.59 | 10 / 10 | 1.241 / 1.141 | (0, 142, 255) / (0, 144, 255) (1.06) | (24, 5, 3, 2) / (23, 6, 3, 2) | -1 / -2 | – / – |
| button.glassProminent.extraLarge | dark | 79×36 / 78×36 | 16.23 / 15.72 | 10 / 10 | 1.241 / 1.141 | (0, 141, 255) / (0, 144, 255) (1.06) | (23, 6, 3, 2) / (23, 6, 4, 2) | -1 / -2 | – / – |
| button.bordered.mini | dark | 46×13 / – | 3.74 / – | 7 / – | 0.996 / – | – | (0, 0, 0, 6) / – | 0 / – | – / – |
| button.bordered.small | dark | 55×20 / – | 5.29 / – | 8 / – | 1.157 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.bordered.regular | dark | 65×24 / 65×24 | 6.11 / 6.11 | 10 / 10 | 1.311 / 1.28 | (139, 139, 139) / (139, 139, 139) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.bordered.large | dark | 69×28 / 69×28 | 14.48 / 13.99 | 10 / 10 | 1.311 / 1.28 | (139, 139, 139) / (139, 139, 139) (0) | (-0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.bordered.extraLarge | dark | 77×36 / 77×36 | 18.19 / 17.13 | 10 / 10 | 1.311 / 1.28 | (139, 139, 139) / (139, 139, 139) (0) | (-1, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.mini | dark | 46×13 / – | 2.16 / – | 7 / – | 1.1 / – | – | (-0, -0, -0, 11) / – | 0 / – | – / – |
| button.borderedProminent.small | dark | 55×20 / – | 3.4 / – | 8 / – | 1.266 / – | – | (-0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.regular | dark | 65×24 / 66×24 | 3.74 / 4.83 | 10 / 10 | 1.51 / 1.482 | (0, 122, 255) / (0, 122, 255) (0) | (-0, -0, -0, -0) / (-0, -0, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.large | dark | 69×28 / 70×28 | 12.02 / 12.49 | 10 / 10 | 1.51 / 1.482 | (0, 122, 255) / (0, 122, 255) (0) | (0, -0, -0, -0) / (-0, -0, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | dark | 77×36 / 78×36 | 16.01 / 15.49 | 10 / 10 | 1.51 / 1.482 | (0, 122, 255) / (0, 122, 255) (0) | (1, -0, -0, -0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | dark | 29×7 / – | – / – | 7 / – | 1.392 / – | – | (nan, nan, nan, nan) / – | 0 / – | – / – |
| button.plain.small | dark | 34×8 / – | 2.61 / – | 4 / – | 1.353 / – | – | (-14, 10, 38, 16) / – | 0 / – | – / – |
| button.plain.regular | dark | 39×11 / 40×11 | – / – | 10 / 10 | 1.822 / 2.475 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.plain.large | dark | 39×11 / 40×11 | – / – | 10 / 10 | 1.822 / 2.475 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.plain.extraLarge | dark | 39×11 / 40×11 | – / – | 10 / 10 | 1.822 / 2.475 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.glass.destructive.mini | dark | 48×15 / – | 5.06 / – | 7 / – | 1.002 / – | – | (0, 28, 5, 2) / – | -1 / – | – / – |
| button.glass.destructive.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.148 / – | – | (0, 30, 6, 4) / – | -1 / – | – / – |
| button.glass.destructive.regular | dark | 67×26 / 67×24 | 7.93 / 4.03 | 10 / 10 | 1.318 / 1.219 | (137, 137, 137) / (137, 137, 137) (0.11) | (0, 30, 7, 4) / (30, 6, 4, 3) | -1 / -2 | – / – |
| button.glass.destructive.large | dark | 71×28 / 71×28 | 12.49 / 12.77 | 10 / 10 | 1.319 / 1.219 | (137, 137, 137) / (137, 137, 137) (0.12) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| button.glass.destructive.extraLarge | dark | 79×36 / 79×36 | 16.3 / 15.9 | 10 / 10 | 1.319 / 1.219 | (137, 137, 137) / (137, 137, 137) (0.03) | (28, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| button.glass.disabled.mini | dark | 48×15 / – | 5.06 / – | 6 / – | 0.915 / – | – | (0, 23, -0, -3) / – | -1 / – | 0.715 / – |
| button.glass.disabled.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.002 / – | – | (0, 28, 5, 2) / – | -1 / – | 0.726 / – |
| button.glass.disabled.regular | dark | 67×26 / 67×24 | 7.93 / 4.03 | 9 / 9 | 1.124 / 1.239 | (137, 137, 137) / (137, 137, 137) (0.12) | (0, 29, 6, 3) / (30, 6, 4, 3) | -1 / -2 | 0.72 / 0.725 |
| button.glass.disabled.large | dark | 71×28 / 71×28 | 12.49 / 12.77 | 9 / 9 | 1.118 / 1.239 | (137, 137, 137) / (137, 137, 137) (0.11) | (29, 7, 4, 1) / (30, 6, 4, 3) | -1 / -2 | 0.731 / 0.736 |
| button.glass.disabled.extraLarge | dark | 79×36 / 79×36 | 16.3 / 15.9 | 9 / 9 | 1.159 / 1.239 | (137, 137, 137) / (137, 137, 137) (0.03) | (28, 7, 4, 2) / (30, 6, 4, 3) | -1 / -2 | 0.776 / 0.779 |
| button.glassProminent.disabled.mini | dark | 48×15 / – | 5.06 / – | 6 / – | 0.915 / – | – | (0, 23, -0, -3) / – | -1 / – | 0.178 / – |
| button.glassProminent.disabled.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.002 / – | – | (0, 28, 5, 2) / – | -1 / – | 0.151 / – |
| button.glassProminent.disabled.regular | dark | 67×26 / 66×24 | 7.93 / 4.03 | 9 / 9 | 1.124 / 1.029 | (137, 137, 137) / (137, 137, 137) (0.13) | (0, 29, 6, 3) / (28, 4, 2, 1) | -1 / -2 | 0.145 / 0.14 |
| button.glassProminent.disabled.large | dark | 71×28 / 70×28 | 12.49 / 12.77 | 9 / 9 | 1.118 / 1.029 | (137, 137, 137) / (137, 137, 137) (0.13) | (29, 7, 4, 1) / (29, 5, 3, 2) | -1 / -2 | 0.132 / 0.13 |
| button.glassProminent.disabled.extraLarge | dark | 79×36 / 78×36 | 16.3 / 15.9 | 9 / 9 | 1.159 / 1.029 | (137, 137, 137) / (137, 137, 137) (0.04) | (28, 7, 4, 2) / (29, 5, 3, 2) | -1 / -2 | 0.118 / 0.116 |
| toggle.switch.off | light | 54×25 / 54×24 | 12.15 / 10.85 | 17 / 16 | 6.212 / 6.299 | (255, 255, 255) / (255, 255, 255) (0) | (-140, -141, -75, -59) / (-168, -168, -87, -72) | -3.4 / 0 | – / – |
| toggle.switch.on | light | 54×25 / 54×24 | 11.52 / 10.46 | 17 / 16 | 5.978 / 6.298 | (255, 255, 255) / (255, 255, 255) (0) | (-153, -154, -81, -64) / (-95, -95, -50, -41) | -3.5 / 0 | – / – |
| toggle.switch.disabled | light | 54×25 / 54×24 | 11.47 / 10.9 | 17 / 16 | 6.192 / 6.297 | (255, 255, 255) / (191, 191, 191) (14.38) | (-143, -144, -76, -60) / (-48, -48, -25, -20) | -3.5 / 0 | 0.812 / 0.498 |
| toggle.checkbox.off | light | 59×16 / 58×14 | – / – | 10 / 14 | 1.018 / 2.223 | – | (0, 0, -0, -18) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.on | light | 59×16 / 58×14 | – / – | 16 / 14 | 2.086 / 2.639 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.disabled | light | 59×16 / 58×14 | – / – | – / 14 | – / 2.157 | (108, 108, 108) / (96, 96, 96) (4.74) | (0, 0, 8, 4) / (0, 0, 13, -7) | 0 / 0 | 0.153 / 0.404 |
| stepper | light | 20×24 / 20×24 | 6.11 / 7.16 | 18 / 18 | 1.128 / 1.035 | (115, 115, 115) / (115, 115, 115) (0) | (4, 4, 4, -4) / (5, 5, 5, -7) | 0 / 0 | – / – |
| stepper.labelled | light | 82×24 / – | – / – | 19 / – | 1.044 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| slider | light | 220×19 / 220×26 | – / – | 16 / 20 | 6.946 / 8.178 | (117, 117, 117) / (109, 109, 109) (3.16) | (104, 116, 121, 132) / (12, 12, 124, 133) | -0.8 / -0.9 | – / – |
| slider.disabled | light | 220×18 / 220×20 | – / – | 16 / 20 | 8.591 / 9.038 | (117, 117, 117) / (118, 118, 118) (0.4) | (106, 118, 123, 134) / (63, 67, 70, 70) | -0.8 / -1.2 | 0.593 / 0.645 |
| picker.segmented | light | 180×24 / 140×24 | 6.11 / – | 16 / 24 | 4.853 / 1.769 | – | (-10, -10, -10, -11) / (114, 120, 124, 126) | 0 / -1.9 | – / – |
| picker.segmented.disabled | light | 180×24 / 139×24 | 6.11 / – | 16 / 24 | 12.578 / 1.329 | (110, 110, 110) / (104, 104, 107) (2.6) | (-1, -2, -2, -2) / (69, 71, 71, 71) | 0 / -1.9 | 0.672 / 0.415 |
| picker.menu | light | 100×24 / 100×24 | 6.11 / 7.16 | 12 / 12 | 0.993 / 1.046 | (120, 120, 120) / (120, 120, 120) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| picker.menu.disabled | light | 79×13 / 77×13 | – / – | – / – | – / – | (108, 108, 108) / (107, 107, 107) (0.29) | (10, -2, -4, -3) / (6, -2, -7, -4) | -5 / -5 | 0.658 / 0.693 |
| textfield.roundedBorder | light | 202×26 / 202×26 | 7.78 / 8 | 10 / 10 | 1.023 / 0.998 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | light | 202×26 / 202×26 | 7.78 / 8 | 10 / 10 | 1.044 / 1.028 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | light | 202×26 / 202×26 | 7.78 / 8 | 10 / 10 | 1.023 / 0.998 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| searchfield | light | 202×26 / 202×26 | 13.48 / 13.52 | 13 / 13 | 0.999 / 1.013 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| disclosure.closed | light | 51×11 / 51×11 | – / – | 10 / 10 | 1.457 / 1.357 | – | (-24, -76, -48, -62) / (-24, -74, -47, -62) | 0 / 0 | – / – |
| disclosure.open | light | 127×31 / 126×31 | – / – | 30 / 30 | 1.307 / 1.308 | – | (-45, -59, -68, -72) / (-44, -54, -58, -71) | 0 / 0 | – / – |
| button.glass.cjk | light | 82×30 / 80×30 | 14.16 / 14.24 | 13 / 12 | 1.282 / 1.202 | (196, 196, 196) / (195, 195, 195) (0.24) | (-87, 22, 5, 2) / (-86, 21, 2, -0) | -1 / -2 | – / – |
| textfield.cjk | light | 202×26 / 202×26 | 7.78 / 8 | 13 / 13 | 1.061 / 1.04 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| label.cjk | light | 108×14 / 108×14 | – / – | 13 / 14 | 1.316 / 1.242 | – | (0, -3, -30, -26) / (0, -8, -35, -37) | 0 / 0 | – / – |
| toggle.switch.off | dark | 53×25 / 54×24 | 13.32 / 10.9 | 17 / 16 | 7.851 / 6.299 | (239, 239, 239) / (255, 255, 255) (3.26) | (-101, -102, -53, -43) / (-96, -96, -50, -41) | -3.9 / 0 | – / – |
| toggle.switch.on | dark | 54×25 / 54×24 | 11.52 / 10.46 | 17 / 16 | 6.145 / 6.298 | (226, 237, 255) / (255, 255, 255) (8.98) | (-126, -126, -64, -52) / (-89, -89, -46, -38) | -3.9 / 0 | – / – |
| toggle.switch.disabled | dark | 54×25 / 54×24 | 11.52 / 10.9 | 17 / 16 | 6.206 / 6.297 | (230, 238, 250) / (191, 191, 191) (12.26) | (-117, -118, -60, -49) / (-44, -44, -23, -19) | -3.9 / 0 | 0.832 / 0.496 |
| toggle.checkbox.off | dark | 60×16 / 58×14 | – / – | 10 / 14 | 1.29 / 2.172 | – | (0, 0, 0, 38) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.on | dark | 60×16 / 58×14 | – / – | 16 / 14 | 2.964 / 2.63 | – | (0, 0, -3, 48) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.disabled | dark | 59×16 / 58×14 | – / – | – / 14 | – / 2.489 | – | (0, 0, -9, -0) / (0, 0, 10, 24) | 0 / 0 | 0.179 / 0.403 |
| stepper | dark | 20×24 / 20×24 | 6.11 / 6.11 | 18 / 18 | 1.181 / 1.022 | (144, 144, 144) / (144, 144, 144) (0) | (-5, -4, -4, 5) / (-5, -4, -4, 6) | 0 / 0 | – / – |
| stepper.labelled | dark | 82×24 / – | – / – | 19 / – | 1.277 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| slider | dark | 220×19 / 220×26 | – / – | 16 / 20 | 6.456 / 6.834 | (141, 141, 141) / (153, 153, 153) (3.97) | (71, 90, 93, 92) / (-30, -30, 82, 91) | -1 / -0.9 | – / – |
| slider.disabled | dark | 220×19 / 220×20 | – / – | 16 / 20 | 8.659 / 6.947 | (141, 141, 141) / (140, 140, 140) (0.32) | (69, 89, 91, 90) / (41, 45, 48, 48) | -1 / -1.2 | 0.551 / 0.639 |
| picker.segmented | dark | 180×24 / 140×24 | 6.11 / – | 16 / 24 | 5.169 / 1.32 | – | (-15, -16, -17, -17) / (42, 44, 44, 44) | 0 / -2.8 | – / – |
| picker.segmented.disabled | dark | 180×24 / 139×24 | 6.11 / – | 16 / 10 | 12.851 / 1.327 | – | (-11, -12, -12, -12) / (-1, -0, -0, -0) | 0 / -2.8 | 0.744 / 0.451 |
| picker.menu | dark | 100×24 / 100×24 | 6.11 / 6.11 | 12 / 12 | 1.248 / 1.238 | (139, 139, 139) / (139, 139, 139) (0) | (0, 0, 0, 0) / (-0, -0, -0, -0) | 0 / 0 | – / – |
| picker.menu.disabled | dark | 79×14 / 77×13 | – / – | – / – | – / – | (152, 152, 152) / (152, 152, 152) (0.04) | (-16, -6, 6, -3) / (-6, 1, 6, 6) | 0 / 0 | 0.571 / 0.589 |
| textfield.roundedBorder | dark | 202×26 / 202×26 | 9.16 / 9.03 | 10 / 10 | 1.264 / 1.206 | (40, 40, 40) / (40, 40, 40) (0) | (95, 0, 0, 0) / (95, 0, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | dark | 202×26 / 202×26 | 9.16 / 9.03 | 10 / 10 | 1.358 / 1.284 | (40, 40, 40) / (40, 40, 40) (0) | (95, 0, 0, 0) / (95, 0, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | dark | 202×26 / 202×26 | 9.16 / 9.03 | 10 / 10 | 1.264 / 1.206 | (40, 40, 40) / (40, 40, 40) (0) | (95, 0, 0, 0) / (95, 0, 0, 0) | 0 / 0 | – / – |
| searchfield | dark | 202×26 / 202×26 | 14.64 / 14.84 | 13 / 13 | 1.215 / 1.16 | (40, 40, 40) / (40, 40, 40) (0.01) | (95, -0, -0, -0) / (95, -0, -0, -0) | 0 / 0 | – / – |
| disclosure.closed | dark | 51×11 / 51×11 | – / – | 10 / 10 | 1.862 / 1.778 | – | (nan, nan, nan, nan) / (39, 79, 48, 70) | 0 / 0 | – / – |
| disclosure.open | dark | 127×31 / 126×31 | – / – | 30 / 30 | 1.806 / 1.726 | – | (nan, nan, nan, nan) / (58, 61, 64, 82) | 0 / 0 | – / – |
| button.glass.cjk | dark | 82×28 / 82×28 | 12.58 / 12.77 | 12 / 13 | 1.368 / 1.306 | (137, 137, 137) / (137, 137, 137) (0.18) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| textfield.cjk | dark | 202×26 / 202×26 | 9.16 / 9.03 | 13 / 13 | 1.376 / 1.295 | (40, 40, 40) / (40, 40, 40) (0) | (95, 0, 0, 0) / (95, 0, 0, 0) | 0 / 0 | – / – |
| label.cjk | dark | 108×14 / 108×14 | – / – | 14 / 14 | 1.641 / 1.779 | – | (8, 61, 67, 46) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| glass.regular.rect | light | 242×102 / 242×102 | 15.93 / 16.37 | 13 / 13 | 1.223 / 1.036 | (200, 200, 199) / (195, 195, 195) (1.3) | (-92, 20, 4, 1) / (-86, 21, 2, 0) | -5 / -2 | – / – |
| glass.clear.rect | light | 242×100 / 240×100 | 15.11 / 15.34 | 10 / 10 | 1.293 / 1.017 | (155, 155, 155) / (155, 155, 155) (0) | (95, 21, 13, 8) / (85, 29, 13, 6) | 0 / 0 | – / – |
| glass.regular.capsule | light | 162×46 / 162×46 | 21.8 / 22.54 | 13 / 13 | 1.188 / 0.993 | (196, 196, 196) / (195, 195, 195) (0.38) | (-87, 22, 5, 2) / (-86, 21, 2, 0) | -1 / -2 | – / – |
| glass.clear.capsule | light | 162×44 / 160×44 | 20.36 / 20.98 | 13 / 12 | 1.333 / 0.993 | (155, 155, 155) / (155, 155, 155) (0.02) | (95, 21, 13, 8) / (85, 29, 13, 6) | 0 / 0 | – / – |
| glass.container.fusion | light | 136×66 / 134×64 | 31.58 / 30.76 | 44 / – | 1.647 / – | (197, 197, 196) / (195, 195, 195) (0.4) | (-82, -34, -17, -12) / (-16, -2, 0, -0) | -0.6 / 0 | – / – |
| glass.regular.circle | light | 66×66 / 66×66 | 31.54 / 32.49 | – / – | – / – | (197, 197, 197) / (195, 195, 195) (0.48) | (-83, -29, -15, -12) / (-81, -55, -26, -18) | -1 / -1.4 | – / – |
| form.grouped | light | 323×123 / 320×125 | – / – | 122 / 124 | 1.583 / 2.113 | (116, 116, 116) / (116, 116, 116) (0.08) | (0, 0, 0, 0) / (0, 0, 0, 0) | -4 / -4 | – / – |
| glass.regular.rect | dark | 242×106 / 242×100 | 19.49 / 15.4 | 13 / 13 | 1.315 / 1.302 | (125, 125, 125) / (137, 137, 137) (4.46) | (0, 30, 6, 4) / (30, 6, 4, 3) | -5 / -2 | – / – |
| glass.clear.rect | dark | 242×100 / 240×100 | 15.11 / 15.34 | 10 / 10 | 1.287 / 1.201 | (155, 155, 155) / (155, 155, 155) (0) | (95, 21, 13, 8) / (85, 29, 13, 6) | 0 / 0 | – / – |
| glass.regular.capsule | dark | 162×44 / 162×44 | 20.81 / 20.76 | 12 / 13 | 1.312 / 1.227 | (137, 137, 137) / (137, 137, 137) (0.12) | (31, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| glass.clear.capsule | dark | 162×44 / 160×44 | 20.36 / 20.98 | 12 / 13 | 1.303 / 1.227 | (155, 155, 155) / (155, 155, 155) (0.02) | (95, 21, 13, 8) / (85, 29, 13, 6) | 0 / 0 | – / – |
| glass.container.fusion | dark | 136×64 / 134×64 | 30.34 / 31.73 | – / – | – / – | (137, 137, 137) / (137, 137, 137) (0.08) | (14, 10, 5, 3) / (13, 13, 8, 5) | -0.6 / 0 | – / – |
| glass.regular.circle | dark | 66×64 / 66×64 | 30.41 / 31 | – / – | – / – | (138, 138, 138) / (137, 137, 137) (0.19) | (16, 10, 5, 3) / (-13, 1, 0, -1) | -1 / -1.5 | – / – |
| form.grouped | dark | 320×124 / 320×125 | – / – | 122 / 124 | 1.801 / 2.223 | (141, 141, 141) / (142, 142, 142) (0.25) | (0, 0, 0, 0) / (0, 0, 0, 0) | 4 / 4 | – / – |
| sidebar | light | 220×720 / 220×720 | 0 / 0 | 151 / 138 | 6.71 / 1.253 | (198, 198, 198) / (137, 137, 137) (17.95) | (-0, -0, -0, -0) / (2, 2, 2, 2) | – / – | – / – |
| toolbar.group | light | 460×52 / 460×52 | 0 / 0 | 19 / 16 | 1.074 / 1.015 | (242, 242, 242) / (242, 242, 242) (0.08) | (-7, -7, -7, -7) / (-7, -7, -7, -7) | – / – | – / – |
| sheet (sheet) | light | 360×120 / 360×120 | 15.79 / 15.34 | 77 / 77 | 1.578 / 1.908 | (254, 254, 254) / (254, 254, 254) (0.01) | (-22, 1, 1, 1) / (-22, 1, 1, 1) | 0 / 0 | – / – |
| alert (alert) | light | 260×122 / 260×122 | 27.6 / 27.48 | 79 / 79 | 3.886 / 3.795 | (214, 214, 214) / (213, 213, 213) (0.16) | (19, 5, 2, 2) / (21, 6, 5, 2) | 0 / 0 | – / – |
| menu (menu) | light | 173×141 / 173×141 | 12.77 / 12.86 | 85 / 85 | 2.535 / 2.457 | (203, 203, 203) / (204, 204, 204) (0.24) | (20, 4, 2, 0) / (20, 4, 2, 1) | 0 / -16 | – / – |
| sidebar | dark | 220×720 / 220×720 | 0 / 0 | 164 / 138 | 8.07 / 1.509 | (82, 82, 83) / (112, 112, 112) (11.03) | (-0, -0, -0, -0) / (-2, -2, -2, -2) | – / – | – / – |
| toolbar.group | dark | 460×52 / 460×52 | 0 / 0 | 28 / 22 | 1.724 / 1.181 | (92, 90, 92) / (90, 90, 90) (1.83) | (-32, -32, -32, -32) / (-33, -33, -33, -33) | – / – | – / – |
| sheet (sheet) | dark | 360×120 / 360×120 | 17.13 / 16.08 | 77 / 77 | 2.067 / 2.143 | (30, 31, 33) / (32, 30, 30) (2.22) | (19, -1, -1, -1) / (18, -1, -1, -1) | 0 / 0 | – / – |
| alert (alert) | dark | 260×122 / 260×122 | 28.31 / 28.25 | 79 / 79 | 4.586 / 4.108 | (90, 90, 90) / (90, 90, 90) (0.05) | (32, 5, 1, -0) / (30, 2, -0, -2) | 0 / 0 | – / – |
| menu (menu) | dark | 173×141 / 173×141 | – / – | 124 / 124 | 1.799 / 1.634 | (150, 150, 150) / (152, 152, 152) (0.59) | (4, 0, 0, 0) / (1, 0, 0, 0) | 0 / -17 | – / – |
| press.button.glass | light | 71×30 / 71×30 | 14.16 / 14.24 | 10 / 10 | 1.27 / 1.141 | (196, 196, 196) / (195, 195, 195) (0.19) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / -2 | – / – |
| press.button.glassProminent | light | 71×30 / 70×30 | 13.69 / 13.91 | 10 / 10 | 1.013 / 1.141 | (0, 118, 240) / (0, 124, 248) (2.38) | (-18, 26, 6, 4) / (-24, 26, 7, 4) | -1 / -2 | – / – |
| press.toggle.switch | light | 54×25 / 54×24 | 11.42 / 10.41 | 17 / 16 | 5.977 / 6.298 | (255, 255, 255) / (255, 255, 255) (0) | (-153, -154, -82, -64) / (-95, -95, -50, -41) | -3.6 / 0 | – / – |
| press.slider | light | 220×18 / 220×26 | – / – | 16 / 20 | 6.945 / 8.178 | (117, 117, 117) / (109, 109, 109) (3.16) | (104, 117, 121, 132) / (12, 12, 124, 133) | -0.8 / -0.9 | – / – |
| press.segmented | light | 180×24 / 140×24 | 6.11 / – | 16 / 24 | 4.853 / 1.769 | – | (-10, -10, -10, -11) / (114, 120, 124, 126) | 0 / -1.9 | – / – |
| press.button.glass (press.button.glass) | light | 71×30 / 71×30 | 14.8 / 14.24 | 10 / 10 | 1.319 / 1.136 | (177, 177, 177) / (175, 175, 175) (0.46) | (-67, 24, 7, 3) / (-66, 22, 2, -0) | -1 / -2 | – / – |
| press.button.glassProminent (press.button.glassProminent) | light | 71×30 / 70×30 | 13.69 / 13.91 | 10 / 10 | 1.044 / 1.141 | (0, 96, 222) / (0, 103, 231) (2.4) | (-1, 30, 7, 4) / (-6, 29, 7, 4) | -1 / -2 | – / – |
| press.toggle.switch (press.toggle.switch) | light | 63×40 / 63×42 | 22.03 / 23.55 | 28 / 28 | 5.374 / 4.578 | (2, 106, 224) / (66, 194, 98) (58.3) | (8, 33, 54, 42) / (-59, -16, -12, -23) | -4.6 / -4 | – / – |
| press.slider (drag.slider) | light | 220×31 / 220×40 | – / – | 12 / 10 | 5.525 / 5.702 | (117, 117, 117) / (110, 110, 110) (2.78) | (-19, -1, 22, 17) / (-27, 3, 18, 13) | -0.8 / -1.3 | – / – |
| press.segmented (press.segmented) | light | 180×24 / 140×46 | 5.47 / – | 16 / 22 | 5.028 / 1.167 | (115, 115, 115) / (123, 123, 125) (3.51) | (-4, -5, -5, -6) / (-14, -9, 16, 8) | 0 / -4.2 | – / – |
| press.button.glass | dark | 71×28 / 71×28 | 12.49 / 12.77 | 10 / 10 | 1.319 / 1.288 | (137, 137, 137) / (137, 137, 137) (0.12) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| press.button.glassProminent | dark | 71×28 / 70×28 | 12.21 / 12.59 | 10 / 10 | 1.241 / 1.141 | (0, 142, 255) / (0, 144, 255) (1.06) | (24, 5, 3, 2) / (23, 6, 3, 2) | -1 / -2 | – / – |
| press.toggle.switch | dark | 54×25 / 54×24 | 11.52 / 10.41 | 17 / 16 | 6.145 / 6.298 | (226, 237, 255) / (255, 255, 255) (8.98) | (-126, -126, -64, -52) / (-89, -89, -46, -38) | -3.9 / 0 | – / – |
| press.slider | dark | 220×19 / 220×26 | – / – | 16 / 20 | 6.456 / 6.834 | (141, 141, 141) / (153, 153, 153) (3.97) | (71, 90, 93, 92) / (-30, -30, 82, 91) | -1 / -0.9 | – / – |
| press.segmented | dark | 180×24 / 140×24 | 6.11 / – | 16 / 24 | 5.169 / 1.32 | – | (-15, -16, -17, -17) / (42, 44, 44, 44) | 0 / -2.8 | – / – |
| press.button.glass (press.button.glass) | dark | 71×28 / 71×28 | 13.13 / 12.77 | 10 / 10 | 1.309 / 1.285 | (157, 157, 157) / (157, 157, 157) (0.06) | (27, 6, 4, 1) / (31, 5, 3, 2) | -1 / -2 | – / – |
| press.button.glassProminent (press.button.glassProminent) | dark | 71×28 / 70×28 | 12.21 / 12.59 | 10 / 10 | 1.271 / 1.141 | (0, 162, 255) / (1, 164, 255) (1.01) | (22, 5, 3, 2) / (23, 6, 3, 1) | -1 / -2 | – / – |
| press.toggle.switch (press.toggle.switch) | dark | 54×25 / 64×44 | 11.52 / 24.36 | 17 / 30 | 6.145 / 5.825 | (226, 237, 255) / (54, 172, 84) (40.21) | (-126, -126, -64, -52) / (-42, 1, 4, -8) | -3.9 / -3 | – / – |
| press.slider (drag.slider) | dark | 220×33 / 220×42 | – / – | 16 / 12 | 4.728 / 5.738 | (140, 140, 140) / (152, 152, 152) (3.66) | (-30, -12, 10, 6) / (-34, -4, 9, 3) | -0.8 / -0.9 | – / – |
| press.segmented (press.segmented) | dark | 180×24 / 140×46 | 5.47 / – | 16 / 22 | 5.243 / 1.396 | (145, 145, 145) / (122, 122, 125) (8.4) | (-22, -22, -23, -23) / (-13, -8, 16, 9) | 0 / -4.2 | – / – |

## Sides (flat backdrop): highlight, dark line, colours parting, shadow

Per side, native / web: `hi` the outer 2pt's brightest lift over the face, `line` the outermost point against the backdrop, `tint` blue − red over the outer 2pt less the face's, `chroma` the largest |blue − red| there, `shift` (pt) red's lift centred less blue's, the shadow outside: deepest level @ how far out (pt), reach (pt), and `face` the shape 8 to 12pt in against the backdrop.

| slot | theme | side | hi N / W | line N / W | tint N / W | chroma N / W | shift N / W | shadow N / W | face N / W |
|---|---|---|---|---|---|---|---|---|---|
| button.glass.regular | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 24 / 29.9 |
| button.glass.regular | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | -22.9 / -17.5 |
| button.glass.regular | light | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.9 / 67 |
| button.glass.regular | light | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.9 / 67 |
| button.glass.large | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 60.7 / 62.6 |
| button.glass.large | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 12.7 / 16.1 |
| button.glass.large | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 66.7 / 67 |
| button.glass.large | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 66.7 / 67 |
| button.glass.extraLarge | light | top | 20.3 / 21 | -18.9 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 66.2 / 67 |
| button.glass.extraLarge | light | bottom | 19 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 70 / 67 |
| button.glass.extraLarge | light | left | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67 / 67 |
| button.glass.extraLarge | light | right | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67 / 67 |
| button.glassProminent.regular | light | top | 24.5 / 23.2 | -44.5 / -44.5 | -12 / -19 | 36.5 / 43 | – / – | 0@12 r0 / 0@12 r0 | 1.6 / 7.7 |
| button.glassProminent.regular | light | bottom | 24.5 / 23.2 | -44.5 / -44.5 | -12.5 / -19 | 37.5 / 43 | – / – | -1@8 r0 / -2@2 r2 | 35.5 / 40.6 |
| button.glassProminent.regular | light | left | 0 / 0 | -53.5 / -50.8 | -24 / -25 | 48 / 50 | – / – | 0@12 r0 / 0@12 r0 | -27.1 / -21.4 |
| button.glassProminent.regular | light | right | 0 / 0 | -53.5 / -50.8 | -24 / -25 | 48 / 50 | – / – | 0@12 r0 / 0@12 r0 | -27.1 / -21.4 |
| button.glassProminent.large | light | top | 24.5 / 23.2 | -44.5 / -44.5 | -12 / -19 | 36.5 / 43 | – / – | 0@12 r0 / 0@12 r0 | -23.8 / -18 |
| button.glassProminent.large | light | bottom | 24.5 / 23.2 | -44.5 / -44.5 | -12.5 / -19 | 37.5 / 43 | – / – | -1@8 r0 / -2@2 r2 | 11.4 / 15.5 |
| button.glassProminent.large | light | left | -0.8 / -0.8 | -51.8 / -51.3 | -23 / -28.5 | 45 / 56 | – / – | -1@1 r0 / 0@12 r0 | -26.7 / -21.4 |
| button.glassProminent.large | light | right | -0.8 / -1.6 | -51.8 / -51.9 | -23 / -32 | 45 / 62 | – / – | -1@1 r0 / 0@12 r0 | -26.7 / -21.4 |
| button.glassProminent.extraLarge | light | top | 24.2 / 23.2 | -44.4 / -44.5 | -12 / -19 | 36.6 / 43 | – / – | 0@12 r0 / 0@12 r0 | -27.1 / -21.4 |
| button.glassProminent.extraLarge | light | bottom | 24.2 / 23.2 | -44.5 / -44.5 | -12.5 / -19 | 37.6 / 43 | – / – | -1@8 r0 / -2@2 r2 | -26.3 / -21.4 |
| button.glassProminent.extraLarge | light | left | -0.1 / 0 | -51.9 / -50.8 | -23.5 / -25 | 46 / 50 | – / – | -1@1 r0 / 0@12 r0 | -26.4 / -21.4 |
| button.glassProminent.extraLarge | light | right | -0.1 / 0 | -51.9 / -50.8 | -23.5 / -25 | 46 / 50 | – / – | -1@1 r0 / 0@12 r0 | -26.4 / -21.4 |
| button.bordered.regular | light | bottom | -13.7 / -16.9 | -67.2 / -67 | 0 / 0 | 0 / 0 | – / – | -9@1 r7 / -9.1@1 r7 | – / – |
| button.bordered.regular | light | left | 36.5 / 56.5 | -64 / -47 | 0 / 0 | 0 / 0 | 0 / 0 | -8@12 r12 / -8@12 r12 | -39.2 / -43 |
| button.bordered.regular | light | right | -50 / -42.5 | -73 / -60 | 0 / 0 | 0 / 0 | – / – | -8@12 r12 / -8@12 r12 | -36.5 / -39.2 |
| button.bordered.large | light | bottom | -11.3 / -14.8 | -62.8 / -64 | 0 / 0 | 0 / 0 | – / – | -8.9@1 r9 / -9@1 r9 | – / – |
| button.bordered.large | light | left | 36.5 / 56.5 | -64 / -47 | 0 / 0 | 0 / 0 | 0 / 0 | -8@12 r12 / -8@12 r12 | -39.2 / -43 |
| button.bordered.large | light | right | -50 / -42.5 | -73 / -60 | 0 / 0 | 0 / 0 | – / – | -8@12 r12 / -8@12 r12 | -36.5 / -39.2 |
| button.bordered.extraLarge | light | bottom | -9.4 / -12.2 | -58.4 / -59.6 | 0 / 0 | 0 / 0 | – / – | -8.8@1 r12 / -8.9@1 r12 | – / – |
| button.bordered.extraLarge | light | left | 36.5 / 56.5 | -64 / -47 | 0 / 0 | 0 / 0 | 0 / 0 | -8@12 r12 / -8@12 r12 | -39.2 / -43 |
| button.bordered.extraLarge | light | right | -50 / -42.5 | -73 / -60 | 0 / 0 | 0 / 0 | – / – | -8@12 r12 / -8@12 r12 | -36.5 / -39.2 |
| button.borderedProminent.regular | light | top | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 34.5 / 35.5 |
| button.borderedProminent.regular | light | bottom | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 42.7 / 49.4 |
| button.borderedProminent.regular | light | left | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.regular | light | right | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.large | light | top | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -11.2 / -11.6 |
| button.borderedProminent.large | light | bottom | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 40 / 42.1 |
| button.borderedProminent.large | light | left | 1.3 / 0.6 | -21 / -21.7 | -4.5 / -3.5 | 9 / 7 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.large | light | right | 1.3 / 1.2 | -21 / -21.1 | -4.5 / -7.5 | 9 / 15 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.extraLarge | light | top | 0 / 0 | -22.3 / -22.3 | -0 / 0 | 0.1 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.extraLarge | light | bottom | 0 / 0 | -22.3 / -22.3 | -0 / 0 | 0.1 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.extraLarge | light | left | 1.3 / 0 | -21 / -22.3 | -4.5 / 0 | 9 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.extraLarge | light | right | 1.3 / 0 | -21 / -22.3 | -4.5 / 0 | 9 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.plain.regular | light | top | 27.5 / 27.3 | -15.9 / -17.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| button.plain.regular | light | bottom | -1.4 / -3.2 | -44.6 / -43.2 | 0 / 0 | 0 / 0 | – / – | -0.5@1 r0 / -0.4@1 r0 | – / – |
| button.plain.regular | light | left | 2.5 / 59.5 | -99 / -42 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | -33.5 / -37.3 |
| button.plain.regular | light | right | -31 / -45 | -32 / -55 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -34.8 / -33.2 |
| button.plain.large | light | top | 27.5 / 27.3 | -15.9 / -17.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| button.plain.large | light | bottom | -1.4 / -3.2 | -44.6 / -43.2 | 0 / 0 | 0 / 0 | – / – | -0.5@1 r0 / -0.4@1 r0 | – / – |
| button.plain.large | light | left | 2.5 / 59.5 | -99 / -42 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | -33.5 / -37.3 |
| button.plain.large | light | right | -31 / -45 | -32 / -55 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -34.8 / -33.2 |
| button.plain.extraLarge | light | top | 27.5 / 27.3 | -15.9 / -17.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| button.plain.extraLarge | light | bottom | -1.4 / -3.2 | -44.6 / -43.2 | 0 / 0 | 0 / 0 | – / – | -0.5@1 r0 / -0.4@1 r0 | – / – |
| button.plain.extraLarge | light | left | 2.5 / 59.5 | -99 / -42 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | -33.5 / -37.3 |
| button.plain.extraLarge | light | right | -31 / -45 | -32 / -55 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -34.8 / -33.2 |
| button.glass.destructive.regular | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 24 / 43.6 |
| button.glass.destructive.regular | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | -22.9 / 13.6 |
| button.glass.destructive.regular | light | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.9 / 67 |
| button.glass.destructive.regular | light | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.9 / 67 |
| button.glass.destructive.large | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 60.7 / 64.2 |
| button.glass.destructive.large | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 12.7 / 34.8 |
| button.glass.destructive.large | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 66.7 / 67 |
| button.glass.destructive.large | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 66.7 / 67 |
| button.glass.destructive.extraLarge | light | top | 20.3 / 21 | -18.9 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 66.2 / 67 |
| button.glass.destructive.extraLarge | light | bottom | 19 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 70 / 67 |
| button.glass.destructive.extraLarge | light | left | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67 / 67 |
| button.glass.destructive.extraLarge | light | right | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67 / 67 |
| button.glass.disabled.regular | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 52.8 / 52.2 |
| button.glass.disabled.regular | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 37.9 / 33.3 |
| button.glass.disabled.regular | light | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.9 / 67 |
| button.glass.disabled.regular | light | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.9 / 67 |
| button.glass.disabled.large | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 64.7 / 65.2 |
| button.glass.disabled.large | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 50.8 / 46.7 |
| button.glass.disabled.large | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 66.7 / 67 |
| button.glass.disabled.large | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 66.7 / 67 |
| button.glass.disabled.extraLarge | light | top | 20.3 / 21 | -18.9 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 66.2 / 67 |
| button.glass.disabled.extraLarge | light | bottom | 19 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 70 / 67 |
| button.glass.disabled.extraLarge | light | left | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67 / 67 |
| button.glass.disabled.extraLarge | light | right | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67 / 67 |
| button.glassProminent.disabled.regular | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 52.8 / 54.3 |
| button.glassProminent.disabled.regular | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 37.9 / 40.4 |
| button.glassProminent.disabled.regular | light | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.9 / 67 |
| button.glassProminent.disabled.regular | light | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.9 / 67 |
| button.glassProminent.disabled.large | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 64.7 / 65.7 |
| button.glassProminent.disabled.large | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 50.8 / 50.7 |
| button.glassProminent.disabled.large | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 66.7 / 67 |
| button.glassProminent.disabled.large | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 66.7 / 67 |
| button.glassProminent.disabled.extraLarge | light | top | 20.3 / 21 | -18.9 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 66.2 / 67 |
| button.glassProminent.disabled.extraLarge | light | bottom | 19 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 70 / 67 |
| button.glassProminent.disabled.extraLarge | light | left | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67 / 67 |
| button.glassProminent.disabled.extraLarge | light | right | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67 / 67 |
| button.glass.regular | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 50.9 / 50.4 |
| button.glass.regular | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 61.8 / 60.7 |
| button.glass.regular | dark | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glass.regular | dark | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glass.large | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 16.3 / 16.3 |
| button.glass.large | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 57 / 55.8 |
| button.glass.large | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| button.glass.large | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| button.glass.extraLarge | dark | top | 28.7 / 28.5 | 39.7 / 39 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glass.extraLarge | dark | bottom | 27.2 / 28.5 | 38.7 / 39 | 0 / 0 | 0 / 0 | -0 / 0 | -1@9 r0 / -2@3 r3 | 10 / 9 |
| button.glass.extraLarge | dark | left | -1 / 0 | -60 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.8 / 9 |
| button.glass.extraLarge | dark | right | -1 / 0 | -60 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.8 / 9 |
| button.glassProminent.regular | dark | top | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 40.7 / 32.7 |
| button.glassProminent.regular | dark | bottom | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | -1@9 r0 / -2@3 r3 | 52.1 / 42.7 |
| button.glassProminent.regular | dark | left | 0 / 0 | -64 / -64 | -127.5 / -127.5 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 | -8.7 / -6.6 |
| button.glassProminent.regular | dark | right | 0 / 0 | -64 / -64 | -127.5 / -127.5 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 | -8.7 / -6.6 |
| button.glassProminent.large | dark | top | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 0.5 / 0.4 |
| button.glassProminent.large | dark | bottom | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | -1@9 r0 / -2@3 r3 | 46.5 / 39.1 |
| button.glassProminent.large | dark | left | -0.7 / -1.4 | -57 / -62 | -127.5 / -131 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 | -8.7 / -6.6 |
| button.glassProminent.large | dark | right | -0.7 / -3.5 | -57 / -60 | -127.5 / -135 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 | -8.7 / -6.6 |
| button.glassProminent.extraLarge | dark | top | 23 / 21.5 | 16 / 16.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -8.7 / -6.6 |
| button.glassProminent.extraLarge | dark | bottom | 23 / 21.5 | 16 / 16.3 | 0 / 0 | 0 / 0 | – / – | -1@9 r0 / -2@3 r3 | -8.7 / -6.6 |
| button.glassProminent.extraLarge | dark | left | -0.7 / 0 | -60 / -64 | -127.5 / -127.5 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 | -8.7 / -6.6 |
| button.glassProminent.extraLarge | dark | right | -0.7 / 0 | -60 / -64 | -127.5 / -127.5 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 | -8.7 / -6.6 |
| button.bordered.regular | dark | top | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 47.6 / 45.7 |
| button.bordered.regular | dark | bottom | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 52.6 / 49.2 |
| button.bordered.regular | dark | left | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| button.bordered.regular | dark | right | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| button.bordered.large | dark | top | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 18 / 17.1 |
| button.bordered.large | dark | bottom | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 51.1 / 50 |
| button.bordered.large | dark | left | 0 / 0 | 10 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| button.bordered.large | dark | right | 0 / 0 | 10 / 10 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| button.bordered.extraLarge | dark | top | 0 / 0 | 10.9 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| button.bordered.extraLarge | dark | bottom | 0 / 0 | 10.9 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| button.bordered.extraLarge | dark | left | 0 / 0 | 10 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| button.bordered.extraLarge | dark | right | 0 / 0 | 10 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| button.borderedProminent.regular | dark | top | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 34.5 / 35.5 |
| button.borderedProminent.regular | dark | bottom | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 42.7 / 49.4 |
| button.borderedProminent.regular | dark | left | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.regular | dark | right | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.large | dark | top | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -11.2 / -11.6 |
| button.borderedProminent.large | dark | bottom | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 40 / 42.1 |
| button.borderedProminent.large | dark | left | 1.3 / 0.6 | -21 / -21.7 | -4.5 / -3.5 | 9 / 7 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.large | dark | right | 1.3 / 1.2 | -21 / -21.1 | -4.5 / -7.5 | 9 / 15 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.extraLarge | dark | top | 0 / 0 | -22.3 / -22.3 | -0 / 0 | 0.1 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.extraLarge | dark | bottom | 0 / 0 | -22.3 / -22.3 | -0 / 0 | 0.1 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.extraLarge | dark | left | 1.3 / 0 | -21 / -22.3 | -4.5 / 0 | 9 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.borderedProminent.extraLarge | dark | right | 1.3 / 0 | -21 / -22.3 | -4.5 / 0 | 9 / 0 | – / – | 0@12 r0 / 0@12 r0 | -22.3 / -22.3 |
| button.plain.regular | dark | top | -33.8 / -26.8 | 26.1 / 21.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | – / – |
| button.plain.regular | dark | bottom | 7 / 7.3 | 51.5 / 52.7 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| button.plain.regular | dark | left | 1 / 2.5 | 109 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 42 / 42.2 |
| button.plain.regular | dark | right | 100 / 108 | 53 / 27 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 44.2 / 43.5 |
| button.plain.large | dark | top | -33.8 / -26.8 | 26.1 / 21.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | – / – |
| button.plain.large | dark | bottom | 7 / 7.3 | 51.5 / 52.7 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| button.plain.large | dark | left | 1 / 2.5 | 109 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 42 / 42.2 |
| button.plain.large | dark | right | 100 / 108 | 53 / 27 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 44.2 / 43.5 |
| button.plain.extraLarge | dark | top | -33.8 / -26.8 | 26.1 / 21.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | – / – |
| button.plain.extraLarge | dark | bottom | 7 / 7.3 | 51.5 / 52.7 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| button.plain.extraLarge | dark | left | 1 / 2.5 | 109 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 42 / 42.2 |
| button.plain.extraLarge | dark | right | 100 / 108 | 53 / 27 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 44.2 / 43.5 |
| button.glass.destructive.regular | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 50.9 / 22.1 |
| button.glass.destructive.regular | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 61.8 / 25.3 |
| button.glass.destructive.regular | dark | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glass.destructive.regular | dark | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glass.destructive.large | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 16.3 / 11.3 |
| button.glass.destructive.large | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 57 / 24 |
| button.glass.destructive.large | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| button.glass.destructive.large | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| button.glass.destructive.extraLarge | dark | top | 28.7 / 28.5 | 39.7 / 39 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glass.destructive.extraLarge | dark | bottom | 27.2 / 28.5 | 38.7 / 39 | 0 / 0 | 0 / 0 | -0 / 0 | -1@9 r0 / -2@3 r3 | 10 / 9 |
| button.glass.destructive.extraLarge | dark | left | -1 / 0 | -60 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.8 / 9 |
| button.glass.destructive.extraLarge | dark | right | -1 / 0 | -60 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.8 / 9 |
| button.glass.disabled.regular | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 25.5 / 25.5 |
| button.glass.disabled.regular | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 30.5 / 29.6 |
| button.glass.disabled.regular | dark | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glass.disabled.regular | dark | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glass.disabled.large | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 11.4 / 11.9 |
| button.glass.disabled.large | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 29.3 / 27.7 |
| button.glass.disabled.large | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| button.glass.disabled.large | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| button.glass.disabled.extraLarge | dark | top | 28.7 / 28.5 | 39.7 / 39 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glass.disabled.extraLarge | dark | bottom | 27.2 / 28.5 | 38.7 / 39 | 0 / 0 | 0 / 0 | -0 / 0 | -1@9 r0 / -2@3 r3 | 10 / 9 |
| button.glass.disabled.extraLarge | dark | left | -1 / 0 | -60 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.8 / 9 |
| button.glass.disabled.extraLarge | dark | right | -1 / 0 | -60 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.8 / 9 |
| button.glassProminent.disabled.regular | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 25.5 / 23.1 |
| button.glassProminent.disabled.regular | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 30.5 / 26.7 |
| button.glassProminent.disabled.regular | dark | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glassProminent.disabled.regular | dark | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glassProminent.disabled.large | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 11.4 / 11.5 |
| button.glassProminent.disabled.large | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 29.3 / 25.4 |
| button.glassProminent.disabled.large | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| button.glassProminent.disabled.large | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| button.glassProminent.disabled.extraLarge | dark | top | 28.7 / 28.5 | 39.7 / 39 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 | 8 / 9 |
| button.glassProminent.disabled.extraLarge | dark | bottom | 27.2 / 28.5 | 38.7 / 39 | 0 / 0 | 0 / 0 | -0 / 0 | -1@9 r0 / -2@3 r3 | 10 / 9 |
| button.glassProminent.disabled.extraLarge | dark | left | -1 / 0 | -60 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.8 / 9 |
| button.glassProminent.disabled.extraLarge | dark | right | -1 / 0 | -60 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.8 / 9 |
| toggle.switch.off | light | top | -88.3 / -102.6 | -13.6 / -40.7 | 0 / 2.4 | 0 / 2.4 | – / – | -2.2@1 r7 / 0@12 r0 | 102.5 / 96.6 |
| toggle.switch.off | light | bottom | -90.2 / -102.2 | -16.4 / -40.7 | 0 / 2.4 | 0.1 / 2.4 | – / – | -4.3@1 r12 / 0@12 r0 | 102.4 / 97.2 |
| toggle.switch.off | light | left | -142 / -165.8 | -15 / -38.8 | 0 / 3.5 | 0 / 4 | – / – | -4@2 r6 / 0@12 r0 | 127 / 127 |
| toggle.switch.off | light | right | 0 / 2 | -11 / -38.7 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -12 / -40.7 |
| toggle.switch.on | light | top | -104.7 / -63.2 | -26.5 / 31.8 | 164.8 / 24.6 | 164.9 / 24.6 | – / – | -2.3@1 r7 / 0@12 r0 | 108.5 / 114.8 |
| toggle.switch.on | light | bottom | -107.1 / -63.2 | -29.4 / 31.8 | 161.9 / 24.6 | 163.1 / 24.6 | – / – | -4.6@1 r12 / 0@12 r0 | 108.4 / 115.1 |
| toggle.switch.on | light | left | -0.1 / 0 | -24.6 / 30.9 | 1 / -0.5 | 1.5 / 1 | – / – | 0@12 r0 / 0@12 r0 | -25.4 / 31.8 |
| toggle.switch.on | light | right | -155.2 / -95.2 | -28.2 / 29.9 | 235.5 / 36 | 239 / 37 | – / – | -3@1 r7 / 0@12 r0 | 127 / 127 |
| toggle.switch.disabled | light | top | -97.5 / -31.6 | -16.2 / 15.5 | 102.1 / 11.9 | 102.4 / 11.9 | – / – | -2.4@1 r7 / 0@12 r0 | 109.6 / 56.9 |
| toggle.switch.disabled | light | bottom | -99.5 / -31.6 | -18.9 / 15.5 | 99.1 / 11.9 | 99.9 / 11.9 | – / – | -4.5@1 r12 / 0@12 r0 | 109.6 / 57.1 |
| toggle.switch.disabled | light | left | -0 / 0 | -13.4 / 15.1 | -1 / 0 | 1.5 / 0 | – / – | 0@12 r0 / 0@12 r0 | -14.4 / 15.5 |
| toggle.switch.disabled | light | right | -144.5 / -47.5 | -17.5 / 14.6 | 145.5 / 17.5 | 147 / 18 | – / – | -3@1 r5 / 0@12 r0 | 127 / 63 |
| toggle.checkbox.off | light | top | 22.3 / 29.9 | -11.2 / -12.9 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| toggle.checkbox.off | light | bottom | -11.4 / -12.7 | -39.5 / -48.1 | 0 / 0 | 0 / 0 | – / – | -1.3@1 r1 / -1.4@1 r1 | – / – |
| toggle.checkbox.off | light | left | 0 / 0 | -11 / 88.8 | 0 / 2.5 | 0 / 5 | – / – | 0@12 r0 / 0@12 r0 | -11 / 127 |
| toggle.checkbox.off | light | right | -31.5 / -22 | -66 / -67 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | -35.5 / -40.8 |
| toggle.checkbox.on | light | top | 22.3 / 29.9 | -11.2 / -12.9 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| toggle.checkbox.on | light | bottom | -11.4 / -12.7 | -39.5 / -48.1 | 0 / 0 | 0 / 0 | – / – | -1.3@1 r1 / -1.4@1 r1 | – / – |
| toggle.checkbox.on | light | left | -141.1 / -113.5 | -24.5 / -22.3 | 232.5 / 194 | 233 / 194 | – / – | 0@12 r0 / 0@12 r0 | 67.7 / 2.1 |
| toggle.checkbox.on | light | right | -31.5 / -22 | -66 / -67 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | -35.5 / -40.8 |
| toggle.checkbox.disabled | light | bottom | -3.3 / -5.1 | -11.1 / -19.5 | 0 / 0 | 0 / 0 | – / – | -0.4@1 r0 / -0.5@1 r0 | – / – |
| toggle.checkbox.disabled | light | left | -23.5 / -45.7 | -33 / -9.5 | 0 / 78.5 | 0 / 78.5 | – / – | -9@3 r3 / 0@12 r0 | -9 / 0.3 |
| toggle.checkbox.disabled | light | right | -9 / -9 | -19 / -27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -10 / -16.5 |
| stepper | light | top | -10.5 / -1.5 | -30 / -23 | 0 / 0 | 0 / 0 | – / – | -8@3 r3 / -8@3 r3 | – / – |
| stepper | light | bottom | -51 / -1.5 | -62 / -23 | 0 / 0 | 0 / 0 | – / – | -8@2 r2 / -8@2 r2 | – / – |
| stepper | light | left | 0 / 0 | -19 / -19 | 0 / 0 | 0 / 0 | – / – | -8@2 r3 / -8@3 r3 | – / – |
| stepper | light | right | 0 / 0 | -19 / -19 | 0 / 0 | 0 / 0 | – / – | -8@2 r3 / -8@3 r3 | – / – |
| slider | light | top | 0 / 0 | 124 / 127 | 0 / 0 | 0 / 0 | – / – | -4@1 r5 / -7@1 r5 | – / – |
| slider | light | bottom | 0 / 0 | 124 / 127 | 0 / 0 | 0 / 0 | – / – | -10@1 r10 / -10@1 r7 | – / – |
| slider | light | left | 0 / -3.1 | 70 / 14.4 | 0 / 6.5 | 0 / 11 | – / – | -7@1 r6 / -7@1 r6 | – / 127 |
| slider | light | right | 0 / -3 | 70 / 14 | 0 / 0 | 0 / 0 | – / – | -8@1 r6 / -7@1 r6 | – / 127 |
| slider.disabled | light | top | 0 / 0 | 124 / 63 | 0 / 0 | 0 / 0 | – / – | -5@1 r4 / -3.4@1 r4 | – / – |
| slider.disabled | light | bottom | 0 / 0 | 124 / 63 | 0 / 0 | 0 / 0 | – / – | -10@1 r10 / -5@1 r6 | – / – |
| slider.disabled | light | left | 0 / -1.2 | 70 / 6.8 | 0 / 3 | 0 / 5 | – / – | -8@1 r8 / -3@2 r4 | – / 63 |
| slider.disabled | light | right | 0 / -1 | 70 / 7 | 0 / 0 | 0 / 0 | – / – | -8@1 r7 / -3@2 r4 | – / 63 |
| picker.segmented | light | top | 1.9 / -10.3 | -22 / 88 | -19.6 / 0.3 | 27 / 0.4 | – / – | 0@12 r0 / -1.9@2 r2 | -5 / 81.4 |
| picker.segmented | light | bottom | 1.9 / -9.3 | -22 / 90 | -19.6 / 0.3 | 27 / 0.4 | – / – | 0@12 r0 / -1.9@2 r2 | 3.6 / 66.2 |
| picker.segmented | light | left | -21 / -58.1 | -29 / -70.9 | 0 / 2.5 | 0 / 3 | – / – | -8@12 r12 / -1.9@12 r12 | -74.2 / -52.2 |
| picker.segmented | light | right | -23 / -17.2 | -38 / -89.7 | 0 / 0 | 0 / 0.5 | – / – | -8@12 r12 / -1.9@11 r11 | -45 / -25.1 |
| picker.segmented.disabled | light | top | 0.8 / -5.1 | -14.5 / 33.7 | -12.6 / 0 | 17.3 / 0 | – / – | 0@12 r0 / -1.9@2 r2 | -6.2 / 37.3 |
| picker.segmented.disabled | light | bottom | 0.8 / -4.6 | -14.5 / 34.5 | -12.6 / -0.1 | 17.3 / 0.1 | – / – | 0@12 r0 / -1.9@2 r2 | -2 / 33.2 |
| picker.segmented.disabled | light | left | -3 / -23.9 | -37 / -29.8 | 0 / 1 | 0 / 1 | – / – | -14@1 r12 / -1.9@12 r12 | -19.8 / -22.2 |
| picker.segmented.disabled | light | right | 9.5 / -7 | -36 / -37.8 | 0 / 0.5 | 0 / 1 | 0 / – | -17@1 r12 / -1.9@11 r11 | -15.5 / -11.1 |
| picker.menu | light | bottom | 1 / 0.7 | -39 / -40 | 0 / 0 | 0 / 0 | – / – | -8.2@1 r7 / -8.2@1 r7 | – / – |
| picker.menu | light | left | -21 / -60 | -29 / -79 | 0 / 0 | 0 / 0 | – / – | -8@12 r12 / -8@12 r12 | -75.5 / -62.8 |
| picker.menu | light | right | 12.5 / 2.5 | -88 / -60 | 0 / 0 | 0 / 0 | 0 / – | -8@12 r12 / -8@12 r12 | -24.2 / -17.8 |
| picker.menu.disabled | light | left | -8 / -17 | -35 / -22 | 0 / 0 | 0 / 0 | – / – | -7@1 r12 / -5@12 r12 | -15.3 / -19.3 |
| picker.menu.disabled | light | right | 2.5 / -1.5 | -35 / -34 | 0 / 0 | 0 / 0 | – / – | -10@1 r12 / -6@1 r12 | -10.3 / -8.2 |
| textfield.roundedBorder | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| textfield.roundedBorder | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| textfield.roundedBorder | light | left | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 48 / 46.8 |
| textfield.roundedBorder | light | right | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| textfield.roundedBorder.placeholder | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 104.5 / 104.2 |
| textfield.roundedBorder.placeholder | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 103 / 102.6 |
| textfield.roundedBorder.placeholder | light | left | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 49 / 45.8 |
| textfield.roundedBorder.placeholder | light | right | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| textfield.automatic | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| textfield.automatic | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| textfield.automatic | light | left | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 48 / 46.8 |
| textfield.automatic | light | right | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| searchfield | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| searchfield | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| searchfield | light | left | 0 / 0 | 108 / 106 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 103.2 / 94 |
| searchfield | light | right | 0 / 0 | 108 / 102 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -8@1 r1 | 109 / 109 |
| disclosure.closed | light | bottom | 5.1 / 5.4 | -46.1 / -46.6 | 0 / 0 | 0 / 0 | 0 / 0 | -0.8@1 r0 / -0.9@1 r0 | – / – |
| disclosure.closed | light | left | -71 / -54 | -71 / -54 | 0 / 0 | 0 / 0 | – / – | -5@1 r1 / 0@12 r0 | -34.5 / -34.2 |
| disclosure.closed | light | right | 1.5 / 6.5 | -30 / -34 | 0 / 0 | 0 / 0 | – / 0 | -3@1 r1 / -5@1 r1 | -53.2 / -47.5 |
| disclosure.open | light | top | -1 / 0 | -13.8 / -0.2 | 0 / 0 | 0 / 0 | – / – | -5.7@2 r3 / -14.4@1 r10 | 0 / – |
| disclosure.open | light | bottom | -3.8 / -4.8 | -48.2 / -56.5 | 0 / 0 | 0 / 0 | – / – | -0.8@1 r0 / -0.9@1 r0 | -4.3 / -4.5 |
| button.glass.cjk | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 26.5 / 39.2 |
| button.glass.cjk | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 5.6 / 8.1 |
| button.glass.cjk | light | left | 0 / -5 | -63 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.7 / 67 |
| button.glass.cjk | light | right | 0 / -11 | -63 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.7 / 67 |
| textfield.cjk | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 105.5 / 105.6 |
| textfield.cjk | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 106.5 / 106.7 |
| textfield.cjk | light | left | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 20 / 17.7 |
| textfield.cjk | light | right | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 | 109 / 109 |
| label.cjk | light | bottom | 31.9 / 36 | -13.2 / -15.4 | 0 / 0 | 0 / 0 | 0 / 0 | -2.5@1 r1 / -2.9@1 r1 | – / – |
| label.cjk | light | left | 32 / 4 | -84 / -33 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | -23.5 / -41 |
| label.cjk | light | right | 1.5 / -3 | -78 / -69 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -29 / -33 |
| toggle.switch.off | dark | top | -65 / -58.5 | 9.5 / 31.4 | 0 / 3.1 | 0 / 3.1 | – / – | -2.4@1 r5 / 0@12 r0 | 97.2 / 109.6 |
| toggle.switch.off | dark | bottom | -67.5 / -58.3 | 6.1 / 31.4 | 0 / 3.1 | 0 / 3.1 | – / – | -4.7@1 r11 / 0@12 r0 | 97 / 110 |
| toggle.switch.off | dark | left | -104 / -95.6 | 7 / 30.4 | 0 / 5 | 0 / 5 | – / – | -4@1 r8 / 0@12 r0 | 111 / 127 |
| toggle.switch.off | dark | right | 0 / 0 | 12 / 30.2 | 0 / -1 | 0 / 2 | – / – | 0@12 r0 / 0@12 r0 | 11 / 31.4 |
| toggle.switch.on | dark | top | -86.1 / -59.1 | -18.3 / 38 | 137.6 / 26.6 | 139.2 / 26.6 | – / – | -2.4@1 r5 / 0@12 r0 | 92.9 / 115.6 |
| toggle.switch.on | dark | bottom | -88.2 / -59.1 | -21.1 / 38 | 133.6 / 26.6 | 134.9 / 26.6 | – / – | -4.8@1 r11 / 0@12 r0 | 92.8 / 115.9 |
| toggle.switch.on | dark | left | 1.2 / 0 | -14.4 / 37.1 | -1 / -0.5 | 3.5 / 1 | – / – | 0@12 r0 / 0@12 r0 | -17 / 38 |
| toggle.switch.on | dark | right | -127.6 / -89 | -19.6 / 35.7 | 194 / 38.5 | 195 / 40 | – / – | -4@1 r8 / 0@12 r0 | 108 / 127 |
| toggle.switch.disabled | dark | top | -79.5 / -29.5 | -7.9 / 18.7 | 86.7 / 13.3 | 87.2 / 13.3 | – / – | -2.4@1 r5 / 0@12 r0 | 95 / 57.3 |
| toggle.switch.disabled | dark | bottom | -82 / -29.5 | -11.1 / 18.7 | 84.1 / 13.3 | 84.7 / 13.3 | – / – | -4.8@1 r11 / 0@12 r0 | 94.9 / 57.5 |
| toggle.switch.disabled | dark | left | 0.6 / 0 | -5 / 18.2 | -1 / -0.5 | 1.5 / 1 | – / – | 0@12 r0 / 0@12 r0 | -6.5 / 18.7 |
| toggle.switch.disabled | dark | right | -119.9 / -44.3 | -10.8 / 17.7 | 123 / 19.5 | 125 / 20 | – / – | -4@1 r8 / 0@12 r0 | 109.2 / 63 |
| toggle.checkbox.off | dark | top | -8.6 / -5.3 | 21.2 / 20.1 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | – / – |
| toggle.checkbox.off | dark | bottom | 16.9 / 16.9 | 47.8 / 57.2 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| toggle.checkbox.off | dark | left | 0 / 38.1 | 13 / -49.9 | 0 / -1 | 0 / 2 | – / 0 | 0@12 r0 / 0@12 r0 | 13 / -88 |
| toggle.checkbox.off | dark | right | 0 / 66 | 12 / 98 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 | 36 / 47.2 |
| toggle.checkbox.on | dark | top | -8.6 / -5.3 | 21.2 / 20.1 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | – / – |
| toggle.checkbox.on | dark | bottom | 16.9 / 16.9 | 47.8 / 57.2 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| toggle.checkbox.on | dark | left | -132.3 / -113.5 | -15.4 / -22.3 | 220.5 / 194 | 220.5 / 194 | – / – | 0@12 r0 / 0@12 r0 | 70.8 / 2.1 |
| toggle.checkbox.on | dark | right | 0 / 66 | 12 / 98 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 | 36 / 47.2 |
| toggle.checkbox.disabled | dark | bottom | 5.4 / 6.8 | 13.5 / 22.9 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | – / – |
| toggle.checkbox.disabled | dark | left | -28 / -45.7 | 10 / -9.5 | 0 / 78.5 | 0 / 78.5 | – / – | 0@12 r0 / 0@12 r0 | 28.2 / 0.3 |
| toggle.checkbox.disabled | dark | right | 17.5 / 27 | 29 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 14 / 19 |
| stepper | dark | top | -64 / -50 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| stepper | dark | bottom | -94.5 / -89.5 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 18.8 / 18.8 |
| stepper | dark | left | 0 / -10.3 | 21.3 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | – / – |
| stepper | dark | right | 0 / -10.3 | 21.3 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | – / – |
| slider | dark | top | 0 / 0 | 109 / 127 | 0 / 0 | 0 / 0 | – / – | -5@1 r6 / -7@1 r5 | – / – |
| slider | dark | bottom | 0 / 0 | 109 / 127 | 0 / 0 | 0 / 0 | – / – | -10@1 r12 / -10@1 r7 | – / – |
| slider | dark | left | 0 / -3.1 | 65 / 14.4 | 0 / 6.5 | 0 / 11 | – / – | -8@1 r10 / -7@1 r6 | – / 127 |
| slider | dark | right | 0 / -3 | 65 / 16 | 0 / 0 | 0 / 0 | – / – | -8@1 r10 / -7@1 r6 | – / 127 |
| slider.disabled | dark | top | 0 / 0 | 109 / 63 | 0 / 0 | 0 / 0 | – / – | -5@1 r6 / -3.4@1 r4 | – / – |
| slider.disabled | dark | bottom | 0 / 0 | 109 / 63 | 0 / 0 | 0 / 0 | – / – | -10@1 r12 / -5@1 r6 | – / – |
| slider.disabled | dark | left | 0 / -1.2 | 65 / 6.8 | 0 / 3 | 0 / 5 | – / – | -8@1 r10 / -3@2 r4 | – / 63 |
| slider.disabled | dark | right | 0 / -1 | 65 / 8 | 0 / 0 | 0 / 0 | – / – | -8@1 r10 / -3@2 r4 | – / 63 |
| picker.segmented | dark | top | 3.1 / -3.6 | -11.5 / 28.7 | -18.6 / -0.4 | 25.6 / 0.5 | – / – | 0@12 r0 / -2.8@2 r2 | 2.9 / 54.9 |
| picker.segmented | dark | bottom | 3.1 / -3.3 | -11.5 / 29.3 | -18.6 / -0.4 | 25.6 / 0.5 | – / – | 0@12 r0 / -2.8@2 r2 | 11 / 60.7 |
| picker.segmented | dark | left | 0 / 105.8 | 11 / 103 | 0 / 1 | 0 / 1 | – / -0 | 0@12 r0 / -2.8@12 r12 | 11 / 74.4 |
| picker.segmented | dark | right | 0 / 72.8 | 11 / 112 | 0 / 1 | 0 / 1 | – / -0 | 0@12 r0 / -2.8@11 r11 | 11 / 37.6 |
| picker.segmented.disabled | dark | top | 1.6 / -1.8 | -0 / 9.2 | -12.4 / -0.4 | 17 / 0.5 | – / – | 0@12 r0 / -2.8@2 r2 | 6.5 / 22 |
| picker.segmented.disabled | dark | bottom | 1.6 / -1.5 | -0 / 9.5 | -12.4 / -0.3 | 17 / 0.4 | – / – | 0@12 r0 / -2.8@2 r2 | 10.3 / 25.3 |
| picker.segmented.disabled | dark | left | 0 / 42.7 | 11 / 39.9 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / -2.8@12 r12 | 11 / 28.2 |
| picker.segmented.disabled | dark | right | 0 / 29 | 11 / 43.2 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / -2.8@11 r11 | 11 / 13.2 |
| picker.menu | dark | top | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 36.9 / 36.2 |
| picker.menu | dark | bottom | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 49.4 / 47.4 |
| picker.menu | dark | left | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| picker.menu | dark | right | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 11 / 11 |
| picker.menu.disabled | dark | bottom | -0.7 / -1.6 | 17.2 / 16.7 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | – / – |
| picker.menu.disabled | dark | left | 32 / 29 | 37 / 29 | 0 / 0 | 0 / 0 | 0 / 0 | 5@12 r0 / 5@12 r0 | 19.8 / 24.2 |
| picker.menu.disabled | dark | right | 4.5 / 2 | 18 / 36 | 0 / 0 | 0 / 0 | 0 / – | 5@12 r0 / 5@12 r0 | 5 / 10 |
| textfield.roundedBorder | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| textfield.roundedBorder | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| textfield.roundedBorder | dark | left | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -13.5 / -11.8 |
| textfield.roundedBorder | dark | right | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| textfield.roundedBorder.placeholder | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -81.2 / -82 |
| textfield.roundedBorder.placeholder | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -78.9 / -80.5 |
| textfield.roundedBorder.placeholder | dark | left | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 1.5 / 0.5 |
| textfield.roundedBorder.placeholder | dark | right | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| textfield.automatic | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| textfield.automatic | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| textfield.automatic | dark | left | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -13.5 / -11.8 |
| textfield.automatic | dark | right | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| searchfield | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| searchfield | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| searchfield | dark | left | 2 / 2 | -86 / -86 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -80 / -74.5 |
| searchfield | dark | right | 2 / 5 | -86 / -83 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 | -88 / -88 |
| disclosure.closed | dark | bottom | 0.7 / 3.4 | 51.2 / 54.1 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 | – / – |
| disclosure.closed | dark | left | 119 / 107 | 119 / 54 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 42 / 34.2 |
| disclosure.closed | dark | right | 68 / 55 | 54 / 13 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 67.2 / 59.2 |
| disclosure.open | dark | top | 2.2 / 2.5 | 16.7 / 14.1 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 | 0 / 0 |
| disclosure.open | dark | bottom | 9.2 / 13.7 | 54.8 / 67.3 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 6.4 / 6.5 |
| button.glass.cjk | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 57.9 / 54 |
| button.glass.cjk | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 58.8 / 55 |
| button.glass.cjk | dark | left | 0 / -2 | -63 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| button.glass.cjk | dark | right | 0 / -5 | -63 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| textfield.cjk | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -83.7 / -84.1 |
| textfield.cjk | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -84.4 / -85.1 |
| textfield.cjk | dark | left | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 14 / 8.8 |
| textfield.cjk | dark | right | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -88 / -88 |
| label.cjk | dark | bottom | -36.1 / -37.4 | 14.9 / 17.6 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | – / – |
| label.cjk | dark | left | 27 / 67.5 | 101 / 56 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 29.5 / 49.2 |
| label.cjk | dark | right | 39.5 / 26.5 | 10 / 100 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 42.7 / 49 |
| glass.regular.rect | light | top | 19.8 / 21 | -20 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | -1@2 r0 / 0@12 r0 | 69 / 67 |
| glass.regular.rect | light | bottom | 17.9 / 21 | -23.9 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -5@2 r12 / -2@2 r2 | 71.7 / 67 |
| glass.regular.rect | light | left | 0 / 0 | -66 / -64 | 0 / 0 | 0 / 0 | – / – | -3@1 r5 / 0@12 r0 | 70.2 / 67 |
| glass.regular.rect | light | right | 0 / 0 | -66 / -64 | 0 / 0 | 0 / 0 | – / – | -3@1 r5 / 0@12 r0 | 70.2 / 67 |
| glass.clear.rect | light | top | 89 / 81.7 | 122 / 112 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.rect | light | bottom | 89 / 81.7 | 122 / 112 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.rect | light | left | 0 / 0 | -64 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.rect | light | right | 0 / 0 | -64 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.regular.capsule | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 66.2 / 67 |
| glass.regular.capsule | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 70 / 67 |
| glass.regular.capsule | light | left | -3 / -11 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 67.5 / 67 |
| glass.regular.capsule | light | right | -3 / -11 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 67.5 / 67 |
| glass.clear.capsule | light | top | 89 / 81.8 | 122 / 112 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.capsule | light | bottom | 89 / 81.8 | 122 / 112 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.capsule | light | left | -2 / 0 | -60 / 25 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.capsule | light | right | -2 / 0 | -60 / 25 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.container.fusion | light | left | -2 / 0 | -61 / 67 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67.7 / 67 |
| glass.container.fusion | light | right | -2 / 0 | -61 / 67 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 | 67.7 / 67 |
| glass.regular.circle | light | top | 18 / 11 | -18 / -18 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 66.2 / 67 |
| glass.regular.circle | light | bottom | 16.5 / 5 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 70 / 67 |
| glass.regular.circle | light | left | -2 / -11 | -61 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 67.7 / 67 |
| glass.regular.circle | light | right | -2 / -11 | -61 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 67.7 / 67 |
| glass.regular.rect | dark | top | 29.7 / 28.5 | 28 / 39 | 0 / 0 | 0 / 0 | -0 / 0 | -1@5 r0 / 0@12 r0 | -5 / 9 |
| glass.regular.rect | dark | bottom | 27.8 / 28.5 | 27 / 39 | -0 / 0 | 0.1 / 0 | -0 / 0 | -7@3 r12 / -2@3 r3 | -3 / 9 |
| glass.regular.rect | dark | left | 0 / 0 | -69 / -64 | 0 / 0 | 0 / 0 | – / – | -4@1 r7 / 0@12 r0 | -3.5 / 9 |
| glass.regular.rect | dark | right | 0 / 0 | -69 / -64 | 0 / 0 | 0 / 0 | – / – | -4@1 r7 / 0@12 r0 | -3.5 / 9 |
| glass.clear.rect | dark | top | 89 / 81.7 | 122 / 112 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.rect | dark | bottom | 89 / 81.7 | 122 / 112 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.rect | dark | left | 0 / 0 | -64 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.rect | dark | right | 0 / 0 | -64 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.regular.capsule | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 8 / 9 |
| glass.regular.capsule | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 10 / 9 |
| glass.regular.capsule | dark | left | -1 / -5 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 9 / 9 |
| glass.regular.capsule | dark | right | -1 / -5 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 9 / 9 |
| glass.clear.capsule | dark | top | 89 / 81.8 | 122 / 112 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.capsule | dark | bottom | 89 / 81.8 | 122 / 112 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.capsule | dark | left | -2 / 0 | -60 / 25 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.clear.capsule | dark | right | -2 / 0 | -60 / 25 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 27 / 27 |
| glass.regular.circle | dark | top | 27 / 23 | 38 / 33 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 8 / 9 |
| glass.regular.circle | dark | bottom | 25.5 / 19 | 37 / 29 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 10 / 9 |
| glass.regular.circle | dark | left | -1 / -5 | -61 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 9.2 / 9 |
| glass.regular.circle | dark | right | -1 / -5 | -61 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 9.2 / 9 |
| sidebar | light | top | 0 / 0 | -29.5 / -25 | 0 / 0 | 0 / 0 | – / – | 70@12 r0 / 9@12 r0 | -29.5 / -25 |
| toolbar.group | light | top | 10.5 / 13 | 88 / 89 | 0 / 0 | 0 / 0 | 0 / 0 | 107@7 r0 / 107@7 r0 | 112.2 / 114 |
| toolbar.group | light | bottom | 5 / 13 | 86 / 87 | 0 / 0 | 0 / 0 | 0 / 0 | 104@4 r0 / 104@2 r0 | 114.3 / 114 |
| toolbar.group | light | left | -0.2 / -3 | 49 / 50 | 1 / 0 | 1 / 0 | – / – | 106@1 r0 / 107@4 r0 | 112.5 / 114 |
| toolbar.group | light | right | -0.2 / -5 | 49 / 52 | 1 / 0 | 1 / 0 | – / – | 106@1 r0 / 107@6 r0 | 112.5 / 114 |
| sheet (sheet) | light | top | 0 / 0 | 73 / 73 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 96 / 96 |
| sheet (sheet) | light | bottom | 0 / 0 | 96 / 96 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 96 / 96 |
| sheet (sheet) | light | left | 0 / 0 | 96 / 96 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 96 / 96 |
| sheet (sheet) | light | right | 0 / 0 | 96 / 96 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 96 / 96 |
| alert (alert) | light | top | 18 / 19 | 74.5 / 75 | 0.5 / 0 | 0.5 / 0 | -0.02 / 0 | 0@12 r0 / 0@12 r0 | 53 / 56 |
| alert (alert) | light | bottom | 16.8 / 19 | 73.8 / 75 | 0.2 / 0 | 0.3 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 | 57 / 56 |
| alert (alert) | light | left | 0 / 0 | 53 / 56 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 55.5 / 56 |
| alert (alert) | light | right | 0 / 0 | 53 / 56 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 55.5 / 56 |
| menu (menu) | light | top | 21.2 / 19.5 | 95.7 / 96 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -5@1 r3 | -22.3 / -22.3 |
| menu (menu) | light | bottom | 19.2 / 19.5 | 94.7 / 96 | 0 / 0 | 0.1 / 0 | 0 / 0 | 0@12 r0 / -16@1 r7 | 75 / 76 |
| menu (menu) | light | left | -0.5 / 0 | 71 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / -10@1 r5 | 73.7 / 76 |
| menu (menu) | light | right | -0.5 / 0 | 71 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / -10@1 r5 | 73.7 / 76 |
| sidebar | dark | top | 0 / 0 | -22.3 / 20 | 0 / 0 | 0 / 0 | – / – | -46.9@12 r12 / -16@12 r12 | -22.3 / 20 |
| toolbar.group | dark | top | 34.6 / 35 | -2.2 / -2 | 0 / 0 | 0.5 / 0 | -0.01 / 0 | -69.5@8 r8 / -70@8 r8 | -39.5 / -38 |
| toolbar.group | dark | bottom | 42.5 / 35 | 11.3 / -2 | 0 / 0 | 0 / 0 | 0 / 0 | -70.5@5 r8 / -71@3 r8 | -36 / -38 |
| toolbar.group | dark | left | -2.2 / -3 | -107 / -106 | 1 / 0 | 1 / 0 | – / – | -69.5@4 r4 / -70@4 r4 | -38.5 / -38 |
| toolbar.group | dark | right | -2.2 / -6 | -107 / -105 | 1 / 0 | 1 / 0 | – / – | -70.1@1 r7 / -70@6 r6 | -38.5 / -38 |
| sheet (sheet) | dark | top | 19.7 / 19 | -15.4 / -16.6 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | -35.1 / -35.6 |
| sheet (sheet) | dark | bottom | 0 / 0 | -35.1 / -35.6 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -35.1 / -35.6 |
| sheet (sheet) | dark | left | 0 / 0 | -35.1 / -35.6 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -35.1 / -35.6 |
| sheet (sheet) | dark | right | 0 / 0 | -35.1 / -35.6 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -35.1 / -35.6 |
| alert (alert) | dark | top | 33.9 / 32 | 58.4 / 55 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 | 21 / 23 |
| alert (alert) | dark | bottom | 32.5 / 32 | 57.8 / 55 | 0.5 / 0 | 0.5 / 0 | -0.01 / 0 | 0@12 r0 / 0@12 r0 | 23 / 23 |
| alert (alert) | dark | left | 0 / 0 | 21 / 23 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 22.2 / 23 |
| alert (alert) | dark | right | 0 / 0 | 21 / 23 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 22.2 / 23 |
| menu (menu) | dark | top | 29.7 / 28.5 | 26.2 / 24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -6@1 r3 | -22.3 / -22.3 |
| menu (menu) | dark | bottom | 29.2 / 28.5 | 26.2 / 24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -17@1 r7 | -5 / -6 |
| press.button.glass | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 60.7 / 62.6 |
| press.button.glass | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | 12.7 / 16.1 |
| press.button.glass | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.7 / 67 |
| press.button.glass | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 66.7 / 67 |
| press.button.glassProminent | light | top | 24.5 / 23.2 | -44.5 / -44.5 | -12 / -19 | 36.5 / 43 | – / – | 0@12 r0 / 0@12 r0 | -23.8 / -18 |
| press.button.glassProminent | light | bottom | 24.5 / 23.2 | -44.5 / -44.5 | -12.5 / -19 | 37.5 / 43 | – / – | -1@8 r0 / -2@2 r2 | 11.4 / 15.5 |
| press.button.glassProminent | light | left | -0.8 / -0.8 | -51.8 / -51.3 | -23 / -28.5 | 45 / 56 | – / – | 0@12 r0 / 0@12 r0 | -26.7 / -21.4 |
| press.button.glassProminent | light | right | -0.8 / -1.6 | -51.8 / -51.9 | -23 / -32 | 45 / 62 | – / – | 0@12 r0 / 0@12 r0 | -26.7 / -21.4 |
| press.toggle.switch | light | top | -108.1 / -59.5 | -26.7 / 31.8 | 170.6 / 23.1 | 171.8 / 23.1 | – / – | -2.4@1 r7 / 0@12 r0 | 115.4 / 113.4 |
| press.toggle.switch | light | bottom | -110.1 / -59.4 | -29.3 / 31.8 | 166.9 / 23.1 | 168.3 / 23.1 | – / – | -4.8@1 r12 / 0@12 r0 | 115.3 / 113.7 |
| press.toggle.switch | light | left | 16.7 / -0.9 | -7.7 / 4.9 | -91.5 / -16 | 160 / 31 | – / 0 | 0@12 r0 / 0@12 r0 | -25.1 / 31.8 |
| press.toggle.switch | light | right | -106.7 / -95.2 | -11.6 / 30.9 | 104 / 36.5 | 167.5 / 37 | – / – | -4@1 r8 / 0@12 r0 | 127 / 127 |
| press.slider | light | top | 0 / 0 | 124 / 127 | 0 / 0 | 0 / 0 | – / – | -4@1 r5 / -7@1 r5 | – / – |
| press.slider | light | bottom | 0 / 0 | 123 / 127 | 0 / 0 | 0 / 0 | – / – | -9@1 r10 / -10@1 r7 | – / – |
| press.slider | light | left | 0 / -3.1 | 70 / 14.4 | 0 / 6.5 | 0 / 11 | – / – | -6@1 r7 / -7@1 r6 | – / 127 |
| press.slider | light | right | 0 / -3 | 70 / 14 | 0 / 0 | 0 / 0 | – / – | -8@1 r8 / -7@1 r6 | – / 127 |
| press.segmented | light | top | 0 / 0 | -24.4 / 127 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / -1.9@2 r2 | 27.1 / 58.1 |
| press.segmented | light | bottom | 0 / 0 | -24.4 / 127 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / -1.9@2 r2 | 48.9 / 12.3 |
| press.segmented | light | left | 3 / -4 | -21.5 / 18.1 | -13 / 0.5 | 26 / 1 | – / – | -8@12 r12 / -1.9@12 r12 | -24.4 / 127 |
| press.segmented | light | right | 3 / -4 | -21.5 / 12.1 | -13 / 0.5 | 26 / 1 | – / – | -8@12 r12 / -1.9@12 r12 | -24.4 / 127 |
| press.button.glass (press.button.glass) | light | top | 23.2 / 21.9 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 42.1 / 43.1 |
| press.button.glass (press.button.glass) | light | bottom | 21.5 / 22 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 | -3.7 / 1.6 |
| press.button.glass (press.button.glass) | light | left | -3 / -1 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 47.7 / 47 |
| press.button.glass (press.button.glass) | light | right | -3 / -5 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 47.7 / 47 |
| press.button.glassProminent (press.button.glassProminent) | light | top | 27.4 / 26.2 | -44.5 / -44.5 | 4 / -3.5 | 28.5 / 28 | – / – | 0@12 r0 / 0@12 r0 | -40.5 / -34.5 |
| press.button.glassProminent (press.button.glassProminent) | light | bottom | 27.4 / 26.2 | -44.5 / -44.5 | 3 / -3.5 | 28 / 28 | – / – | -1@8 r0 / -2@2 r2 | -1.2 / 2.9 |
| press.button.glassProminent (press.button.glassProminent) | light | left | -0.8 / -0.1 | -51.8 / -51.3 | -14 / -20 | 27 / 39 | – / – | -1@1 r0 / 0@12 r0 | -43.8 / -38.4 |
| press.button.glassProminent (press.button.glassProminent) | light | right | -0.8 / -0.1 | -51.8 / -51.9 | -14 / -23 | 27 / 45 | – / – | -1@1 r0 / 0@12 r0 | -43.8 / -38.4 |
| press.toggle.switch (press.toggle.switch) | light | top | -6.2 / 10.1 | -28.9 / -26.3 | 0 / 13 | 0 / 26.1 | – / – | 0@12 r0 / 0@12 r0 | -36.1 / 23 |
| press.toggle.switch (press.toggle.switch) | light | bottom | -8 / 8.6 | -31.2 / -27.3 | -0.1 / 13 | 0.1 / 26.1 | – / – | -6@5 r9 / -9@5 r10 | -25.2 / 38.8 |
| press.toggle.switch (press.toggle.switch) | light | left | 17.4 / 2.7 | -17.1 / 9.7 | -41.5 / -13.5 | 81 / 25.5 | – / -0.04 | 0@12 r0 / 0@12 r0 | -39.1 / 4.5 |
| press.toggle.switch (press.toggle.switch) | light | right | -15.3 / -32.3 | -18 / -32 | 2.5 / 1.5 | 2.5 / 3.5 | – / – | -3@1 r2 / -9@1 r6 | -0.5 / 9.2 |
| press.slider (drag.slider) | light | top | -18.5 / -0.5 | -30 / -37 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | -0.8 / -0.8 |
| press.slider (drag.slider) | light | bottom | -20.5 / -2 | -33 / -37 | 0 / 0 | 0 / 0 | – / – | -9@5 r10 / -9@6 r10 | -0.8 / 7 |
| press.slider (drag.slider) | light | left | -29.4 / -26 | -22 / -38 | -7 / 0 | 7 / 0 | – / – | -5@1 r3 / -11@1 r7 | 13.9 / 7 |
| press.slider (drag.slider) | light | right | -30 / -26 | -22 / -38 | 0 / 0 | 0 / 0 | – / – | -5@1 r3 / -11@1 r7 | 13.9 / 7 |
| press.segmented (press.segmented) | light | top | 3.1 / -11.7 | -21.8 / -19 | -14.8 / 9.5 | 20.5 / 20.5 | – / – | 0@12 r0 / 0@12 r0 | -28.5 / -4.9 |
| press.segmented (press.segmented) | light | bottom | 3.1 / 2.4 | -21.8 / -32 | -14.8 / 6 | 20.4 / 16 | – / – | 0@12 r0 / -6@6 r12 | -21.6 / -4.9 |
| press.segmented (press.segmented) | light | left | 3 / -12.9 | -21.5 / -26.9 | -13 / -1.5 | 26 / 2 | – / – | -8@12 r12 / -5.9@1 r12 | -24.4 / -4.9 |
| press.segmented (press.segmented) | light | right | 3 / -17.9 | -23 / -27.9 | 0 / -0.5 | 0 / 1 | – / – | 0@12 r0 / -5.9@1 r12 | -26 / -4.9 |
| press.button.glass | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 16.3 / 16.3 |
| press.button.glass | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 57 / 55.8 |
| press.button.glass | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| press.button.glass | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 8.2 / 9 |
| press.button.glassProminent | dark | top | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 0.5 / 0.4 |
| press.button.glassProminent | dark | bottom | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | -1@9 r0 / -2@3 r3 | 46.5 / 39.1 |
| press.button.glassProminent | dark | left | -0.7 / -1.4 | -57 / -62 | -127.5 / -131 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 | -8.7 / -6.6 |
| press.button.glassProminent | dark | right | -0.7 / -3.5 | -57 / -60 | -127.5 / -135 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 | -8.7 / -6.6 |
| press.toggle.switch | dark | top | -88.7 / -55.6 | -18.3 / 38 | 142 / 25 | 143.6 / 25 | – / – | -2.4@1 r5 / 0@12 r0 | 98.6 / 114.3 |
| press.toggle.switch | dark | bottom | -91 / -55.6 | -21.2 / 38 | 138.1 / 25 | 139.6 / 25 | – / – | -4.9@1 r11 / 0@12 r0 | 98.5 / 114.6 |
| press.toggle.switch | dark | left | 14.1 / -0.9 | -1.8 / 6.1 | -84 / -17 | 148 / 33 | – / 0 | 0@12 r0 / 0@12 r0 | -17.1 / 38 |
| press.toggle.switch | dark | right | -90.5 / -89 | -7.1 / 37.1 | 79.5 / 39.5 | 141 / 40 | – / – | -4@2 r9 / 0@12 r0 | 108 / 127 |
| press.slider | dark | top | 0 / 0 | 109 / 127 | 0 / 0 | 0 / 0 | – / – | -5@1 r6 / -7@1 r5 | – / – |
| press.slider | dark | bottom | 0 / 0 | 109 / 127 | 0 / 0 | 0 / 0 | – / – | -10@1 r12 / -10@1 r7 | – / – |
| press.slider | dark | left | 0 / -3.1 | 65 / 14.4 | 0 / 6.5 | 0 / 11 | – / – | -8@1 r10 / -7@1 r6 | – / 127 |
| press.slider | dark | right | 0 / -3 | 65 / 16 | 0 / 0 | 0 / 0 | – / – | -8@1 r10 / -7@1 r6 | – / 127 |
| press.segmented | dark | top | 0 / 0 | -15.4 / 42.4 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / -2.8@2 r2 | 32.7 / 64 |
| press.segmented | dark | bottom | 0 / 0 | -15.4 / 42.4 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / -2.8@2 r2 | 53.1 / 81.2 |
| press.segmented | dark | left | 4.5 / 0 | -10.9 / 41.4 | -13 / -0.5 | 26 / 1 | – / – | 11@12 r0 / -2.8@12 r12 | -15.4 / 42.4 |
| press.segmented | dark | right | 4.5 / 0 | -10.9 / 41.4 | -13 / -0.5 | 26 / 1 | – / – | 11@12 r0 / -2.8@12 r12 | -15.4 / 42.4 |
| press.button.glass (press.button.glass) | dark | top | 27 / 29.9 | 57 / 59.9 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 | 34.9 / 35.1 |
| press.button.glass (press.button.glass) | dark | bottom | 25.5 / 30 | 56 / 60 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 | 68.6 / 67.8 |
| press.button.glass (press.button.glass) | dark | left | -3 / 3 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 28.2 / 29 |
| press.button.glass (press.button.glass) | dark | right | -2 / 0 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 | 28.2 / 29 |
| press.button.glassProminent (press.button.glassProminent) | dark | top | 21.8 / 22 | 29.2 / 30.8 | 0 / -0.5 | 0 / 1 | – / – | 0@12 r0 / 0@12 r0 | 14.2 / 14.1 |
| press.button.glassProminent (press.button.glassProminent) | dark | bottom | 21.8 / 22 | 29.2 / 30.8 | 0 / -0.5 | 0 / 1 | – / – | -1@9 r0 / -2@3 r3 | 56.7 / 48.6 |
| press.button.glassProminent (press.button.glassProminent) | dark | left | -0.7 / -2.3 | -57 / -62 | -127.5 / -130 | 255 / 254 | – / – | -1@1 r0 / 0@12 r0 | 5.6 / 7.9 |
| press.button.glassProminent (press.button.glassProminent) | dark | right | -0.7 / -4.4 | -57 / -60 | -127.5 / -134 | 255 / 254 | – / – | -1@1 r0 / 0@12 r0 | 5.6 / 7.9 |
| press.toggle.switch (press.toggle.switch) | dark | top | -88.7 / 13.2 | -18.3 / -26.3 | 142 / 12.6 | 143.6 / 25.3 | – / – | -2.4@1 r5 / 0@12 r0 | 98.6 / 8.4 |
| press.toggle.switch (press.toggle.switch) | dark | bottom | -91 / 9.3 | -21.2 / -29.6 | 138.1 / 13 | 139.6 / 26.1 | – / – | -4.9@1 r11 / -24@5 r11 | 98.5 / 44.3 |
| press.toggle.switch (press.toggle.switch) | dark | left | 14.1 / 7.8 | -1.8 / 11.6 | -84 / -12.5 | 148 / 25.5 | – / -0.08 | 0@12 r0 / 0@12 r0 | -17.1 / -4 |
| press.toggle.switch (press.toggle.switch) | dark | right | -90.5 / -27.4 | -7.1 / -43 | 79.5 / 1 | 141 / 2.5 | – / – | -4@2 r9 / -23@1 r7 | 108 / 8 |
| press.slider (drag.slider) | dark | top | -18 / 5 | -30 / -37 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 | 0.5 / -15.5 |
| press.slider (drag.slider) | dark | bottom | -23.5 / -2 | -39 / -37 | 0 / 0 | 0 / 0 | – / – | -23@5 r12 / -24@6 r11 | 0.2 / 7 |
| press.slider (drag.slider) | dark | left | -25.8 / -22 | -32 / -38 | -5.5 / 0 | 5.5 / 0 | – / – | -13@1 r4 / -24@2 r8 | 11 / 7 |
| press.slider (drag.slider) | dark | right | -26 / -22 | -32 / -38 | 0 / 0 | 0 / 0 | – / – | -13@1 r4 / -24@2 r8 | 11 / 7 |
| press.segmented (press.segmented) | dark | top | 0.6 / -11.7 | 9.1 / -19 | -14 / 9.5 | 19.3 / 20.5 | – / – | 0@12 r0 / 0@12 r0 | 16.4 / -5.8 |
| press.segmented (press.segmented) | dark | bottom | 0.6 / 2.4 | 9.1 / -32 | -14 / 6 | 19.3 / 16 | – / – | 0@12 r0 / -6@6 r12 | 17.7 / -5.8 |
| press.segmented (press.segmented) | dark | left | 4.5 / -13.1 | -10.9 / -27.9 | -13 / -1 | 26 / 2 | – / – | 11@12 r0 / -6.8@1 r12 | -15.4 / -5.8 |
| press.segmented (press.segmented) | dark | right | 0 / -17 | 26 / -27.9 | 0 / -1 | 0 / 2 | – / – | 0@12 r0 / -6.8@1 r12 | 31 / -5.8 |

## Lensing (picture backdrop): how sharp, how the edge bends

Per glass shape, native / web: `sharp` the face's detail over the backdrop's (1 every line shown, less blurred); along its top and bottom, `pull` how much further in it shows what lies 4pt in (D(4), pt) and `reach` how far in the bend is 2pt or more (pt).

| slot | theme | sharp N / W | top pull N / W | top reach N / W | bottom pull N / W | bottom reach N / W |
|---|---|---|---|---|---|---|
| glass.clear.rect | light | 0.312 / 0.329 | 24.2 / 24.43 | 15.5 / 15.5 | 23.95 / 24 | 15.5 / 15.5 |
| glass.clear.capsule | light | 0.282 / 0.269 | 9.83 / 9.78 | 10.5 / 10.5 | 9.45 / 9.63 | 10.5 / 10.5 |
| glass.clear.rect | dark | 0.312 / 0.331 | 24.2 / 24.43 | 15.5 / 15.5 | 23.95 / 24 | 15.5 / 15.5 |
| glass.clear.capsule | dark | 0.286 / 0.28 | 9.83 / 9.78 | 10.5 / 10.5 | 9.45 / 9.63 | 10.5 / 10.5 |
