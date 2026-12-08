# macOS native A/B

Version 27.0 (Build 26A425), scale 1 (lengths in pixels, tolerances a point's worth); system accent sRGB dark/light (0, 122, 255). Native − web; severity is |delta| over the tolerance below. Colour (body ΔE2000) is read over the flat backdrop only.

Noise floor: native capture vs backdrop where no control lies, after converting from the display profile to sRGB: max 2, p99 1 levels; web max 0.

Tolerances: width 1, height 1, radius 1, ink.height 0.5, ink.width 2, ink.left 1, ink.baseline 0.5, ink.stroke 0.15, ink.colour 3, body.deltaE 2, edge.top.outline 6, edge.top.rim 4, edge.bottom.outline 6, edge.bottom.rim 4, shadow.depth 2, shadow.reach 2, opacity 0.05, scrim 3.

## Ranked (worst theme and backdrop per slot and metric)

| # | slot | metric | native | web | native − web | severity | where |
|---|---|---|---|---|---|---|---|
| 1 | press.slider | width | 219 | 83 | 136 | 136 | dark/picture |
| 2 | press.slider [drag.slider] | width | 219 | 127 | 92 | 92 | dark/picture/drag.slider |
| 3 | disclosure.open | ink.height | 28 | 9 | 19 | 38 | dark/picture |
| 4 | glass.clear.capsule | edge.bottom.outline | 94.9 | -86.9 | 181.8 | 30.3 | light/flat |
| 5 | glass.clear.capsule | edge.top.outline | 94.9 | -85.9 | 180.8 | 30.13 | light/flat |
| 6 | glass.regular.rect | edge.bottom.outline | -95.5 | 59 | -154.5 | 25.75 | light/flat |
| 7 | glass.regular.rect | edge.top.outline | -92 | 59 | -151 | 25.17 | light/flat |
| 8 | slider.disabled | width | 187 | 208 | -21 | 21 | dark/picture |
| 9 | button.glass.disabled.regular | ink.left | 15 | 35 | -20 | 20 | dark/picture |
| 10 | glass.regular.rect | edge.bottom.rim | 81.2 | 2.1 | 79.1 | 19.77 | dark/picture |
| 11 | button.glass.destructive.regular | ink.colour | (0, 0, 0) | (254, 57, 61) | 51.89 | 17.3 | light/flat |
| 12 | button.glass.destructive.large | ink.colour | (0, 0, 0) | (254, 57, 61) | 51.89 | 17.3 | light/flat |
| 13 | button.glass.destructive.extraLarge | ink.colour | (0, 0, 0) | (254, 57, 61) | 51.89 | 17.3 | light/flat |
| 14 | button.bordered.regular | ink.width | 39 | 6 | 33 | 16.5 | dark/picture |
| 15 | button.bordered.extraLarge | ink.width | 39 | 6 | 33 | 16.5 | dark/picture |
| 16 | picker.menu.disabled | width | 91 | 77 | 14 | 14 | dark/picture |
| 17 | glass.regular.rect | height | 113 | 100 | 13 | 13 | dark/picture |
| 18 | picker.menu.disabled | edge.top.outline | -74.6 | 2.1 | -76.7 | 12.78 | dark/picture |
| 19 | glass.container.fusion | edge.bottom.outline | -82.9 | -16.4 | -66.5 | 11.08 | light/flat |
| 20 | glass.regular.rect | ink.baseline | 2.5 | 8 | -5.5 | 11 | dark/picture |
| 21 | glass.container.fusion | edge.top.outline | -81.9 | -16.4 | -65.5 | 10.92 | light/flat |
| 22 | glass.regular.rect | radius | 25.16 | 15.03 | 10.13 | 10.13 | dark/picture |
| 23 | glass.regular.circle | edge.top.rim | -26.8 | -65.7 | 38.9 | 9.72 | light/picture |
| 24 | glass.clear.rect | edge.top.outline | 95 | 39 | 56 | 9.33 | dark/flat |
| 25 | glass.clear.rect | edge.bottom.outline | 95 | 39 | 56 | 9.33 | dark/flat |
| 26 | glass.regular.rect | body.deltaE | (200, 200, 199) | (137, 137, 137) | 18.39 | 9.2 | light/flat |
| 27 | glass.regular.circle | edge.bottom.rim | -17.5 | -52.5 | 35 | 8.75 | light/picture |
| 28 | glass.container.fusion | edge.top.rim | -31.8 | 2.9 | -34.7 | 8.68 | light/picture |
| 29 | button.glass.disabled.regular | ink.width | 34 | 17 | 17 | 8.5 | dark/picture |
| 30 | glass.container.fusion | edge.bottom.rim | -35.5 | -1.9 | -33.6 | 8.4 | light/flat |
| 31 | button.bordered.extraLarge | ink.baseline | 5 | 1 | 4 | 8 | dark/picture |
| 32 | button.bordered.extraLarge | ink.height | 9 | 5 | 4 | 8 | dark/picture |
| 33 | toggle.checkbox.disabled | height | 6 | 14 | -8 | 8 | dark/picture |
| 34 | glass.regular.rect | width | 248 | 240 | 8 | 8 | dark/picture |
| 35 | glass.clear.rect | body.deltaE | (155, 155, 155) | (112, 112, 112) | 15.71 | 7.86 | dark/flat |
| 36 | menu | radius | 17.95 | 10.93 | 7.02 | 7.02 | light/picture/menu |
| 37 | picker.menu.disabled | edge.top.rim | -24.3 | 2.8 | -27.1 | 6.78 | dark/picture |
| 38 | button.glass.disabled.regular | edge.bottom.rim | 23.4 | -3.2 | 26.6 | 6.65 | dark/picture |
| 39 | button.glassProminent.disabled.regular | edge.top.rim | 29.2 | 3.7 | 25.5 | 6.38 | dark/flat |
| 40 | button.glassProminent.disabled.regular | edge.bottom.rim | 22.4 | -3.1 | 25.5 | 6.38 | dark/picture |
| 41 | toggle.checkbox.disabled | opacity | 0.074 | 0.391 | -0.317 | 6.34 | dark/picture |
| 42 | button.glass.regular | edge.top.rim | 30.3 | 5.9 | 24.4 | 6.1 | dark/flat |
| 43 | button.glass.destructive.regular | edge.top.rim | 30.3 | 5.9 | 24.4 | 6.1 | dark/flat |
| 44 | button.glass.disabled.regular | ink.height | 9 | 6 | 3 | 6 | dark/picture |
| 45 | toggle.checkbox.disabled | width | 52 | 58 | -6 | 6 | dark/picture |
| 46 | glass.regular.rect | shadow.reach | 12 | 0 | 12 | 6 | light/flat |
| 47 | glass.regular.rect | edge.top.rim | 29.8 | 6 | 23.8 | 5.95 | dark/flat |
| 48 | button.glass.disabled.regular | edge.top.rim | 29.2 | 5.8 | 23.4 | 5.85 | dark/flat |
| 49 | button.glass.regular | edge.bottom.rim | 29.3 | 6.3 | 23 | 5.75 | dark/flat |
| 50 | button.glass.destructive.regular | edge.bottom.rim | 29.3 | 6.3 | 23 | 5.75 | dark/flat |
| 51 | glass.regular.circle | edge.top.outline | 11.3 | -22.8 | 34.1 | 5.68 | dark/picture |
| 52 | glass.clear.capsule | body.deltaE | (155, 155, 155) | (195, 195, 195) | 11.23 | 5.62 | light/flat |
| 53 | glass.regular.circle | edge.bottom.outline | 17 | -15.7 | 32.7 | 5.45 | dark/flat |
| 54 | textfield.roundedBorder.placeholder | radius | 3.74 | 8.77 | -5.03 | 5.03 | dark/picture |
| 55 | button.glass.regular | edge.top.outline | 0 | 30 | -30 | 5 | dark/flat |
| 56 | button.glass.regular | edge.bottom.outline | 0 | 30 | -30 | 5 | dark/flat |
| 57 | button.glass.destructive.regular | edge.top.outline | 0 | 30 | -30 | 5 | dark/flat |
| 58 | button.glass.destructive.regular | edge.bottom.outline | 0 | 30 | -30 | 5 | dark/flat |
| 59 | disclosure.open | ink.left | 39 | 34 | 5 | 5 | dark/picture |
| 60 | button.glass.disabled.regular | edge.top.outline | 0 | 29.9 | -29.9 | 4.98 | dark/flat |
| 61 | button.glass.disabled.regular | edge.bottom.outline | 0 | 29.9 | -29.9 | 4.98 | dark/flat |
| 62 | picker.segmented.disabled | opacity | 0.744 | 0.508 | 0.236 | 4.72 | dark/flat |
| 63 | button.glassProminent.disabled.regular | edge.top.outline | 0 | 27.7 | -27.7 | 4.62 | dark/flat |
| 64 | button.glassProminent.disabled.regular | edge.bottom.outline | 0 | 27.7 | -27.7 | 4.62 | dark/flat |
| 65 | button.glassProminent.regular | edge.top.rim | 24.3 | 6.3 | 18 | 4.5 | dark/flat |
| 66 | button.glassProminent.regular | edge.bottom.rim | 24.3 | 6.3 | 18 | 4.5 | dark/flat |
| 67 | button.plain.regular | ink.stroke | 1.822 | 2.475 | -0.653 | 4.35 | dark/flat |
| 68 | button.plain.large | ink.stroke | 1.822 | 2.475 | -0.653 | 4.35 | dark/flat |
| 69 | button.plain.extraLarge | ink.stroke | 1.822 | 2.475 | -0.653 | 4.35 | dark/flat |
| 70 | button.glassProminent.regular | radius | 7.93 | 3.74 | 4.19 | 4.19 | dark/flat |
| 71 | toggle.switch.off | width | 58 | 54 | 4 | 4 | dark/picture |
| 72 | toggle.switch.on | width | 58 | 54 | 4 | 4 | dark/picture |
| 73 | toggle.switch.disabled | width | 58 | 54 | 4 | 4 | dark/picture |
| 74 | glass.regular.rect | ink.left | 102 | 98 | 4 | 4 | dark/picture |
| 75 | press.toggle.switch | width | 58 | 54 | 4 | 4 | dark/picture |
| 76 | button.glass.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 77 | button.glass.destructive.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 78 | button.glass.disabled.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 79 | button.glassProminent.disabled.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 80 | button.glassProminent.regular | edge.top.outline | 0 | 22.7 | -22.7 | 3.78 | dark/flat |
| 81 | button.glassProminent.regular | edge.bottom.outline | 0 | 22.7 | -22.7 | 3.78 | dark/flat |
| 82 | glass.clear.rect | edge.top.rim | 21 | 6 | 15 | 3.75 | dark/flat |
| 83 | glass.clear.rect | edge.bottom.rim | 21 | 6 | 15 | 3.75 | dark/flat |
| 84 | glass.clear.capsule | edge.top.rim | 20.9 | 5.9 | 15 | 3.75 | dark/flat |
| 85 | glass.clear.capsule | edge.bottom.rim | 20.9 | 6.1 | 14.8 | 3.7 | dark/flat |
| 86 | label.cjk | ink.colour | (50, 44, 36) | (13, 12, 10) | 10.88 | 3.63 | light/picture |
| 87 | glass.clear.capsule | shadow.reach | 0 | 7 | -7 | 3.5 | dark/picture |
| 88 | button.glassProminent.extraLarge | edge.top.outline | -3 | -23.2 | 20.2 | 3.37 | light/picture |
| 89 | button.glass.disabled.regular | ink.colour | (185, 166, 138) | (151, 141, 126) | 9.66 | 3.22 | light/picture |
| 90 | press.button.glassProminent | edge.top.outline | -4.2 | -23.5 | 19.3 | 3.22 | light/picture |
| 91 | button.glass.disabled.extraLarge | ink.colour | (178, 174, 169) | (146, 145, 143) | 9.21 | 3.07 | light/picture |
| 92 | press.button.glassProminent | edge.bottom.outline | -5.2 | -23.5 | 18.3 | 3.05 | light/picture |
| 93 | button.glassProminent.large | edge.top.outline | -5.6 | -23.5 | 17.9 | 2.98 | light/picture |
| 94 | button.glass.disabled.large | ink.colour | (177, 172, 166) | (147, 145, 141) | 8.85 | 2.95 | light/picture |
| 95 | button.glassProminent.disabled.extraLarge | edge.top.outline | -23.7 | -41 | 17.3 | 2.88 | light/picture |
| 96 | button.glassProminent.disabled.extraLarge | ink.colour | (178, 175, 168) | (149, 148, 145) | 8.61 | 2.87 | light/picture |
| 97 | button.glassProminent.large | edge.bottom.outline | -6.5 | -23.5 | 17 | 2.83 | light/picture |
| 98 | button.glassProminent.disabled.extraLarge | edge.bottom.outline | -75.5 | -92.5 | 17 | 2.83 | light/picture |
| 99 | button.glass.destructive.extraLarge | edge.bottom.outline | -76.2 | -92.8 | 16.6 | 2.77 | light/picture |
| 100 | button.glass.disabled.extraLarge | edge.bottom.outline | -75.4 | -92 | 16.6 | 2.77 | light/picture |
| 101 | button.glassProminent.disabled.large | ink.colour | (177, 173, 166) | (149, 147, 144) | 8.14 | 2.71 | light/picture |
| 102 | button.glass.disabled.extraLarge | edge.top.outline | -24.7 | -40.8 | 16.1 | 2.68 | light/picture |
| 103 | button.glass.extraLarge | edge.top.outline | -26.8 | -42.7 | 15.9 | 2.65 | light/picture |
| 104 | button.glassProminent.disabled.regular | ink.colour | (180, 170, 155) | (152, 147, 138) | 7.96 | 2.65 | light/picture |
| 105 | button.glass.destructive.extraLarge | edge.top.outline | -26.8 | -42.5 | 15.7 | 2.62 | light/picture |
| 106 | press.button.glass | edge.top.outline | -25.2 | -40.9 | 15.7 | 2.62 | light/picture |
| 107 | button.bordered.extraLarge | ink.stroke | 0.945 | 1.336 | -0.391 | 2.61 | dark/picture |
| 108 | button.glass.extraLarge | edge.bottom.outline | -80.2 | -95.6 | 15.4 | 2.57 | light/picture |
| 109 | press.button.glass | edge.bottom.outline | -28.2 | -43.4 | 15.2 | 2.53 | light/picture |
| 110 | disclosure.open | ink.width | 87 | 92 | -5 | 2.5 | dark/picture |
| 111 | glass.regular.rect | shadow.depth | -5 | 0 | -5 | 2.5 | light/flat |
| 112 | button.glass.disabled.large | edge.top.outline | -26.2 | -41.1 | 14.9 | 2.48 | light/picture |
| 113 | button.glassProminent.disabled.large | edge.top.outline | -25.1 | -40 | 14.9 | 2.48 | light/picture |
| 114 | button.glass.destructive.large | edge.top.outline | -28.4 | -43.2 | 14.8 | 2.47 | light/picture |
| 115 | toggle.switch.disabled | opacity | 0.627 | 0.746 | -0.119 | 2.38 | light/picture |
| 116 | button.glass.large | edge.top.outline | -26.6 | -40.8 | 14.2 | 2.37 | light/picture |
| 117 | button.glass.disabled.large | edge.bottom.outline | -28.3 | -42.4 | 14.1 | 2.35 | light/picture |
| 118 | disclosure.closed | ink.stroke | 1.295 | 1.646 | -0.351 | 2.34 | dark/picture |
| 119 | glass.regular.capsule | edge.top.outline | -27.1 | -41.1 | 14 | 2.33 | light/picture |
| 120 | button.glass.destructive.large | edge.bottom.outline | -29.8 | -43.7 | 13.9 | 2.32 | light/picture |
| 121 | button.glass.large | edge.bottom.outline | -30.6 | -44.2 | 13.6 | 2.27 | light/picture |
| 122 | glass.clear.capsule | ink.stroke | 1.333 | 0.993 | 0.34 | 2.27 | light/flat |
| 123 | button.glass.cjk | ink.colour | (18, 0, 0) | (6, 6, 4) | 6.71 | 2.24 | light/picture |
| 124 | button.glassProminent.disabled.large | edge.bottom.outline | -28.3 | -41.7 | 13.4 | 2.23 | light/picture |
| 125 | glass.clear.capsule | radius | 20.36 | 22.54 | -2.18 | 2.18 | light/flat |
| 126 | glass.regular.capsule | edge.bottom.outline | -32.8 | -45.8 | 13 | 2.17 | light/picture |
| 127 | button.glass.disabled.regular | opacity | 0.751 | 0.859 | -0.108 | 2.16 | light/picture |
| 128 | button.glass.regular | ink.height | 10 | 9 | 1 | 2 | dark/picture |
| 129 | button.glass.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 130 | button.glassProminent.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 131 | button.bordered.extraLarge | width | 75 | 77 | -2 | 2 | dark/picture |
| 132 | button.plain.regular | ink.height | 10 | 9 | 1 | 2 | dark/picture |
| 133 | button.glass.destructive.regular | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 134 | button.glass.destructive.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 135 | button.glass.destructive.large | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 136 | button.glass.destructive.extraLarge | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 137 | button.glass.disabled.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 138 | button.glass.disabled.large | opacity | 0.567 | 0.667 | -0.1 | 2 | light/picture |
| 139 | button.glass.disabled.large | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 140 | button.glass.disabled.extraLarge | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 141 | button.glassProminent.disabled.regular | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 142 | button.glassProminent.disabled.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 143 | button.glassProminent.disabled.large | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 144 | button.glassProminent.disabled.extraLarge | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 145 | toggle.checkbox.off | width | 60 | 58 | 2 | 2 | light/picture |
| 146 | toggle.checkbox.off | height | 16 | 14 | 2 | 2 | light/flat |
| 147 | toggle.checkbox.on | width | 60 | 58 | 2 | 2 | light/picture |
| 148 | toggle.checkbox.on | height | 16 | 14 | 2 | 2 | light/flat |
| 149 | stepper | width | 18 | 20 | -2 | 2 | dark/picture |
| 150 | picker.menu | ink.baseline | 8 | 7 | 1 | 2 | light/picture |
| 151 | picker.menu | ink.height | 15 | 14 | 1 | 2 | light/picture |
| 152 | picker.menu.disabled | height | 15 | 13 | 2 | 2 | dark/picture |
| 153 | textfield.roundedBorder.placeholder | width | 200 | 202 | -2 | 2 | dark/picture |
| 154 | button.glass.cjk | width | 82 | 80 | 2 | 2 | light/flat |
| 155 | button.glass.cjk | ink.baseline | 6 | 7 | -1 | 2 | dark/flat |
| 156 | button.glass.cjk | ink.height | 13 | 12 | 1 | 2 | light/flat |
| 157 | label.cjk | ink.baseline | 6 | 7 | -1 | 2 | light/flat |
| 158 | label.cjk | ink.height | 13 | 14 | -1 | 2 | light/flat |
| 159 | glass.clear.rect | width | 242 | 240 | 2 | 2 | light/flat |
| 160 | glass.clear.rect | ink.left | 106 | 104 | 2 | 2 | dark/flat |
| 161 | glass.regular.capsule | ink.baseline | 7 | 8 | -1 | 2 | dark/flat |
| 162 | glass.regular.capsule | ink.height | 12 | 13 | -1 | 2 | dark/flat |
| 163 | glass.clear.capsule | ink.baseline | 7 | 8 | -1 | 2 | dark/flat |
| 164 | glass.clear.capsule | ink.height | 12 | 13 | -1 | 2 | dark/flat |
| 165 | glass.clear.capsule | height | 44 | 46 | -2 | 2 | light/flat |
| 166 | glass.container.fusion | width | 136 | 134 | 2 | 2 | light/flat |
| 167 | glass.container.fusion | height | 66 | 64 | 2 | 2 | light/flat |
| 168 | form.grouped | width | 323 | 321 | 2 | 2 | dark/picture |
| 169 | press.button.glass | ink.height | 10 | 9 | 1 | 2 | dark/picture |
| 170 | glass.clear.rect | radius | 15.11 | 17.07 | -1.96 | 1.96 | light/flat |
| 171 | press.button.glass | edge.bottom.rim | 18.6 | 10.8 | 7.8 | 1.95 | light/picture/press.button.glass |
| 172 | button.glass.disabled.extraLarge | opacity | 0.584 | 0.677 | -0.093 | 1.86 | light/picture |
| 173 | button.glass.cjk | edge.top.outline | -41 | -52 | 11 | 1.83 | light/picture |
| 174 | glass.clear.rect | ink.stroke | 1.293 | 1.018 | 0.275 | 1.83 | light/flat |
| 175 | searchfield | ink.colour | (141, 137, 132) | (127, 123, 118) | 4.95 | 1.65 | light/picture |
| 176 | disclosure.open | ink.stroke | 1.576 | 1.812 | -0.236 | 1.57 | dark/picture |
| 177 | press.button.glass | edge.top.rim | 17.7 | 11.6 | 6.1 | 1.52 | light/picture/press.button.glass |
| 178 | button.glass.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 179 | button.glass.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 180 | button.glass.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 181 | button.glassProminent.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 182 | button.glassProminent.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 183 | button.glassProminent.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 184 | button.glass.destructive.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 185 | button.glass.destructive.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 186 | button.glass.destructive.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 187 | button.glass.disabled.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 188 | button.glass.disabled.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 189 | button.glass.disabled.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 190 | button.glassProminent.disabled.regular | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 191 | button.glassProminent.disabled.large | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 192 | button.glassProminent.disabled.extraLarge | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 193 | button.glass.cjk | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 194 | label.cjk | ink.width | 104 | 107 | -3 | 1.5 | dark/picture |
| 195 | glass.regular.capsule | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 196 | glass.regular.circle | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 197 | press.button.glass | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 198 | press.button.glassProminent | shadow.reach | 0 | 3 | -3 | 1.5 | dark/flat |
| 199 | press.button.glassProminent | ink.colour | (252, 255, 255) | (242, 254, 255) | 4.4 | 1.47 | dark/picture/press.button.glassProminent |
| 200 | disclosure.open | ink.colour | (44, 47, 54) | (32, 34, 38) | 4.37 | 1.46 | light/picture |
| 201 | picker.menu | edge.top.rim | -3.1 | -8.9 | 5.8 | 1.45 | dark/picture |
| 202 | picker.menu | edge.bottom.rim | -4.9 | -10.7 | 5.8 | 1.45 | dark/picture |
| 203 | glass.clear.capsule | shadow.depth | -0 | -2.9 | 2.9 | 1.45 | light/picture |
| 204 | glass.container.fusion | radius | 30.34 | 31.73 | -1.39 | 1.39 | dark/flat |
| 205 | button.plain.regular | ink.colour | (49, 41, 30) | (37, 33, 25) | 3.93 | 1.31 | light/picture |
| 206 | label.cjk | ink.stroke | 1.584 | 1.78 | -0.196 | 1.31 | dark/picture |
| 207 | glass.regular.capsule | ink.stroke | 1.188 | 0.993 | 0.195 | 1.3 | light/flat |
| 208 | button.glass.destructive.large | ink.stroke | 1.319 | 1.126 | 0.193 | 1.29 | dark/flat |
| 209 | button.glass.destructive.extraLarge | ink.stroke | 1.319 | 1.126 | 0.193 | 1.29 | dark/flat |
| 210 | button.glass.destructive.regular | ink.stroke | 1.318 | 1.126 | 0.192 | 1.28 | dark/flat |
| 211 | toggle.switch.on | radius | 19.01 | 17.73 | 1.28 | 1.28 | light/picture |
| 212 | press.button.glassProminent | ink.stroke | 1.33 | 1.141 | 0.189 | 1.26 | dark/picture/press.button.glassProminent |
| 213 | glass.regular.rect | ink.stroke | 1.223 | 1.036 | 0.187 | 1.25 | light/flat |
| 214 | searchfield | edge.bottom.outline | 149.9 | 142.5 | 7.4 | 1.23 | dark/picture |
| 215 | press.button.glass | ink.stroke | 1.319 | 1.136 | 0.183 | 1.22 | light/flat/press.button.glass |
| 216 | button.glassProminent.extraLarge | body.deltaE | (0, 118, 239) | (0, 124, 248) | 2.41 | 1.21 | light/flat |
| 217 | picker.segmented | radius | 6.11 | 7.32 | -1.21 | 1.21 | light/flat |
| 218 | picker.segmented.disabled | radius | 6.11 | 7.32 | -1.21 | 1.21 | light/flat |
| 219 | press.segmented | radius | 6.11 | 7.32 | -1.21 | 1.21 | light/flat |
| 220 | textfield.automatic | edge.top.outline | 135 | 127.8 | 7.2 | 1.2 | dark/picture |
| 221 | press.button.glassProminent | body.deltaE | (0, 96, 222) | (0, 103, 231) | 2.4 | 1.2 | light/flat/press.button.glassProminent |
| 222 | button.glassProminent.large | body.deltaE | (0, 118, 240) | (0, 124, 248) | 2.38 | 1.19 | light/flat |
| 223 | button.glassProminent.extraLarge | edge.bottom.outline | -16.1 | -23.2 | 7.1 | 1.18 | light/picture |
| 224 | button.glassProminent.disabled.extraLarge | edge.bottom.rim | 16.9 | 21.5 | -4.6 | 1.15 | light/flat |
| 225 | textfield.roundedBorder.placeholder | ink.colour | (138, 138, 140) | (128, 129, 130) | 3.46 | 1.15 | light/picture |
| 226 | button.glassProminent.regular | body.deltaE | (0, 119, 240) | (0, 125, 248) | 2.28 | 1.14 | light/flat |
| 227 | picker.menu.disabled | opacity | 0.439 | 0.496 | -0.057 | 1.14 | light/picture |
| 228 | slider.disabled | opacity | 0.211 | 0.156 | 0.055 | 1.1 | dark/picture |
| 229 | button.borderedProminent.regular | radius | 3.74 | 4.83 | -1.09 | 1.09 | light/flat |
| 230 | glass.regular.circle | radius | 29.68 | 30.76 | -1.08 | 1.08 | dark/picture |
| 231 | button.plain.extraLarge | ink.colour | (45, 46, 49) | (36, 36, 38) | 3.21 | 1.07 | light/picture |
| 232 | button.glassProminent.disabled.large | ink.stroke | 1.088 | 0.928 | 0.16 | 1.07 | light/flat |
| 233 | button.bordered.extraLarge | radius | 18.19 | 17.13 | 1.06 | 1.06 | dark/flat |
| 234 | button.plain.large | ink.colour | (45, 45, 47) | (35, 35, 36) | 3.17 | 1.06 | light/picture |
| 235 | button.bordered.regular | radius | 6.11 | 7.16 | -1.05 | 1.05 | light/flat |
| 236 | button.glassProminent.disabled.regular | ink.stroke | 1.086 | 0.928 | 0.158 | 1.05 | light/flat |
| 237 | stepper | radius | 6.11 | 7.16 | -1.05 | 1.05 | light/flat |
| 238 | picker.menu | radius | 6.11 | 7.16 | -1.05 | 1.05 | light/flat |
| 239 | button.glass.extraLarge | edge.bottom.rim | 16.9 | 21 | -4.1 | 1.02 | light/flat |
| 240 | button.glass.destructive.extraLarge | edge.bottom.rim | 16.9 | 21 | -4.1 | 1.02 | light/flat |
| 241 | button.glass.disabled.large | edge.bottom.rim | 5.3 | 1.2 | 4.1 | 1.02 | dark/picture |
| 242 | button.glass.disabled.extraLarge | edge.bottom.rim | 16.9 | 21 | -4.1 | 1.02 | light/flat |
| 243 | button.glassProminent.disabled.large | radius | 11.47 | 12.49 | -1.02 | 1.02 | dark/picture |
| 244 | button.glass.regular | ink.left | 14 | 13 | 1 | 1 | light/flat |
| 245 | button.glass.large | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 246 | button.glass.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 247 | button.glassProminent.regular | width | 67 | 66 | 1 | 1 | light/flat |
| 248 | button.glassProminent.large | width | 71 | 70 | 1 | 1 | light/flat |
| 249 | button.glassProminent.extraLarge | width | 79 | 78 | 1 | 1 | light/flat |
| 250 | button.bordered.large | width | 67 | 68 | -1 | 1 | dark/picture |
| 251 | button.bordered.extraLarge | ink.left | 18 | 19 | -1 | 1 | dark/picture |
| 252 | button.borderedProminent.regular | width | 65 | 66 | -1 | 1 | light/flat |
| 253 | button.borderedProminent.large | width | 69 | 70 | -1 | 1 | light/flat |
| 254 | button.borderedProminent.extraLarge | width | 77 | 78 | -1 | 1 | light/flat |
| 255 | button.plain.regular | width | 39 | 40 | -1 | 1 | light/flat |
| 256 | button.plain.regular | ink.width | 38 | 40 | -2 | 1 | light/flat |
| 257 | button.plain.regular | ink.left | 0 | 1 | -1 | 1 | dark/flat |
| 258 | button.plain.large | width | 39 | 40 | -1 | 1 | light/flat |
| 259 | button.plain.large | ink.width | 38 | 40 | -2 | 1 | light/flat |
| 260 | button.plain.large | ink.left | 0 | 1 | -1 | 1 | dark/flat |
| 261 | button.plain.extraLarge | width | 39 | 40 | -1 | 1 | light/flat |
| 262 | button.plain.extraLarge | ink.width | 38 | 40 | -2 | 1 | light/flat |
| 263 | button.plain.extraLarge | ink.left | 0 | 1 | -1 | 1 | dark/flat |
| 264 | button.glass.destructive.regular | ink.left | 14 | 13 | 1 | 1 | light/flat |
| 265 | button.glass.destructive.large | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 266 | button.glass.destructive.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 267 | button.glass.disabled.large | ink.left | 17 | 16 | 1 | 1 | dark/flat |
| 268 | button.glass.disabled.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/picture |
| 269 | button.glassProminent.disabled.regular | width | 67 | 66 | 1 | 1 | light/flat |
| 270 | button.glassProminent.disabled.regular | ink.left | 15 | 14 | 1 | 1 | dark/flat |
| 271 | button.glassProminent.disabled.large | width | 71 | 70 | 1 | 1 | light/flat |
| 272 | button.glassProminent.disabled.large | ink.left | 17 | 16 | 1 | 1 | dark/flat |
| 273 | button.glassProminent.disabled.extraLarge | width | 79 | 78 | 1 | 1 | light/flat |
| 274 | button.glassProminent.disabled.extraLarge | ink.left | 21 | 20 | 1 | 1 | dark/flat |
| 275 | toggle.switch.off | height | 33 | 32 | 1 | 1 | light/picture |
| 276 | toggle.switch.disabled | height | 33 | 32 | 1 | 1 | light/picture |
| 277 | slider | height | 19 | 18 | 1 | 1 | light/flat |
| 278 | slider.disabled | height | 23 | 22 | 1 | 1 | light/picture |
| 279 | picker.menu | ink.width | 74 | 72 | 2 | 1 | dark/picture |
| 280 | picker.menu | ink.left | 16 | 17 | -1 | 1 | dark/picture |
| 281 | textfield.roundedBorder.placeholder | ink.left | 7 | 8 | -1 | 1 | dark/picture |
| 282 | disclosure.closed | ink.baseline | 5 | 4.5 | 0.5 | 1 | dark/picture |
| 283 | disclosure.closed | height | 10 | 11 | -1 | 1 | dark/picture |
| 284 | disclosure.closed | ink.left | 0 | 1 | -1 | 1 | dark/picture |
| 285 | disclosure.open | width | 127 | 126 | 1 | 1 | light/flat |
| 286 | disclosure.open | ink.baseline | 15 | 14.5 | 0.5 | 1 | dark/picture |
| 287 | disclosure.open | height | 30 | 31 | -1 | 1 | dark/picture |
| 288 | label.cjk | ink.left | 1 | 0 | 1 | 1 | light/flat |
| 289 | glass.regular.capsule | ink.left | 58 | 57 | 1 | 1 | dark/picture |
| 290 | glass.clear.capsule | ink.left | 58 | 57 | 1 | 1 | dark/flat |
| 291 | glass.container.fusion | shadow.reach | 2 | 0 | 2 | 1 | dark/picture |
| 292 | form.grouped | height | 136 | 135 | 1 | 1 | light/picture |
| 293 | press.button.glass | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 294 | press.button.glassProminent | width | 71 | 70 | 1 | 1 | light/flat |
| 295 | press.toggle.switch | height | 33 | 32 | 1 | 1 | light/picture |
| 296 | press.slider | height | 24 | 25 | -1 | 1 | dark/picture |
| 297 | press.slider [drag.slider] | height | 33 | 32 | 1 | 1 | light/picture/drag.slider |
| 298 | press.toggle.switch | radius | 18.97 | 17.98 | 0.99 | 0.99 | dark/picture |
| 299 | textfield.cjk | edge.top.outline | 138.9 | 133 | 5.9 | 0.98 | dark/picture |
| 300 | textfield.cjk | edge.bottom.outline | 138.6 | 132.7 | 5.9 | 0.98 | dark/picture |
| 301 | button.glassProminent.regular | ink.stroke | 0.996 | 1.141 | -0.145 | 0.97 | light/picture |
| 302 | button.glassProminent.large | ink.stroke | 0.996 | 1.141 | -0.145 | 0.97 | light/picture |
| 303 | button.glassProminent.extraLarge | ink.stroke | 0.996 | 1.141 | -0.145 | 0.97 | light/picture |
| 304 | button.bordered.extraLarge | edge.top.rim | -16.1 | -12.2 | -3.9 | 0.97 | dark/picture |
| 305 | picker.menu | edge.top.outline | -3.1 | -8.9 | 5.8 | 0.97 | dark/picture |
| 306 | picker.menu | edge.bottom.outline | -4.9 | -10.7 | 5.8 | 0.97 | dark/picture |
| 307 | glass.regular.capsule | edge.bottom.rim | 3.1 | 7 | -3.9 | 0.97 | dark/picture |
| 308 | press.button.glass | radius | 11.62 | 12.59 | -0.97 | 0.97 | dark/picture |
| 309 | press.button.glassProminent | radius | 11.62 | 12.59 | -0.97 | 0.97 | dark/picture |
| 310 | toggle.switch.disabled | radius | 18.73 | 17.77 | 0.96 | 0.96 | dark/picture |
| 311 | button.glassProminent.disabled.extraLarge | ink.stroke | 1.071 | 0.928 | 0.143 | 0.95 | light/flat |
| 312 | button.glassProminent.disabled.extraLarge | edge.top.rim | 17.7 | 21.5 | -3.8 | 0.95 | light/flat |
| 313 | textfield.cjk | ink.colour | (58, 56, 53) | (49, 48, 44) | 2.81 | 0.94 | light/picture |
| 314 | button.glass.disabled.large | radius | 11.57 | 12.49 | -0.92 | 0.92 | dark/picture |
| 315 | glass.regular.capsule | radius | 19.81 | 20.71 | -0.9 | 0.9 | dark/picture |
| 316 | button.glassProminent.disabled.large | edge.bottom.rim | 5.1 | 1.6 | 3.5 | 0.88 | dark/picture |
| 317 | textfield.cjk | radius | 6.11 | 6.99 | -0.88 | 0.88 | light/picture |
| 318 | button.glass.regular | ink.stroke | 1.272 | 1.141 | 0.131 | 0.87 | light/flat |
| 319 | button.glass.large | ink.stroke | 1.27 | 1.141 | 0.129 | 0.86 | light/flat |
| 320 | button.bordered.extraLarge | edge.bottom.rim | -16.6 | -13.2 | -3.4 | 0.85 | dark/picture |
| 321 | button.glass.extraLarge | ink.stroke | 1.266 | 1.141 | 0.125 | 0.83 | light/flat |
| 322 | picker.segmented | body.deltaE | (120, 120, 120) | (122, 123, 125) | 1.66 | 0.83 | light/flat |
| 323 | press.segmented | body.deltaE | (120, 120, 120) | (122, 123, 125) | 1.66 | 0.83 | light/flat |
| 324 | button.glass.extraLarge | edge.top.rim | 17.7 | 21 | -3.3 | 0.82 | light/flat |
| 325 | button.glass.destructive.extraLarge | edge.top.rim | 17.7 | 21 | -3.3 | 0.82 | light/flat |
| 326 | button.glass.disabled.extraLarge | edge.top.rim | 17.7 | 21 | -3.3 | 0.82 | light/flat |
| 327 | button.glass.cjk | edge.bottom.rim | 13.7 | 10.4 | 3.3 | 0.82 | light/picture |
| 328 | button.glass.disabled.large | ink.stroke | 1.118 | 1.239 | -0.121 | 0.81 | dark/flat |
| 329 | button.bordered.large | edge.top.rim | -19.3 | -16.1 | -3.2 | 0.8 | dark/picture |
| 330 | button.bordered.large | edge.bottom.rim | -19.8 | -16.6 | -3.2 | 0.8 | dark/picture |
| 331 | textfield.automatic | radius | 6.11 | 6.91 | -0.8 | 0.8 | light/picture |
| 332 | button.glassProminent.extraLarge | radius | 17.64 | 16.86 | 0.78 | 0.78 | light/picture |
| 333 | button.glass.large | radius | 11.72 | 12.49 | -0.77 | 0.77 | dark/picture |
| 334 | button.glassProminent.large | radius | 11.72 | 12.49 | -0.77 | 0.77 | dark/picture |
| 335 | button.glass.destructive.extraLarge | radius | 17.9 | 17.13 | 0.77 | 0.77 | light/picture |
| 336 | button.glass.disabled.regular | ink.stroke | 1.124 | 1.239 | -0.115 | 0.77 | dark/flat |
| 337 | button.glass.cjk | radius | 11.72 | 12.49 | -0.77 | 0.77 | dark/picture |
| 338 | button.bordered.large | ink.colour | (236, 238, 243) | (247, 248, 252) | 2.28 | 0.76 | dark/picture |
| 339 | textfield.roundedBorder | radius | 5.98 | 6.73 | -0.75 | 0.75 | dark/picture |
| 340 | textfield.roundedBorder | ink.colour | (58, 58, 56) | (52, 51, 50) | 2.25 | 0.75 | light/picture |
| 341 | button.glass.destructive.large | radius | 11.77 | 12.49 | -0.72 | 0.72 | dark/picture |
| 342 | button.glass.extraLarge | radius | 17.83 | 17.13 | 0.7 | 0.7 | light/picture |
| 343 | button.glass.destructive.large | edge.top.rim | 6 | 8.8 | -2.8 | 0.7 | dark/picture |
| 344 | picker.segmented.disabled | body.deltaE | (117, 117, 117) | (118, 119, 121) | 1.41 | 0.7 | light/flat |
| 345 | button.bordered.regular | ink.stroke | 1.051 | 1.155 | -0.104 | 0.69 | light/flat |
| 346 | button.bordered.large | ink.stroke | 1.051 | 1.155 | -0.104 | 0.69 | light/flat |
| 347 | button.bordered.extraLarge | ink.colour | (40, 43, 49) | (35, 37, 41) | 2.04 | 0.68 | light/picture |
| 348 | button.glass.disabled.extraLarge | radius | 17.8 | 17.13 | 0.67 | 0.67 | light/picture |
| 349 | glass.container.fusion | shadow.depth | -1.3 | 0 | -1.3 | 0.65 | dark/picture |
| 350 | picker.menu.disabled | edge.bottom.rim | 0.6 | -1.9 | 2.5 | 0.62 | light/picture |
| 351 | searchfield | edge.top.outline | 149.6 | 145.9 | 3.7 | 0.62 | dark/picture |
| 352 | button.glass.cjk | edge.bottom.outline | 25.5 | 21.8 | 3.7 | 0.62 | dark/picture |
| 353 | button.glass.large | edge.top.rim | 6.4 | 8.8 | -2.4 | 0.6 | dark/picture |
| 354 | button.glassProminent.extraLarge | edge.bottom.rim | 23.9 | 26.3 | -2.4 | 0.6 | light/picture |
| 355 | button.bordered.large | radius | 13.22 | 13.82 | -0.6 | 0.6 | light/picture |
| 356 | button.bordered.regular | ink.colour | (45, 43, 39) | (40, 38, 35) | 1.74 | 0.58 | light/picture |
| 357 | toggle.switch.off | radius | 12.15 | 12.73 | -0.58 | 0.58 | light/flat |
| 358 | button.glassProminent.regular | ink.colour | (246, 255, 255) | (240, 254, 255) | 1.71 | 0.57 | dark/picture |
| 359 | button.glassProminent.large | ink.colour | (246, 255, 255) | (240, 254, 255) | 1.71 | 0.57 | dark/picture |
| 360 | button.glassProminent.extraLarge | ink.colour | (246, 255, 255) | (240, 254, 255) | 1.71 | 0.57 | dark/picture |
| 361 | button.bordered.extraLarge | edge.bottom.outline | -16.6 | -13.2 | -3.4 | 0.57 | dark/picture |
| 362 | button.glassProminent.disabled.extraLarge | radius | 17.7 | 17.13 | 0.57 | 0.57 | light/picture |
| 363 | button.glass.cjk | edge.top.rim | 15.1 | 12.8 | 2.3 | 0.57 | light/picture |
| 364 | press.button.glassProminent | edge.top.rim | 26.9 | 29.2 | -2.3 | 0.57 | light/picture/press.button.glassProminent |
| 365 | button.borderedProminent.extraLarge | radius | 16.01 | 15.45 | 0.56 | 0.56 | light/picture |
| 366 | button.bordered.extraLarge | edge.top.outline | -15.5 | -12.2 | -3.3 | 0.55 | dark/picture |
| 367 | button.glassProminent.disabled.large | edge.top.rim | 6.9 | 4.7 | 2.2 | 0.55 | dark/flat |
| 368 | button.glass.cjk | ink.stroke | 1.139 | 1.221 | -0.082 | 0.55 | light/picture |
| 369 | textfield.cjk | ink.stroke | 1.376 | 1.295 | 0.081 | 0.54 | dark/flat |
| 370 | button.glassProminent.extraLarge | edge.top.rim | 24.2 | 26.3 | -2.1 | 0.53 | light/picture |
| 371 | button.glass.disabled.extraLarge | ink.stroke | 1.159 | 1.239 | -0.08 | 0.53 | dark/flat |
| 372 | picker.menu.disabled | ink.colour | (173, 152, 121) | (168, 149, 121) | 1.58 | 0.53 | light/picture |
| 373 | button.bordered.large | edge.bottom.outline | -19.5 | -16.4 | -3.1 | 0.52 | dark/picture |
| 374 | toolbar.group | body.deltaE | (90, 90, 92) | (90, 90, 90) | 1.03 | 0.52 | dark/flat |
| 375 | button.glass.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 376 | button.glass.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 377 | button.glass.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 378 | button.glass.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 379 | button.glass.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 380 | button.glass.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 381 | button.glassProminent.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 382 | button.glassProminent.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 383 | button.glassProminent.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 384 | button.bordered.large | ink.width | 39 | 38 | 1 | 0.5 | dark/flat |
| 385 | button.borderedProminent.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 386 | button.borderedProminent.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 387 | button.borderedProminent.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 388 | button.glass.destructive.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 389 | button.glass.destructive.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 390 | button.glass.destructive.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 391 | button.glass.destructive.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 392 | button.glass.destructive.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 393 | button.glass.destructive.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 394 | button.glass.disabled.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 395 | button.glass.disabled.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 396 | button.glass.disabled.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 397 | button.glassProminent.disabled.regular | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 398 | button.glassProminent.disabled.large | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 399 | button.glassProminent.disabled.extraLarge | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 400 | textfield.roundedBorder.placeholder | ink.width | 70 | 71 | -1 | 0.5 | light/flat |
| 401 | searchfield | ink.width | 58 | 59 | -1 | 0.5 | light/flat |
| 402 | disclosure.closed | ink.width | 51 | 50 | 1 | 0.5 | dark/flat |
| 403 | button.glass.cjk | ink.width | 50 | 49 | 1 | 0.5 | light/flat |
| 404 | button.glass.cjk | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 405 | glass.clear.rect | ink.width | 32 | 31 | 1 | 0.5 | light/flat |
| 406 | glass.regular.capsule | ink.width | 47 | 48 | -1 | 0.5 | dark/picture |
| 407 | glass.regular.capsule | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 408 | glass.clear.capsule | ink.width | 47 | 48 | -1 | 0.5 | dark/flat |
| 409 | press.button.glass | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 410 | press.button.glass | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 411 | press.button.glassProminent | shadow.depth | -1 | -2 | 1 | 0.5 | light/flat |
| 412 | textfield.roundedBorder.placeholder | ink.stroke | 1.358 | 1.284 | 0.074 | 0.49 | dark/flat |
| 413 | button.bordered.large | edge.top.outline | -18.8 | -15.9 | -2.9 | 0.48 | dark/picture |
| 414 | picker.menu | ink.stroke | 1.035 | 1.107 | -0.072 | 0.48 | dark/picture |
| 415 | picker.menu | ink.colour | (51, 47, 41) | (47, 44, 39) | 1.43 | 0.48 | light/picture |
| 416 | button.borderedProminent.large | radius | 12.02 | 12.49 | -0.47 | 0.47 | light/flat |
| 417 | press.button.glassProminent | edge.bottom.rim | 27.3 | 29.2 | -1.9 | 0.47 | light/picture/press.button.glassProminent |
| 418 | glass.clear.rect | ink.colour | (6, 3, 0) | (4, 4, 3) | 1.37 | 0.46 | light/picture |
| 419 | textfield.automatic | edge.bottom.outline | 144.8 | 142.1 | 2.7 | 0.45 | dark/picture |
| 420 | glass.regular.capsule | edge.top.rim | 7.7 | 5.9 | 1.8 | 0.45 | dark/flat |
| 421 | picker.menu.disabled | radius | 6.73 | 6.29 | 0.44 | 0.44 | light/picture |
| 422 | glass.regular.rect | ink.colour | (4, 1, 0) | (8, 8, 7) | 1.32 | 0.44 | light/picture |
| 423 | button.borderedProminent.extraLarge | edge.bottom.outline | 2.6 | 0 | 2.6 | 0.43 | light/picture |
| 424 | button.borderedProminent.extraLarge | edge.top.outline | 2.5 | 0 | 2.5 | 0.42 | light/picture |
| 425 | button.glass.large | edge.bottom.rim | 7.7 | 6.1 | 1.6 | 0.4 | dark/flat |
| 426 | button.glass.destructive.large | edge.bottom.rim | 7.7 | 6.1 | 1.6 | 0.4 | dark/flat |
| 427 | textfield.roundedBorder | ink.stroke | 1.264 | 1.206 | 0.058 | 0.39 | dark/flat |
| 428 | textfield.automatic | ink.stroke | 1.264 | 1.206 | 0.058 | 0.39 | dark/flat |
| 429 | textfield.automatic | ink.colour | (56, 55, 54) | (53, 52, 51) | 1.17 | 0.39 | light/picture |
| 430 | button.glassProminent.disabled.regular | opacity | 0.083 | 0.102 | -0.019 | 0.38 | light/picture |
| 431 | button.glassProminent.disabled.large | opacity | 0.071 | 0.09 | -0.019 | 0.38 | light/picture |
| 432 | sidebar | body.deltaE | (82, 82, 83) | (81, 81, 81) | 0.76 | 0.38 | dark/flat |
| 433 | searchfield | ink.stroke | 1.215 | 1.16 | 0.055 | 0.37 | dark/flat |
| 434 | disclosure.closed | ink.colour | (230, 230, 230) | (235, 235, 235) | 1.04 | 0.35 | dark/flat |
| 435 | button.glassProminent.disabled.extraLarge | opacity | 0.06 | 0.077 | -0.017 | 0.34 | light/picture |
| 436 | menu | body.deltaE | (150, 150, 150) | (152, 152, 152) | 0.59 | 0.29 | dark/flat/menu |
| 437 | picker.menu.disabled | edge.bottom.outline | -0.4 | -2 | 1.6 | 0.27 | light/picture |
| 438 | glass.clear.capsule | ink.colour | (0, 1, 3) | (3, 3, 3) | 0.78 | 0.26 | light/picture |
| 439 | button.borderedProminent.regular | ink.colour | (253, 254, 255) | (255, 255, 255) | 0.75 | 0.25 | light/flat |
| 440 | button.borderedProminent.large | ink.colour | (253, 254, 255) | (255, 255, 255) | 0.75 | 0.25 | light/flat |
| 441 | button.borderedProminent.extraLarge | ink.colour | (253, 254, 255) | (255, 255, 255) | 0.75 | 0.25 | light/flat |
| 442 | glass.regular.circle | shadow.depth | -1 | -1.5 | 0.5 | 0.25 | dark/flat |
| 443 | glass.regular.circle | body.deltaE | (197, 197, 197) | (195, 195, 195) | 0.48 | 0.24 | light/flat |
| 444 | button.glassProminent.large | edge.top.rim | 5.1 | 6 | -0.9 | 0.23 | dark/picture |
| 445 | button.glassProminent.large | edge.bottom.rim | 25.2 | 26.1 | -0.9 | 0.23 | light/picture |
| 446 | press.button.glass | body.deltaE | (177, 177, 177) | (175, 175, 175) | 0.46 | 0.23 | light/flat/press.button.glass |
| 447 | button.plain.large | edge.bottom.outline | 4.5 | 5.8 | -1.3 | 0.22 | dark/picture |
| 448 | button.glass.disabled.large | edge.top.rim | 13.4 | 14.2 | -0.8 | 0.2 | light/picture |
| 449 | searchfield | radius | 14.64 | 14.84 | -0.2 | 0.2 | dark/flat |
| 450 | glass.container.fusion | body.deltaE | (197, 197, 196) | (195, 195, 195) | 0.4 | 0.2 | light/flat |
| 451 | button.borderedProminent.regular | ink.stroke | 1.51 | 1.482 | 0.028 | 0.19 | light/flat |
| 452 | button.borderedProminent.large | ink.stroke | 1.51 | 1.482 | 0.028 | 0.19 | light/flat |
| 453 | button.borderedProminent.extraLarge | ink.stroke | 1.51 | 1.482 | 0.028 | 0.19 | light/flat |
| 454 | glass.regular.capsule | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.38 | 0.19 | light/flat |
| 455 | button.glass.regular | ink.colour | (1, 1, 0) | (4, 4, 4) | 0.55 | 0.18 | light/picture |
| 456 | button.plain.extraLarge | edge.bottom.outline | 4.1 | 5.2 | -1.1 | 0.18 | dark/picture |
| 457 | press.button.glass | ink.colour | (2, 1, 0) | (4, 4, 4) | 0.55 | 0.18 | light/picture |
| 458 | button.plain.large | edge.top.rim | -35.5 | -34.8 | -0.7 | 0.17 | dark/picture |
| 459 | textfield.roundedBorder.placeholder | edge.top.rim | 1 | 1.7 | -0.7 | 0.17 | dark/picture |
| 460 | button.glass.large | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.47 | 0.16 | light/flat |
| 461 | button.glass.extraLarge | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.47 | 0.16 | light/flat |
| 462 | button.bordered.regular | edge.top.rim | -15.2 | -14.6 | -0.6 | 0.15 | dark/picture |
| 463 | button.bordered.regular | edge.bottom.rim | -16.9 | -16.3 | -0.6 | 0.15 | dark/picture |
| 464 | button.plain.extraLarge | edge.top.rim | -34.8 | -34.2 | -0.6 | 0.15 | dark/picture |
| 465 | textfield.roundedBorder | edge.top.rim | 0.8 | 1.4 | -0.6 | 0.15 | dark/picture |
| 466 | textfield.automatic | edge.top.rim | 1 | 1.6 | -0.6 | 0.15 | dark/picture |
| 467 | searchfield | edge.top.rim | 0.4 | 1 | -0.6 | 0.15 | dark/picture |
| 468 | glass.clear.rect | shadow.depth | -0.3 | 0 | -0.3 | 0.15 | light/picture |
| 469 | button.glass.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.28 | 0.14 | light/flat |
| 470 | button.glass.destructive.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.28 | 0.14 | light/flat |
| 471 | button.glass.disabled.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.27 | 0.14 | light/flat |
| 472 | button.glassProminent.disabled.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.28 | 0.14 | light/flat |
| 473 | picker.menu.disabled | body.deltaE | (108, 108, 108) | (107, 107, 107) | 0.29 | 0.14 | light/flat |
| 474 | glass.regular.capsule | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.43 | 0.14 | light/picture |
| 475 | textfield.roundedBorder.placeholder | edge.top.outline | 1.1 | 1.9 | -0.8 | 0.13 | dark/picture |
| 476 | sheet | scrim | -104.1 | -104.5 | 0.4 | 0.13 | dark/picture/sheet |
| 477 | alert | scrim | -104.5 | -104.9 | 0.4 | 0.13 | dark/picture/alert |
| 478 | button.glass.extraLarge | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.23 | 0.12 | light/flat |
| 479 | button.bordered.regular | edge.bottom.outline | -17 | -16.3 | -0.7 | 0.12 | dark/picture |
| 480 | button.borderedProminent.large | edge.bottom.outline | 0.7 | -0 | 0.7 | 0.12 | light/picture |
| 481 | button.glass.destructive.extraLarge | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.23 | 0.12 | light/flat |
| 482 | button.glass.disabled.extraLarge | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.23 | 0.12 | light/flat |
| 483 | button.glassProminent.disabled.extraLarge | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.24 | 0.12 | light/flat |
| 484 | textfield.roundedBorder.placeholder | edge.bottom.rim | 0.8 | 1.3 | -0.5 | 0.12 | dark/picture |
| 485 | textfield.roundedBorder.placeholder | edge.bottom.outline | -47.1 | -47.8 | 0.7 | 0.12 | light/picture |
| 486 | button.glass.cjk | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.24 | 0.12 | light/flat |
| 487 | button.glass.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.19 | 0.1 | light/flat |
| 488 | button.bordered.regular | edge.top.outline | -15.2 | -14.6 | -0.6 | 0.1 | dark/picture |
| 489 | button.borderedProminent.large | edge.top.outline | 0.6 | -0 | 0.6 | 0.1 | light/picture |
| 490 | button.glass.destructive.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.19 | 0.1 | light/flat |
| 491 | button.glassProminent.disabled.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.19 | 0.1 | light/flat |
| 492 | button.plain.large | edge.bottom.rim | -3.6 | -4 | 0.4 | 0.1 | dark/picture |
| 493 | textfield.roundedBorder | edge.top.outline | 0.8 | 1.4 | -0.6 | 0.1 | dark/picture |
| 494 | textfield.roundedBorder | edge.bottom.rim | 0.7 | 1.1 | -0.4 | 0.1 | dark/picture |
| 495 | button.glass.disabled.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.18 | 0.09 | light/flat |
| 496 | alert | body.deltaE | (214, 214, 214) | (213, 213, 213) | 0.16 | 0.08 | light/flat/alert |
| 497 | button.plain.extraLarge | edge.bottom.rim | -3.2 | -3.5 | 0.3 | 0.07 | dark/picture |
| 498 | textfield.automatic | edge.bottom.rim | 0.4 | 0.7 | -0.3 | 0.07 | dark/picture |
| 499 | textfield.cjk | edge.top.rim | 0.5 | 0.8 | -0.3 | 0.07 | dark/picture |
| 500 | picker.menu.disabled | ink.stroke | 1 | 0.991 | 0.009 | 0.06 | light/picture |
| 501 | form.grouped | body.deltaE | (118, 118, 118) | (119, 119, 119) | 0.12 | 0.06 | light/flat |
| 502 | button.bordered.regular | shadow.depth | -0.1 | 0 | -0.1 | 0.05 | light/picture |
| 503 | button.borderedProminent.large | shadow.depth | -0.1 | 0 | -0.1 | 0.05 | light/picture |
| 504 | textfield.roundedBorder | edge.bottom.outline | 0.7 | 1 | -0.3 | 0.05 | dark/picture |
| 505 | alert | shadow.depth | -2.3 | -2.4 | 0.1 | 0.05 | light/picture/alert |
| 506 | searchfield | edge.bottom.rim | -0.1 | -0.2 | 0.1 | 0.03 | light/picture |
| 507 | textfield.cjk | edge.bottom.rim | 0.5 | 0.6 | -0.1 | 0.03 | dark/picture |
| 508 | sheet | body.deltaE | (32, 30, 30) | (32, 30, 30) | 0.05 | 0.03 | dark/flat/sheet |
| 509 | searchfield | body.deltaE | (40, 40, 40) | (40, 40, 40) | 0.01 | 0.01 | dark/flat |
| 510 | button.glass.regular | width | 67 | 67 | 0 | 0 | light/flat |
| 511 | button.glass.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 512 | button.glass.large | width | 71 | 71 | 0 | 0 | light/flat |
| 513 | button.glass.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 514 | button.glass.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 515 | button.glass.large | height | 30 | 30 | 0 | 0 | light/flat |
| 516 | button.glass.extraLarge | width | 79 | 79 | 0 | 0 | light/flat |
| 517 | button.glass.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 518 | button.glass.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 519 | button.glass.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 520 | button.glassProminent.regular | ink.width | 39 | 39 | 0 | 0 | light/flat |
| 521 | button.glassProminent.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 522 | button.glassProminent.regular | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 523 | button.glassProminent.regular | ink.left | 14 | 14 | 0 | 0 | light/flat |
| 524 | button.glassProminent.large | ink.width | 39 | 39 | 0 | 0 | light/flat |
| 525 | button.glassProminent.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 526 | button.glassProminent.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 527 | button.glassProminent.large | height | 30 | 30 | 0 | 0 | light/flat |
| 528 | button.glassProminent.large | ink.left | 16 | 16 | 0 | 0 | light/flat |
| 529 | button.glassProminent.extraLarge | ink.width | 39 | 39 | 0 | 0 | light/flat |
| 530 | button.glassProminent.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 531 | button.glassProminent.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 532 | button.glassProminent.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 533 | button.glassProminent.extraLarge | ink.left | 20 | 20 | 0 | 0 | light/flat |
| 534 | button.bordered.regular | width | 65 | 65 | 0 | 0 | light/flat |
| 535 | button.bordered.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 536 | button.bordered.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 537 | button.bordered.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 538 | button.bordered.regular | height | 24 | 24 | 0 | 0 | light/flat |
| 539 | button.bordered.regular | ink.left | 13 | 13 | 0 | 0 | light/flat |
| 540 | button.bordered.regular | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 541 | button.bordered.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 542 | button.bordered.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 543 | button.bordered.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 544 | button.bordered.large | height | 28 | 28 | 0 | 0 | light/flat |
| 545 | button.bordered.large | ink.left | 15 | 15 | 0 | 0 | light/flat |
| 546 | button.bordered.large | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 547 | button.bordered.large | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 548 | button.bordered.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 549 | button.bordered.extraLarge | height | 36 | 36 | 0 | 0 | light/flat |
| 550 | button.bordered.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 551 | button.bordered.extraLarge | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 552 | button.borderedProminent.regular | edge.top.outline | -0 | -0 | 0 | 0 | light/flat |
| 553 | button.borderedProminent.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 554 | button.borderedProminent.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 555 | button.borderedProminent.regular | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 556 | button.borderedProminent.regular | height | 24 | 24 | 0 | 0 | light/flat |
| 557 | button.borderedProminent.regular | edge.top.rim | -0 | -0 | 0 | 0 | light/flat |
| 558 | button.borderedProminent.regular | ink.left | 13 | 13 | 0 | 0 | light/flat |
| 559 | button.borderedProminent.regular | edge.bottom.rim | -0 | -0 | 0 | 0 | light/flat |
| 560 | button.borderedProminent.regular | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 561 | button.borderedProminent.regular | edge.bottom.outline | -0 | -0 | 0 | 0 | light/flat |
| 562 | button.borderedProminent.regular | body.deltaE | (0, 122, 255) | (0, 122, 255) | 0 | 0 | light/flat |
| 563 | button.borderedProminent.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 564 | button.borderedProminent.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 565 | button.borderedProminent.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 566 | button.borderedProminent.large | height | 28 | 28 | 0 | 0 | light/flat |
| 567 | button.borderedProminent.large | edge.top.rim | -0 | -0 | 0 | 0 | light/flat |
| 568 | button.borderedProminent.large | ink.left | 15 | 15 | 0 | 0 | light/flat |
| 569 | button.borderedProminent.large | edge.bottom.rim | -0 | -0 | 0 | 0 | light/flat |
| 570 | button.borderedProminent.large | body.deltaE | (0, 122, 255) | (0, 122, 255) | 0 | 0 | light/flat |
| 571 | button.borderedProminent.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 572 | button.borderedProminent.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 573 | button.borderedProminent.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 574 | button.borderedProminent.extraLarge | height | 36 | 36 | 0 | 0 | light/flat |
| 575 | button.borderedProminent.extraLarge | edge.top.rim | -0 | 0 | -0 | 0 | light/flat |
| 576 | button.borderedProminent.extraLarge | ink.left | 19 | 19 | 0 | 0 | light/flat |
| 577 | button.borderedProminent.extraLarge | edge.bottom.rim | -0 | 0 | -0 | 0 | light/flat |
| 578 | button.borderedProminent.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 579 | button.borderedProminent.extraLarge | body.deltaE | (0, 122, 255) | (0, 122, 255) | 0 | 0 | light/flat |
| 580 | button.plain.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 581 | button.plain.regular | ink.baseline | 4.5 | 4.5 | 0 | 0 | light/flat |
| 582 | button.plain.regular | height | 11 | 11 | 0 | 0 | light/flat |
| 583 | button.plain.regular | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 584 | button.plain.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 585 | button.plain.large | ink.baseline | 4.5 | 4.5 | 0 | 0 | light/flat |
| 586 | button.plain.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 587 | button.plain.large | height | 11 | 11 | 0 | 0 | light/flat |
| 588 | button.plain.large | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 589 | button.plain.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 590 | button.plain.extraLarge | ink.baseline | 4.5 | 4.5 | 0 | 0 | light/flat |
| 591 | button.plain.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 592 | button.plain.extraLarge | height | 11 | 11 | 0 | 0 | light/flat |
| 593 | button.plain.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 594 | button.glass.destructive.regular | width | 67 | 67 | 0 | 0 | light/flat |
| 595 | button.glass.destructive.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 596 | button.glass.destructive.large | width | 71 | 71 | 0 | 0 | light/flat |
| 597 | button.glass.destructive.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 598 | button.glass.destructive.large | height | 30 | 30 | 0 | 0 | light/flat |
| 599 | button.glass.destructive.extraLarge | width | 79 | 79 | 0 | 0 | light/flat |
| 600 | button.glass.destructive.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 601 | button.glass.destructive.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 602 | button.glass.disabled.regular | width | 67 | 67 | 0 | 0 | light/flat |
| 603 | button.glass.disabled.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 604 | button.glass.disabled.large | width | 71 | 71 | 0 | 0 | light/flat |
| 605 | button.glass.disabled.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 606 | button.glass.disabled.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 607 | button.glass.disabled.large | height | 30 | 30 | 0 | 0 | light/flat |
| 608 | button.glass.disabled.extraLarge | width | 79 | 79 | 0 | 0 | light/flat |
| 609 | button.glass.disabled.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 610 | button.glass.disabled.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 611 | button.glass.disabled.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 612 | button.glassProminent.disabled.regular | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 613 | button.glassProminent.disabled.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 614 | button.glassProminent.disabled.large | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 615 | button.glassProminent.disabled.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 616 | button.glassProminent.disabled.large | height | 30 | 30 | 0 | 0 | light/flat |
| 617 | button.glassProminent.disabled.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 618 | button.glassProminent.disabled.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 619 | button.glassProminent.disabled.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 620 | button.plain.large | edge.top.outline | 0 | 0 | 0 | 0 | dark/picture |
| 621 | button.plain.extraLarge | edge.top.outline | 0 | 0 | 0 | 0 | dark/picture |
| 622 | toggle.switch.on | height | 25 | 25 | 0 | 0 | light/flat |
| 623 | stepper | height | 24 | 24 | 0 | 0 | light/flat |
| 624 | stepper | body.deltaE | (115, 115, 115) | (115, 115, 115) | 0 | 0 | light/flat |
| 625 | slider | width | 220 | 220 | 0 | 0 | light/flat |
| 626 | picker.segmented | width | 180 | 180 | 0 | 0 | light/flat |
| 627 | picker.segmented | height | 24 | 24 | 0 | 0 | light/flat |
| 628 | picker.segmented.disabled | width | 180 | 180 | 0 | 0 | light/flat |
| 629 | picker.segmented.disabled | height | 24 | 24 | 0 | 0 | light/flat |
| 630 | picker.menu | width | 100 | 100 | 0 | 0 | light/flat |
| 631 | picker.menu | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 632 | picker.menu | height | 24 | 24 | 0 | 0 | light/flat |
| 633 | picker.menu | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 634 | picker.menu | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 635 | picker.menu.disabled | shadow.reach | 4 | 4 | 0 | 0 | light/flat |
| 636 | picker.menu.disabled | shadow.depth | -5 | -5 | 0 | 0 | light/flat |
| 637 | textfield.roundedBorder | width | 202 | 202 | 0 | 0 | light/flat |
| 638 | textfield.roundedBorder | ink.width | 25 | 25 | 0 | 0 | light/flat |
| 639 | textfield.roundedBorder | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 640 | textfield.roundedBorder | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 641 | textfield.roundedBorder | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 642 | textfield.roundedBorder | height | 26 | 26 | 0 | 0 | light/flat |
| 643 | textfield.roundedBorder | ink.left | 7 | 7 | 0 | 0 | light/flat |
| 644 | textfield.roundedBorder | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 645 | textfield.roundedBorder | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 646 | textfield.roundedBorder.placeholder | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 647 | textfield.roundedBorder.placeholder | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 648 | textfield.roundedBorder.placeholder | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 649 | textfield.roundedBorder.placeholder | height | 26 | 26 | 0 | 0 | light/flat |
| 650 | textfield.roundedBorder.placeholder | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 651 | textfield.roundedBorder.placeholder | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 652 | textfield.automatic | width | 202 | 202 | 0 | 0 | light/flat |
| 653 | textfield.automatic | ink.width | 25 | 25 | 0 | 0 | light/flat |
| 654 | textfield.automatic | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 655 | textfield.automatic | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 656 | textfield.automatic | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 657 | textfield.automatic | height | 26 | 26 | 0 | 0 | light/flat |
| 658 | textfield.automatic | ink.left | 7 | 7 | 0 | 0 | light/flat |
| 659 | textfield.automatic | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 660 | textfield.automatic | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 661 | searchfield | width | 202 | 202 | 0 | 0 | light/flat |
| 662 | searchfield | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 663 | searchfield | ink.baseline | 7 | 7 | 0 | 0 | light/flat |
| 664 | searchfield | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 665 | searchfield | height | 26 | 26 | 0 | 0 | light/flat |
| 666 | searchfield | ink.left | 8 | 8 | 0 | 0 | light/flat |
| 667 | searchfield | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 668 | disclosure.closed | width | 51 | 51 | 0 | 0 | light/flat |
| 669 | disclosure.closed | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 670 | button.glass.cjk | height | 30 | 30 | 0 | 0 | light/flat |
| 671 | button.glass.cjk | ink.left | 16 | 16 | 0 | 0 | light/flat |
| 672 | textfield.cjk | width | 202 | 202 | 0 | 0 | light/flat |
| 673 | textfield.cjk | ink.width | 64 | 64 | 0 | 0 | light/flat |
| 674 | textfield.cjk | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 675 | textfield.cjk | ink.baseline | 7 | 7 | 0 | 0 | light/flat |
| 676 | textfield.cjk | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 677 | textfield.cjk | height | 26 | 26 | 0 | 0 | light/flat |
| 678 | textfield.cjk | ink.left | 7 | 7 | 0 | 0 | light/flat |
| 679 | textfield.cjk | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 680 | textfield.cjk | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 681 | picker.menu.disabled | ink.width | 92 | 92 | 0 | 0 | light/picture |
| 682 | picker.menu.disabled | ink.baseline | 7 | 7 | 0 | 0 | light/picture |
| 683 | picker.menu.disabled | ink.height | 14 | 14 | 0 | 0 | light/picture |
| 684 | picker.menu.disabled | ink.left | 4 | 4 | 0 | 0 | light/picture |
| 685 | glass.regular.rect | ink.width | 45 | 45 | 0 | 0 | light/flat |
| 686 | glass.regular.rect | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 687 | glass.clear.rect | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 688 | glass.clear.rect | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 689 | glass.clear.rect | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 690 | glass.clear.rect | height | 100 | 100 | 0 | 0 | light/flat |
| 691 | glass.regular.capsule | width | 162 | 162 | 0 | 0 | light/flat |
| 692 | glass.regular.capsule | height | 46 | 46 | 0 | 0 | light/flat |
| 693 | glass.clear.capsule | width | 162 | 162 | 0 | 0 | light/flat |
| 694 | glass.regular.circle | width | 66 | 66 | 0 | 0 | light/flat |
| 695 | glass.regular.circle | height | 66 | 66 | 0 | 0 | light/flat |
| 696 | sidebar | width | 220 | 220 | 0 | 0 | light/flat |
| 697 | sidebar | height | 720 | 720 | 0 | 0 | light/flat |
| 698 | toolbar.group | width | 460 | 460 | 0 | 0 | light/flat |
| 699 | toolbar.group | height | 52 | 52 | 0 | 0 | light/flat |
| 700 | sheet | width | 360 | 360 | 0 | 0 | light/flat/sheet |
| 701 | sheet | shadow.reach | 0 | 0 | 0 | 0 | light/flat/sheet |
| 702 | sheet | height | 120 | 120 | 0 | 0 | light/flat/sheet |
| 703 | sheet | shadow.depth | 0 | 0 | 0 | 0 | light/flat/sheet |
| 704 | alert | width | 260 | 260 | 0 | 0 | light/flat/alert |
| 705 | alert | shadow.reach | 0 | 0 | 0 | 0 | light/flat/alert |
| 706 | alert | height | 122 | 122 | 0 | 0 | light/flat/alert |
| 707 | menu | width | 173 | 173 | 0 | 0 | light/flat/menu |
| 708 | menu | height | 141 | 141 | 0 | 0 | light/flat/menu |
| 709 | menu | scrim | 0 | 0 | 0 | 0 | light/flat/menu |
| 710 | press.button.glass | width | 71 | 71 | 0 | 0 | light/flat |
| 711 | press.button.glass | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 712 | press.button.glass | height | 30 | 30 | 0 | 0 | light/flat |
| 713 | press.button.glassProminent | ink.width | 39 | 39 | 0 | 0 | light/flat |
| 714 | press.button.glassProminent | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 715 | press.button.glassProminent | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 716 | press.button.glassProminent | height | 30 | 30 | 0 | 0 | light/flat |
| 717 | press.button.glassProminent | ink.left | 16 | 16 | 0 | 0 | light/flat |
| 718 | press.segmented | width | 180 | 180 | 0 | 0 | light/flat |
| 719 | press.segmented | height | 24 | 24 | 0 | 0 | light/flat |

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
| button.glass.destructive.regular | light | 67×26 / 67×26 | 5.39 / 5.71 | 10 / 9 | 1.272 / 1.145 | (196, 196, 196) / (195, 195, 195) (0.28) | (-87, 23, 5, 2) / (-86, 21, 2, 0) | -1 / -2 | – / – |
| button.glass.destructive.large | light | 71×30 / 71×30 | 14.16 / 14.24 | 10 / 9 | 1.27 / 1.145 | (196, 196, 196) / (195, 195, 195) (0.19) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / -2 | – / – |
| button.glass.destructive.extraLarge | light | 79×38 / 79×38 | 17.8 / 17.4 | 10 / 9 | 1.266 / 1.145 | (196, 196, 196) / (195, 195, 195) (0.23) | (-86, 18, 6, 2) / (-86, 21, 2, -0) | -1 / -2 | – / – |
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
| button.glass.mini | dark | 48×15 / – | 5.06 / – | 7 / – | 1.003 / – | – | (0, 28, 5, 2) / – | -1 / – | – / – |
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
| button.glass.destructive.regular | dark | 67×26 / 67×24 | 7.93 / 4.03 | 10 / 9 | 1.318 / 1.126 | (137, 137, 137) / (137, 137, 137) (0.11) | (0, 30, 7, 4) / (30, 6, 4, 3) | -1 / -2 | – / – |
| button.glass.destructive.large | dark | 71×28 / 71×28 | 12.49 / 12.77 | 10 / 9 | 1.319 / 1.126 | (137, 137, 137) / (137, 137, 137) (0.12) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| button.glass.destructive.extraLarge | dark | 79×36 / 79×36 | 16.3 / 15.9 | 10 / 9 | 1.319 / 1.126 | (137, 137, 137) / (137, 137, 137) (0.03) | (28, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| button.glass.disabled.mini | dark | 48×15 / – | 5.06 / – | 6 / – | 0.915 / – | – | (0, 23, -0, -3) / – | -1 / – | 0.715 / – |
| button.glass.disabled.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.002 / – | – | (0, 28, 5, 2) / – | -1 / – | 0.726 / – |
| button.glass.disabled.regular | dark | 67×26 / 67×24 | 7.93 / 4.03 | 9 / 9 | 1.124 / 1.239 | (137, 137, 137) / (137, 137, 137) (0.12) | (0, 29, 6, 3) / (30, 6, 4, 3) | -1 / -2 | 0.72 / 0.725 |
| button.glass.disabled.large | dark | 71×28 / 71×28 | 12.49 / 12.77 | 9 / 9 | 1.118 / 1.239 | (137, 137, 137) / (137, 137, 137) (0.11) | (29, 7, 4, 1) / (30, 6, 4, 3) | -1 / -2 | 0.731 / 0.736 |
| button.glass.disabled.extraLarge | dark | 79×36 / 79×36 | 16.3 / 15.9 | 9 / 9 | 1.159 / 1.239 | (137, 137, 137) / (137, 137, 137) (0.03) | (28, 7, 4, 2) / (30, 6, 4, 3) | -1 / -2 | 0.776 / 0.779 |
| button.glassProminent.disabled.mini | dark | 48×15 / – | 5.06 / – | 6 / – | 0.918 / – | – | (0, 23, -0, -3) / – | -1 / – | 0.178 / – |
| button.glassProminent.disabled.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.002 / – | – | (0, 28, 5, 2) / – | -1 / – | 0.151 / – |
| button.glassProminent.disabled.regular | dark | 67×26 / 66×24 | 7.93 / 4.03 | 9 / 9 | 1.124 / 1.029 | (137, 137, 137) / (137, 137, 137) (0.13) | (0, 29, 6, 3) / (28, 4, 2, 1) | -1 / -2 | 0.145 / 0.14 |
| button.glassProminent.disabled.large | dark | 71×28 / 70×28 | 12.49 / 12.77 | 9 / 9 | 1.118 / 1.029 | (137, 137, 137) / (137, 137, 137) (0.13) | (29, 7, 4, 1) / (29, 5, 3, 2) | -1 / -2 | 0.132 / 0.13 |
| button.glassProminent.disabled.extraLarge | dark | 79×36 / 78×36 | 16.3 / 15.9 | 9 / 9 | 1.159 / 1.029 | (137, 137, 137) / (137, 137, 137) (0.04) | (28, 7, 4, 2) / (29, 5, 3, 2) | -1 / -2 | 0.118 / 0.116 |
| toggle.switch.off | light | 54×25 / 54×25 | 12.15 / 12.73 | 17 / 17 | 6.212 / 6.242 | (255, 255, 255) / (255, 255, 255) (0) | (-140, -141, -75, -59) / (-141, -142, -73, -61) | -3.4 / -3.5 | – / – |
| toggle.switch.on | light | 54×25 / 54×25 | 11.52 / 11.56 | 17 / 17 | 5.978 / 6.155 | (255, 255, 255) / (255, 255, 255) (0) | (-153, -154, -81, -64) / (-152, -153, -79, -66) | -3.5 / -3.5 | – / – |
| toggle.switch.disabled | light | 54×25 / 54×25 | 11.47 / 11.56 | 17 / 17 | 6.192 / 6.144 | (255, 255, 255) / (255, 255, 255) (0) | (-143, -144, -76, -60) / (-145, -147, -76, -63) | -3.5 / -3.5 | 0.812 / 0.844 |
| toggle.checkbox.off | light | 59×16 / 58×14 | – / – | 10 / 14 | 1.018 / 2.223 | – | (0, 0, -0, -18) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.on | light | 59×16 / 58×14 | – / – | 16 / 14 | 2.086 / 2.639 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.disabled | light | 59×16 / 58×14 | – / – | – / 14 | – / 2.157 | (108, 108, 108) / (96, 96, 96) (4.74) | (0, 0, 8, 4) / (0, 0, 13, -7) | 0 / 0 | 0.153 / 0.404 |
| stepper | light | 20×24 / 20×24 | 6.11 / 7.16 | 18 / 18 | 1.128 / 1.035 | (115, 115, 115) / (115, 115, 115) (0) | (4, 4, 4, -4) / (5, 5, 5, -7) | 0 / 0 | – / – |
| stepper.labelled | light | 82×24 / – | – / – | 19 / – | 1.044 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| slider | light | 220×19 / 220×18 | – / – | 16 / 16 | 6.946 / 7.091 | (117, 117, 117) / (116, 116, 116) (0.39) | (104, 116, 121, 132) / (106, 130, 124, 132) | -0.8 / -0.9 | – / – |
| slider.disabled | light | 220×18 / 220×18 | – / – | 16 / 16 | 8.591 / 8.549 | (115, 115, 115) / (114, 114, 114) (0.38) | (106, 118, 123, 134) / (107, 132, 126, 134) | -0.8 / -0.9 | 0.593 / 0.563 |
| picker.segmented | light | 180×24 / 180×24 | 6.11 / 7.32 | 16 / 16 | 4.853 / 4.922 | (120, 120, 120) / (122, 123, 125) (1.66) | (-10, -10, -10, -11) / (-10, -11, -11, -11) | 0 / 0 | – / – |
| picker.segmented.disabled | light | 180×24 / 180×24 | 6.11 / 7.32 | 16 / 16 | 12.578 / 11.02 | (117, 117, 117) / (118, 119, 121) (1.41) | (-1, -2, -2, -2) / (0, -0, -0, -1) | 0 / 0 | 0.672 / 0.483 |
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
| toggle.switch.off | dark | 53×25 / 53×25 | 13.32 / 13.74 | 17 / 17 | 7.851 / 8.024 | (238, 238, 238) / (238, 238, 238) (0.09) | (-101, -102, -53, -43) / (-101, -103, -54, -45) | -3.9 / -3.4 | – / – |
| toggle.switch.on | dark | 54×25 / 54×25 | 11.52 / 11.56 | 17 / 17 | 6.145 / 6.152 | (226, 237, 255) / (219, 236, 255) (2.3) | (-126, -126, -64, -52) / (-130, -132, -68, -56) | -3.9 / -3.5 | – / – |
| toggle.switch.disabled | dark | 54×25 / 54×25 | 11.52 / 11.56 | 17 / 17 | 6.206 / 6.138 | (230, 238, 250) / (224, 237, 250) (2.01) | (-117, -118, -60, -49) / (-125, -127, -65, -54) | -3.9 / -3.5 | 0.832 / 0.826 |
| toggle.checkbox.off | dark | 60×16 / 58×14 | – / – | 10 / 14 | 1.29 / 2.172 | – | (0, 0, 0, 38) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.on | dark | 60×16 / 58×14 | – / – | 16 / 14 | 2.964 / 2.63 | – | (0, 0, -3, 48) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.disabled | dark | 59×16 / 58×14 | – / – | – / 14 | – / 2.489 | – | (0, 0, -9, -0) / (0, 0, 10, 24) | 0 / 0 | 0.179 / 0.403 |
| stepper | dark | 20×24 / 20×24 | 6.11 / 6.11 | 18 / 18 | 1.181 / 1.022 | (144, 144, 144) / (144, 144, 144) (0) | (-5, -4, -4, 5) / (-5, -4, -4, 6) | 0 / 0 | – / – |
| stepper.labelled | dark | 82×24 / – | – / – | 19 / – | 1.277 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| slider | dark | 220×19 / 220×19 | – / – | 16 / 16 | 6.456 / 5.863 | (141, 141, 141) / (141, 141, 141) (0.03) | (71, 90, 93, 92) / (-19, 67, 88, 84) | -1 / -1 | – / – |
| slider.disabled | dark | 220×19 / 220×19 | – / – | 16 / 16 | 8.659 / 7.423 | (142, 142, 142) / (142, 142, 142) (0.05) | (69, 89, 91, 90) / (-20, 66, 87, 82) | -1 / -1 | 0.551 / 0.54 |
| picker.segmented | dark | 180×24 / 180×24 | 6.11 / 6.11 | 16 / 16 | 5.169 / 4.994 | (139, 139, 139) / (137, 137, 137) (0.71) | (-15, -16, -17, -17) / (-18, -19, -20, -20) | 0 / 0 | – / – |
| picker.segmented.disabled | dark | 180×24 / 180×24 | 6.11 / 6.11 | 16 / 16 | 12.851 / 5.107 | (139, 139, 139) / (138, 138, 138) (0.65) | (-11, -12, -12, -12) / (-8, -8, -9, -9) | 0 / 0 | 0.744 / 0.508 |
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
| glass.regular.rect | light | 242×102 / 240×100 | 15.93 / 17.07 | 13 / 13 | 1.223 / 1.036 | (200, 200, 199) / (137, 137, 137) (18.39) | (-92, 20, 4, 1) / (59, 12, 1, 0) | -5 / 0 | – / – |
| glass.clear.rect | light | 242×100 / 240×100 | 15.11 / 17.07 | 10 / 10 | 1.293 / 1.018 | (155, 155, 155) / (137, 137, 137) (6.01) | (95, 21, 13, 8) / (59, 12, 1, 0) | 0 / 0 | – / – |
| glass.regular.capsule | light | 162×46 / 162×46 | 21.8 / 22.54 | 13 / 13 | 1.188 / 0.993 | (196, 196, 196) / (195, 195, 195) (0.38) | (-87, 22, 5, 2) / (-86, 21, 2, 0) | -1 / -2 | – / – |
| glass.clear.capsule | light | 162×44 / 162×46 | 20.36 / 22.54 | 13 / 13 | 1.333 / 0.993 | (155, 155, 155) / (195, 195, 195) (11.23) | (95, 21, 13, 8) / (-86, 21, 2, 0) | 0 / -2 | – / – |
| glass.container.fusion | light | 136×66 / 134×64 | 31.58 / 30.76 | 44 / – | 1.647 / – | (197, 197, 196) / (195, 195, 195) (0.4) | (-82, -34, -17, -12) / (-16, -2, 0, -0) | -0.6 / 0 | – / – |
| glass.regular.circle | light | 66×66 / 66×66 | 31.54 / 32.49 | – / – | – / – | (197, 197, 197) / (195, 195, 195) (0.48) | (-83, -29, -15, -12) / (-81, -55, -26, -18) | -1.1 / -1.4 | – / – |
| form.grouped | light | 323×123 / 323×123 | – / – | 122 / 122 | 1.583 / 1.566 | (118, 118, 118) / (119, 119, 119) (0.12) | (0, 0, 0, 0) / (0, 0, 0, 0) | -4 / -4 | – / – |
| glass.regular.rect | dark | 242×106 / 240×100 | 19.49 / 15.86 | 13 / 13 | 1.315 / 1.301 | (125, 125, 125) / (112, 112, 112) (5.16) | (0, 30, 6, 4) / (39, 6, 1, 0) | -5 / 0 | – / – |
| glass.clear.rect | dark | 242×100 / 240×100 | 15.11 / 15.86 | 10 / 10 | 1.287 / 1.201 | (155, 155, 155) / (112, 112, 112) (15.71) | (95, 21, 13, 8) / (39, 6, 1, 0) | 0 / 0 | – / – |
| glass.regular.capsule | dark | 162×44 / 162×44 | 20.81 / 20.76 | 12 / 13 | 1.312 / 1.227 | (137, 137, 137) / (137, 137, 137) (0.12) | (31, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| glass.clear.capsule | dark | 162×44 / 162×44 | 20.36 / 20.76 | 12 / 13 | 1.303 / 1.227 | (155, 155, 155) / (137, 137, 137) (6.05) | (95, 21, 13, 8) / (30, 6, 4, 3) | 0 / -2 | – / – |
| glass.container.fusion | dark | 136×64 / 134×64 | 30.34 / 31.73 | – / – | – / – | (137, 137, 137) / (137, 137, 137) (0.08) | (14, 10, 5, 3) / (13, 13, 8, 5) | -0.6 / 0 | – / – |
| glass.regular.circle | dark | 66×64 / 66×64 | 30.37 / 31 | – / – | – / – | (138, 138, 138) / (137, 137, 137) (0.19) | (16, 10, 5, 3) / (-13, 1, 0, -1) | -1 / -1.5 | – / – |
| form.grouped | dark | 320×124 / 320×123 | – / – | 122 / 122 | 1.801 / 1.722 | (139, 139, 139) / (139, 139, 139) (0.05) | (0, 0, 0, 0) / (0, 0, 0, 0) | 4 / 4 | – / – |
| sidebar | light | 220×720 / 220×720 | 0 / 0 | 151 / 150 | 6.71 / 7.38 | (198, 198, 198) / (197, 197, 197) (0.25) | (-0, -0, -0, -0) / (0, 0, 0, 0) | – / – | – / – |
| toolbar.group | light | 460×52 / 460×52 | 0 / 0 | 19 / 16 | 1.074 / 1.015 | (242, 242, 242) / (242, 242, 242) (0.08) | (-7, -7, -7, -7) / (-7, -7, -7, -7) | – / – | – / – |
| sheet (sheet) | light | 360×120 / 360×120 | 15.79 / 15.34 | 77 / 77 | 1.578 / 1.908 | (254, 254, 254) / (254, 254, 254) (0.01) | (-22, 1, 1, 1) / (-22, 1, 1, 1) | 0 / 0 | – / – |
| alert (alert) | light | 260×122 / 260×122 | 27.6 / 27.48 | 79 / 79 | 3.886 / 3.795 | (214, 214, 214) / (213, 213, 213) (0.16) | (19, 5, 2, 2) / (21, 6, 5, 2) | 0 / 0 | – / – |
| menu (menu) | light | 173×141 / 173×141 | 12.77 / 12.86 | 85 / 85 | 2.535 / 2.457 | (203, 203, 203) / (204, 204, 204) (0.24) | (20, 4, 2, 0) / (20, 4, 2, 1) | 0 / -16 | – / – |
| sidebar | dark | 220×720 / 220×720 | 0 / 0 | 164 / 150 | 8.07 / 8.882 | (82, 82, 83) / (81, 81, 81) (0.76) | (-0, -0, -0, -0) / (0, 0, 0, 0) | – / – | – / – |
| toolbar.group | dark | 460×52 / 460×52 | 0 / 0 | 28 / 22 | 1.706 / 1.181 | (90, 90, 92) / (90, 90, 90) (1.03) | (-32, -32, -32, -32) / (-33, -33, -33, -33) | – / – | – / – |
| sheet (sheet) | dark | 360×120 / 360×120 | 17.13 / 16.08 | 77 / 77 | 2.051 / 2.143 | (32, 30, 30) / (32, 30, 30) (0.05) | (19, -1, -1, -1) / (18, -1, -1, -1) | 0 / 0 | – / – |
| alert (alert) | dark | 260×122 / 260×122 | 28.31 / 28.25 | 79 / 79 | 4.586 / 4.108 | (90, 90, 90) / (90, 90, 90) (0.05) | (32, 5, 1, -0) / (30, 2, -0, -2) | 0 / 0 | – / – |
| menu (menu) | dark | 173×141 / 173×141 | – / – | 124 / 124 | 1.799 / 1.634 | (150, 150, 150) / (152, 152, 152) (0.59) | (4, 0, 0, 0) / (1, 0, 0, 0) | 0 / -17 | – / – |
| press.button.glass | light | 71×30 / 71×30 | 14.16 / 14.24 | 10 / 10 | 1.27 / 1.141 | (196, 196, 196) / (195, 195, 195) (0.19) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / -2 | – / – |
| press.button.glassProminent | light | 71×30 / 70×30 | 13.69 / 13.91 | 10 / 10 | 1.013 / 1.141 | (0, 118, 240) / (0, 124, 248) (2.38) | (-18, 26, 6, 4) / (-24, 26, 7, 4) | -1 / -2 | – / – |
| press.toggle.switch | light | 54×25 / 54×25 | 11.42 / 11.56 | 17 / 17 | 5.977 / 6.154 | (255, 255, 255) / (255, 255, 255) (0) | (-153, -154, -82, -64) / (-152, -153, -79, -66) | -3.6 / -3.5 | – / – |
| press.slider | light | 220×18 / 220×18 | – / – | 16 / 16 | 6.945 / 7.091 | (117, 117, 117) / (116, 116, 116) (0.39) | (104, 117, 121, 132) / (106, 130, 124, 132) | -0.8 / -0.9 | – / – |
| press.segmented | light | 180×24 / 180×24 | 6.11 / 7.32 | 16 / 16 | 4.853 / 4.922 | (120, 120, 120) / (122, 123, 125) (1.66) | (-10, -10, -10, -11) / (-10, -11, -11, -11) | 0 / 0 | – / – |
| press.button.glass (press.button.glass) | light | 71×30 / 71×30 | 14.8 / 14.24 | 10 / 10 | 1.319 / 1.136 | (177, 177, 177) / (175, 175, 175) (0.46) | (-67, 24, 7, 3) / (-66, 22, 2, -0) | -1 / -2 | – / – |
| press.button.glassProminent (press.button.glassProminent) | light | 71×30 / 70×30 | 13.69 / 13.91 | 10 / 10 | 1.044 / 1.141 | (0, 96, 222) / (0, 103, 231) (2.4) | (-1, 30, 7, 4) / (-6, 29, 7, 4) | -1 / -2 | – / – |
| press.toggle.switch (press.toggle.switch) | light | 54×25 / 54×25 | 11.42 / 11.56 | 17 / 17 | 5.977 / 6.154 | (255, 255, 255) / (255, 255, 255) (0) | (-153, -154, -82, -64) / (-152, -153, -79, -66) | -3.6 / -3.5 | – / – |
| press.slider (drag.slider) | light | 220×31 / 220×31 | – / – | 12 / 6 | 5.525 / 5.924 | (117, 117, 117) / (117, 117, 117) (0.12) | (-19, -1, 22, 17) / (-18, -2, 22, 20) | -0.8 / -0.6 | – / – |
| press.segmented (press.segmented) | light | 180×24 / 180×24 | 5.47 / 6.3 | 16 / 16 | 5.028 / 5.086 | (112, 112, 112) / (114, 115, 117) (1.56) | (-4, -5, -5, -6) / (-4, -5, -5, -6) | 0 / 0 | – / – |
| press.button.glass | dark | 71×28 / 71×28 | 12.49 / 12.77 | 10 / 10 | 1.319 / 1.288 | (137, 137, 137) / (137, 137, 137) (0.12) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / -2 | – / – |
| press.button.glassProminent | dark | 71×28 / 70×28 | 12.21 / 12.59 | 10 / 10 | 1.241 / 1.141 | (0, 142, 255) / (0, 144, 255) (1.06) | (24, 5, 3, 2) / (23, 6, 3, 2) | -1 / -2 | – / – |
| press.toggle.switch | dark | 54×25 / 54×25 | 11.52 / 11.56 | 17 / 17 | 6.145 / 6.151 | (226, 237, 255) / (219, 236, 255) (2.3) | (-126, -126, -64, -52) / (-130, -132, -68, -56) | -3.9 / -3.5 | – / – |
| press.slider | dark | 220×19 / 220×19 | – / – | 16 / 16 | 6.456 / 5.863 | (141, 141, 141) / (141, 141, 141) (0.03) | (71, 90, 93, 92) / (-19, 67, 88, 84) | -1 / -1 | – / – |
| press.segmented | dark | 180×24 / 180×24 | 6.11 / 6.11 | 16 / 16 | 5.169 / 4.994 | (139, 139, 139) / (137, 137, 137) (0.71) | (-15, -16, -17, -17) / (-18, -19, -20, -20) | 0 / 0 | – / – |
| press.button.glass (press.button.glass) | dark | 71×28 / 71×28 | 13.13 / 12.77 | 10 / 10 | 1.309 / 1.285 | (157, 157, 157) / (157, 157, 157) (0.06) | (27, 6, 4, 1) / (31, 5, 3, 2) | -1 / -2 | – / – |
| press.button.glassProminent (press.button.glassProminent) | dark | 71×28 / 70×28 | 12.21 / 12.59 | 10 / 10 | 1.271 / 1.141 | (0, 162, 255) / (1, 164, 255) (1.01) | (22, 5, 3, 2) / (23, 6, 3, 1) | -1 / -2 | – / – |
| press.toggle.switch (press.toggle.switch) | dark | 54×25 / 54×25 | 11.52 / 11.56 | 17 / 17 | 6.145 / 6.151 | (226, 237, 255) / (219, 236, 255) (2.3) | (-126, -126, -64, -52) / (-130, -132, -68, -56) | -3.9 / -3.5 | – / – |
| press.slider (drag.slider) | dark | 220×33 / 220×33 | – / – | 16 / 6 | 4.728 / 5.929 | (141, 141, 141) / (141, 141, 141) (0.06) | (-30, -12, 10, 6) / (-28, -12, 13, 10) | -0.8 / -0.4 | – / – |
| press.segmented (press.segmented) | dark | 180×24 / 180×24 | 5.47 / 5.7 | 16 / 16 | 5.243 / 5.082 | (148, 148, 148) / (145, 145, 145) (0.81) | (-22, -22, -23, -23) / (-24, -25, -26, -26) | 0 / 0 | – / – |

## Sides (flat backdrop): highlight, dark line, colours parting, shadow

Per side, native / web: `hi` the outer 2pt's brightest lift over the face, `line` the outermost point against the backdrop, `tint` blue − red over the outer 2pt less the face's, `chroma` the largest |blue − red| there, `shift` (pt) red's lift centred less blue's, and the shadow outside: deepest level @ how far out (pt), reach (pt).

| slot | theme | side | hi N / W | line N / W | tint N / W | chroma N / W | shift N / W | shadow N / W |
|---|---|---|---|---|---|---|---|---|
| button.glass.regular | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.regular | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.regular | light | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.regular | light | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.large | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.large | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.large | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.large | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.extraLarge | light | top | 20.3 / 21 | -18.9 / -19 | -0 / 0 | 0.1 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.extraLarge | light | bottom | 19 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.extraLarge | light | left | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.extraLarge | light | right | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | light | top | 24.5 / 23.2 | -44.5 / -44.5 | -12 / -19 | 36.5 / 43 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | light | bottom | 24.5 / 23.2 | -44.5 / -44.5 | -12.5 / -19 | 37.5 / 43 | – / – | -1@8 r0 / -2@2 r2 |
| button.glassProminent.regular | light | left | 0 / 0 | -53.5 / -50.8 | -24 / -25 | 48 / 50 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | light | right | 0 / 0 | -53.5 / -50.8 | -24 / -25 | 48 / 50 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | light | top | 24.5 / 23.2 | -44.5 / -44.5 | -12 / -19 | 36.5 / 43 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | light | bottom | 24.5 / 23.2 | -44.5 / -44.5 | -12.5 / -19 | 37.5 / 43 | – / – | -1@8 r0 / -2@2 r2 |
| button.glassProminent.large | light | left | -0.8 / -0.8 | -51.8 / -51.3 | -23 / -28.5 | 45 / 56 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | light | right | -0.8 / -1.6 | -51.8 / -51.9 | -23 / -32 | 45 / 62 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.extraLarge | light | top | 24.2 / 23.2 | -44.4 / -44.5 | -12 / -19 | 36.6 / 43 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.extraLarge | light | bottom | 24.2 / 23.2 | -44.5 / -44.5 | -12.5 / -19 | 37.6 / 43 | – / – | -1@8 r0 / -2@2 r2 |
| button.glassProminent.extraLarge | light | left | -0.1 / 0 | -51.9 / -50.8 | -23.5 / -25 | 46 / 50 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.extraLarge | light | right | -0.1 / 0 | -51.9 / -50.8 | -23.5 / -25 | 46 / 50 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.regular | light | bottom | -13.7 / -16.9 | -67.2 / -67 | 0 / 0 | 0 / 0 | – / – | -9@1 r7 / -9.1@1 r7 |
| button.bordered.regular | light | left | 36.5 / 56.5 | -64 / -47 | 0 / 0 | 0 / 0 | 0 / 0 | -8@12 r12 / -8@12 r12 |
| button.bordered.regular | light | right | -50 / -42.5 | -73 / -60 | 0 / 0 | 0 / 0 | – / – | -8@12 r12 / -8@12 r12 |
| button.bordered.large | light | bottom | -11.3 / -14.8 | -62.8 / -64 | 0 / 0 | 0 / 0 | – / – | -8.9@1 r9 / -9@1 r9 |
| button.bordered.large | light | left | 36.5 / 56.5 | -64 / -47 | 0 / 0 | 0 / 0 | 0 / 0 | -8@12 r12 / -8@12 r12 |
| button.bordered.large | light | right | -50 / -42.5 | -73 / -60 | 0 / 0 | 0 / 0 | – / – | -8@12 r12 / -8@12 r12 |
| button.bordered.extraLarge | light | bottom | -9.4 / -12.2 | -58.4 / -59.6 | 0 / 0 | 0 / 0 | – / – | -8.8@1 r12 / -8.9@1 r12 |
| button.bordered.extraLarge | light | left | 36.5 / 56.5 | -64 / -47 | 0 / 0 | 0 / 0 | 0 / 0 | -8@12 r12 / -8@12 r12 |
| button.bordered.extraLarge | light | right | -50 / -42.5 | -73 / -60 | 0 / 0 | 0 / 0 | – / – | -8@12 r12 / -8@12 r12 |
| button.borderedProminent.regular | light | top | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | light | bottom | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | light | left | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | light | right | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | light | top | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | light | bottom | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | light | left | 1.3 / 0.6 | -21 / -21.7 | -4.5 / -3.5 | 9 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | light | right | 1.3 / 1.2 | -21 / -21.1 | -4.5 / -7.5 | 9 / 15 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.extraLarge | light | top | 0 / 0 | -22.3 / -22.3 | -0 / 0 | 0.1 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.extraLarge | light | bottom | 0 / 0 | -22.3 / -22.3 | -0 / 0 | 0.1 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.extraLarge | light | left | 1.3 / 0 | -21 / -22.3 | -4.5 / 0 | 9 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.extraLarge | light | right | 1.3 / 0 | -21 / -22.3 | -4.5 / 0 | 9 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.regular | light | top | 27.5 / 27.3 | -15.9 / -17.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.regular | light | bottom | -1.4 / -3.2 | -44.6 / -43.2 | 0 / 0 | 0 / 0 | – / – | -0.5@1 r0 / -0.4@1 r0 |
| button.plain.regular | light | left | 2.5 / 59.5 | -99 / -42 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.regular | light | right | -31 / -45 | -32 / -55 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.large | light | top | 27.5 / 27.3 | -15.9 / -17.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.large | light | bottom | -1.4 / -3.2 | -44.6 / -43.2 | 0 / 0 | 0 / 0 | – / – | -0.5@1 r0 / -0.4@1 r0 |
| button.plain.large | light | left | 2.5 / 59.5 | -99 / -42 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.large | light | right | -31 / -45 | -32 / -55 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.extraLarge | light | top | 27.5 / 27.3 | -15.9 / -17.5 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.extraLarge | light | bottom | -1.4 / -3.2 | -44.6 / -43.2 | 0 / 0 | 0 / 0 | – / – | -0.5@1 r0 / -0.4@1 r0 |
| button.plain.extraLarge | light | left | 2.5 / 59.5 | -99 / -42 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.extraLarge | light | right | -31 / -45 | -32 / -55 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.destructive.regular | light | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | light | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.destructive.large | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.extraLarge | light | top | 20.3 / 21 | -18.9 / -19 | -0 / 0 | 0.1 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.extraLarge | light | bottom | 19 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.destructive.extraLarge | light | left | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.extraLarge | light | right | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.disabled.regular | light | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | light | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.disabled.large | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.extraLarge | light | top | 20.3 / 21 | -18.9 / -19 | -0 / 0 | 0.1 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.extraLarge | light | bottom | 19 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.disabled.extraLarge | light | left | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.extraLarge | light | right | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glassProminent.disabled.regular | light | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | light | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glassProminent.disabled.large | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.extraLarge | light | top | 20.3 / 21 | -18.9 / -19 | -0 / 0 | 0.1 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.extraLarge | light | bottom | 19 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glassProminent.disabled.extraLarge | light | left | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.extraLarge | light | right | -3 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.regular | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.regular | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.regular | dark | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.regular | dark | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.large | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.large | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.large | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.large | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.extraLarge | dark | top | 28.7 / 28.5 | 39.7 / 39 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.extraLarge | dark | bottom | 27.2 / 28.5 | 38.7 / 39 | 0 / 0 | 0 / 0 | -0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.extraLarge | dark | left | -1 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.extraLarge | dark | right | -1 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glassProminent.regular | dark | top | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | dark | bottom | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | -1@9 r0 / -2@3 r3 |
| button.glassProminent.regular | dark | left | 0 / 0 | -64 / -64 | -127.5 / -127.5 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | dark | right | 0 / 0 | -64 / -64 | -127.5 / -127.5 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | dark | top | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | dark | bottom | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | -1@9 r0 / -2@3 r3 |
| button.glassProminent.large | dark | left | -0.7 / -1.4 | -57 / -62 | -127.5 / -131 | 255 / 255 | – / – | -1@1 r0 / 0@12 r0 |
| button.glassProminent.large | dark | right | -0.7 / -3.5 | -57 / -60 | -127.5 / -135 | 255 / 255 | – / – | -1@1 r0 / 0@12 r0 |
| button.glassProminent.extraLarge | dark | top | 23 / 21.5 | 16 / 16.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.extraLarge | dark | bottom | 23 / 21.5 | 16 / 16.3 | 0 / 0 | 0 / 0 | – / – | -1@9 r0 / -2@3 r3 |
| button.glassProminent.extraLarge | dark | left | -0.7 / 0 | -58 / -64 | -127.5 / -127.5 | 255 / 255 | – / – | -1@1 r0 / 0@12 r0 |
| button.glassProminent.extraLarge | dark | right | -0.7 / 0 | -58 / -64 | -127.5 / -127.5 | 255 / 255 | – / – | -1@1 r0 / 0@12 r0 |
| button.bordered.regular | dark | top | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.regular | dark | bottom | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.regular | dark | left | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.regular | dark | right | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.large | dark | top | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.large | dark | bottom | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.large | dark | left | 0 / 0 | 10 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.large | dark | right | 0 / 0 | 10 / 10 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.extraLarge | dark | top | 0 / 0 | 10.9 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.extraLarge | dark | bottom | 0 / 0 | 10.9 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.extraLarge | dark | left | 0 / 0 | 10 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.extraLarge | dark | right | 0 / 0 | 10 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | dark | top | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | dark | bottom | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | dark | left | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | dark | right | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | dark | top | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | dark | bottom | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | dark | left | 1.3 / 0.6 | -21 / -21.7 | -4.5 / -3.5 | 9 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | dark | right | 1.3 / 1.2 | -21 / -21.1 | -4.5 / -7.5 | 9 / 15 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.extraLarge | dark | top | 0 / 0 | -22.3 / -22.3 | -0 / 0 | 0.1 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.extraLarge | dark | bottom | 0 / 0 | -22.3 / -22.3 | -0 / 0 | 0.1 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.extraLarge | dark | left | 1.3 / 0 | -21 / -22.3 | -4.5 / 0 | 9 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.extraLarge | dark | right | 1.3 / 0 | -21 / -22.3 | -4.5 / 0 | 9 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.regular | dark | top | -33.8 / -26.8 | 26.1 / 21.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.regular | dark | bottom | 7 / 7.3 | 51.5 / 52.7 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.regular | dark | left | 1 / 2.5 | 109 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.regular | dark | right | 100 / 108 | 53 / 27 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.large | dark | top | -33.8 / -26.8 | 26.1 / 21.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.large | dark | bottom | 7 / 7.3 | 51.5 / 52.7 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.large | dark | left | 1 / 2.5 | 109 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.large | dark | right | 100 / 108 | 53 / 27 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.extraLarge | dark | top | -33.8 / -26.8 | 26.1 / 21.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.extraLarge | dark | bottom | 7 / 7.3 | 51.5 / 52.7 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.extraLarge | dark | left | 1 / 2.5 | 109 / 27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.extraLarge | dark | right | 100 / 108 | 53 / 27 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.destructive.regular | dark | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | dark | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.destructive.large | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.destructive.large | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.destructive.extraLarge | dark | top | 28.7 / 28.5 | 39.7 / 39 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.extraLarge | dark | bottom | 27.2 / 28.5 | 38.7 / 39 | 0 / 0 | 0 / 0 | -0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.destructive.extraLarge | dark | left | -1 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.destructive.extraLarge | dark | right | -1 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.disabled.regular | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.disabled.regular | dark | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | dark | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.disabled.large | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.disabled.large | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.disabled.extraLarge | dark | top | 28.7 / 28.5 | 39.7 / 39 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.extraLarge | dark | bottom | 27.2 / 28.5 | 38.7 / 39 | 0 / 0 | 0 / 0 | -0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.disabled.extraLarge | dark | left | -1 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glass.disabled.extraLarge | dark | right | -1 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glassProminent.disabled.regular | dark | left | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | dark | right | 0 / 0 | -64 / -64 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glassProminent.disabled.large | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glassProminent.disabled.extraLarge | dark | top | 28.7 / 28.5 | 39.7 / 39 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.extraLarge | dark | bottom | 27.2 / 28.5 | 38.7 / 39 | 0 / 0 | 0 / 0 | -0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glassProminent.disabled.extraLarge | dark | left | -1 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| button.glassProminent.disabled.extraLarge | dark | right | -1 / 0 | -58 / -64 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| toggle.switch.off | light | top | -88.3 / -85.8 | -13.6 / -13.7 | 0 / 0 | 0 / 0 | – / – | -2.2@1 r7 / -2.6@1 r7 |
| toggle.switch.off | light | bottom | -90.2 / -87.1 | -16.4 / -16.1 | 0 / 0 | 0.1 / 0 | – / – | -4.3@1 r12 / -4.2@1 r11 |
| toggle.switch.off | light | left | -142 / -142 | -15 / -15 | 0 / 0 | 0 / 0 | – / – | -4@2 r6 / -3@2 r6 |
| toggle.switch.off | light | right | 0 / 1 | -11 / -10 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | light | top | -104.7 / -100.7 | -26.5 / -24.9 | 164.8 / 163.8 | 164.9 / 165.7 | – / – | -2.3@1 r7 / -2.8@1 r7 |
| toggle.switch.on | light | bottom | -107.1 / -102.5 | -29.4 / -27.4 | 161.9 / 158.1 | 163.1 / 161.4 | – / – | -4.6@1 r12 / -4.4@1 r11 |
| toggle.switch.on | light | left | -0.1 / 0.6 | -24.6 / -21.7 | 1 / -3.5 | 1.5 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | light | right | -155.2 / -151.6 | -28.2 / -24.6 | 235.5 / 234.5 | 239 / 238 | – / – | -3@1 r7 / -3@2 r6 |
| toggle.switch.disabled | light | top | -97.5 / -96.2 | -16.2 / -18.2 | 102.1 / 114.8 | 102.4 / 116 | – / – | -2.4@1 r7 / -2.8@1 r7 |
| toggle.switch.disabled | light | bottom | -99.5 / -98.1 | -18.9 / -20.9 | 99.1 / 111 | 99.9 / 113.5 | – / – | -4.5@1 r12 / -4.4@1 r11 |
| toggle.switch.disabled | light | left | -0 / 0.5 | -13.4 / -15.1 | -1 / -2.5 | 1.5 / 5 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | light | right | -144.5 / -145.4 | -17.5 / -18.4 | 145.5 / 165.5 | 147 / 168 | – / – | -3@1 r5 / -3@2 r6 |
| toggle.checkbox.off | light | top | 22.3 / 29.9 | -11.2 / -12.9 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.off | light | bottom | -11.4 / -12.7 | -39.5 / -48.1 | 0 / 0 | 0 / 0 | – / – | -1.3@1 r1 / -1.4@1 r1 |
| toggle.checkbox.off | light | left | 0 / 0 | -11 / 88.8 | 0 / 2.5 | 0 / 5 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.off | light | right | -31.5 / -22 | -66 / -67 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| toggle.checkbox.on | light | top | 22.3 / 29.9 | -11.2 / -12.9 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.on | light | bottom | -11.4 / -12.7 | -39.5 / -48.1 | 0 / 0 | 0 / 0 | – / – | -1.3@1 r1 / -1.4@1 r1 |
| toggle.checkbox.on | light | left | -141.1 / -113.5 | -24.5 / -22.3 | 232.5 / 194 | 233 / 194 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.on | light | right | -31.5 / -22 | -66 / -67 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| toggle.checkbox.disabled | light | bottom | -3.3 / -5.1 | -11.1 / -19.5 | 0 / 0 | 0 / 0 | – / – | -0.4@1 r0 / -0.5@1 r0 |
| toggle.checkbox.disabled | light | left | -23.5 / -45.7 | -33 / -9.5 | 0 / 78.5 | 0 / 78.5 | – / – | -9@3 r3 / 0@12 r0 |
| toggle.checkbox.disabled | light | right | -9 / -9 | -19 / -27 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| stepper | light | top | -10.5 / -1.5 | -30 / -23 | 0 / 0 | 0 / 0 | – / – | -8@3 r3 / -8@3 r3 |
| stepper | light | bottom | -51 / -1.5 | -62 / -23 | 0 / 0 | 0 / 0 | – / – | -8@2 r2 / -8@2 r2 |
| stepper | light | left | 0 / 0 | -19 / -19 | 0 / 0 | 0 / 0 | – / – | -8@2 r3 / -8@3 r3 |
| stepper | light | right | 0 / 0 | -19 / -19 | 0 / 0 | 0 / 0 | – / – | -8@2 r3 / -8@3 r3 |
| slider | light | top | 0 / 0 | 124 / 127 | 0 / 0 | 0 / 0 | – / – | -4@1 r5 / -5@1 r5 |
| slider | light | bottom | 0 / 0 | 124 / 127 | 0 / 0 | 0 / 0 | – / – | -10@1 r10 / -10@1 r11 |
| slider | light | left | 0 / 0 | 70 / 52.9 | 0 / 10 | 0 / 20 | – / – | -7@1 r6 / -7@1 r8 |
| slider | light | right | 0 / 0 | 70 / 50 | 0 / 0 | 0 / 0 | – / – | -8@1 r6 / -7@1 r8 |
| slider.disabled | light | top | 0 / 0 | 124 / 127 | 0 / 0 | 0 / 0 | – / – | -5@1 r4 / -5@1 r5 |
| slider.disabled | light | bottom | 0 / 0 | 124 / 127 | 0 / 0 | 0 / 0 | – / – | -10@1 r10 / -10@1 r11 |
| slider.disabled | light | left | 0 / 0 | 70 / 53 | 0 / 0 | 0 / 0 | – / – | -8@1 r8 / -7@1 r8 |
| slider.disabled | light | right | 0 / 0 | 70 / 50 | 0 / 0 | 0 / 0 | – / – | -8@1 r7 / -7@1 r8 |
| picker.segmented | light | top | 1.9 / 2 | -22 / -19.8 | -19.6 / -22 | 27 / 29.8 | – / – | 0@12 r0 / 0@12 r0 |
| picker.segmented | light | bottom | 1.9 / 2 | -22 / -19.8 | -19.6 / -20.6 | 27 / 29.5 | – / – | 0@12 r0 / 0@12 r0 |
| picker.segmented | light | left | -21 / -44.9 | -29 / -99.9 | 0 / 1.5 | 0 / 2 | – / – | -8@12 r12 / -7.1@1 r12 |
| picker.segmented | light | right | -23 / -33.7 | -38 / -48.8 | 0 / 1.5 | 0 / 3 | – / – | -8@12 r12 / -5.1@12 r12 |
| picker.segmented.disabled | light | top | 0.8 / 0.9 | -14.5 / -11.3 | -12.6 / -8.8 | 17.3 / 12 | – / – | 0@12 r0 / 0@12 r0 |
| picker.segmented.disabled | light | bottom | 0.8 / 0.9 | -14.5 / -11.3 | -12.6 / -8.3 | 17.3 / 11.9 | – / – | 0@12 r0 / 0@12 r0 |
| picker.segmented.disabled | light | left | -3 / -18.2 | -37 / -44 | 0 / 1 | 0 / 1 | – / – | -14@1 r12 / -6.1@1 r12 |
| picker.segmented.disabled | light | right | 9.5 / -13.9 | -36 / -23 | 0 / 1 | 0 / 1 | 0 / – | -17@1 r12 / -5.1@12 r12 |
| picker.menu | light | bottom | 1 / 0.7 | -39 / -40 | 0 / 0 | 0 / 0 | – / – | -8.2@1 r7 / -8.2@1 r7 |
| picker.menu | light | left | -21 / -60 | -29 / -79 | 0 / 0 | 0 / 0 | – / – | -8@12 r12 / -8@12 r12 |
| picker.menu | light | right | 12.5 / 2.5 | -88 / -60 | 0 / 0 | 0 / 0 | 0 / – | -8@12 r12 / -8@12 r12 |
| picker.menu.disabled | light | left | -8 / -17 | -35 / -22 | 0 / 0 | 0 / 0 | – / – | -7@1 r12 / -5@12 r12 |
| picker.menu.disabled | light | right | 2.5 / -1.5 | -35 / -34 | 0 / 0 | 0 / 0 | – / – | -10@1 r12 / -6@1 r12 |
| textfield.roundedBorder | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.roundedBorder | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.roundedBorder | light | left | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.roundedBorder | light | right | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.roundedBorder.placeholder | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.roundedBorder.placeholder | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.roundedBorder.placeholder | light | left | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.roundedBorder.placeholder | light | right | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.automatic | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.automatic | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.automatic | light | left | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.automatic | light | right | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| searchfield | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| searchfield | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| searchfield | light | left | 0 / 0 | 108 / 106 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| searchfield | light | right | 0 / 0 | 108 / 102 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -8@1 r1 |
| disclosure.closed | light | bottom | 5.1 / 5.4 | -46.1 / -46.6 | 0 / 0 | 0 / 0 | 0 / 0 | -0.8@1 r0 / -0.9@1 r0 |
| disclosure.closed | light | left | -71 / -54 | -71 / -54 | 0 / 0 | 0 / 0 | – / – | -5@1 r1 / 0@12 r0 |
| disclosure.closed | light | right | 1.5 / 6.5 | -30 / -34 | 0 / 0 | 0 / 0 | – / 0 | -3@1 r1 / -5@1 r1 |
| disclosure.open | light | top | -1 / 0 | -13.8 / -0.2 | 0 / 0 | 0 / 0 | – / – | -5.7@2 r3 / -14.4@1 r10 |
| disclosure.open | light | bottom | -3.8 / -4.8 | -48.2 / -56.5 | 0 / 0 | 0 / 0 | – / – | -0.8@1 r0 / -0.9@1 r0 |
| button.glass.cjk | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.cjk | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| button.glass.cjk | light | left | 0 / -5 | -63 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.cjk | light | right | 0 / -11 | -63 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.cjk | light | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.cjk | light | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.cjk | light | left | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| textfield.cjk | light | right | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -9@1 r1 / -9@1 r1 |
| label.cjk | light | bottom | 31.9 / 36 | -13.2 / -15.4 | 0 / 0 | 0 / 0 | 0 / 0 | -2.5@1 r1 / -2.9@1 r1 |
| label.cjk | light | left | 32 / 4 | -84 / -33 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| label.cjk | light | right | 1.5 / -3 | -78 / -69 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.off | dark | top | -65 / -63.8 | 9.5 / 8.6 | 0 / 0 | 0 / 0 | – / – | -2.4@1 r5 / -2.6@1 r7 |
| toggle.switch.off | dark | bottom | -67.5 / -18.3 | 6.1 / 49.2 | 0 / 0 | 0 / 0 | – / – | -4.7@1 r11 / -4.2@3 r12 |
| toggle.switch.off | dark | left | -104 / -104 | 7 / 7 | 0 / 0 | 0 / 0 | – / – | -4@1 r8 / -3@2 r6 |
| toggle.switch.off | dark | right | 0 / 0 | 12 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | dark | top | -86.1 / -86.7 | -18.3 / -24.9 | 137.6 / 139.6 | 139.2 / 141.4 | – / – | -2.4@1 r5 / -2.8@1 r7 |
| toggle.switch.on | dark | bottom | -88.2 / -88.6 | -21.1 / -27.4 | 133.6 / 133.8 | 134.9 / 137.1 | – / – | -4.8@1 r11 / -4.4@1 r11 |
| toggle.switch.on | dark | left | 1.2 / 0.6 | -14.4 / -21.7 | -1 / -3.5 | 3.5 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | dark | right | -127.6 / -130.4 | -19.6 / -24.6 | 194 / 198.5 | 195 / 202 | – / – | -4@1 r8 / -3@2 r6 |
| toggle.switch.disabled | dark | top | -79.5 / -83.1 | -7.9 / -18.2 | 86.7 / 97.3 | 87.2 / 98.6 | – / – | -2.4@1 r5 / -2.8@1 r7 |
| toggle.switch.disabled | dark | bottom | -82 / -85.1 | -11.1 / -20.9 | 84.1 / 93.5 | 84.7 / 96 | – / – | -4.8@1 r11 / -4.4@1 r11 |
| toggle.switch.disabled | dark | left | 0.6 / 0.5 | -5 / -15.1 | -1 / -2.5 | 1.5 / 5 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | dark | right | -119.9 / -125.6 | -10.8 / -18.4 | 123 / 139.5 | 125 / 142 | – / – | -4@1 r8 / -3@2 r6 |
| toggle.checkbox.off | dark | top | -8.6 / -5.3 | 21.2 / 20.1 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.off | dark | bottom | 16.9 / 16.9 | 47.8 / 57.2 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.off | dark | left | 0 / 38.1 | 13 / -49.9 | 0 / -1 | 0 / 2 | – / 0 | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.off | dark | right | 0 / 66 | 12 / 98 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.on | dark | top | -8.6 / -5.3 | 21.2 / 20.1 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.on | dark | bottom | 16.9 / 16.9 | 47.8 / 57.2 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.on | dark | left | -132.3 / -113.5 | -15.4 / -22.3 | 220.5 / 194 | 220.5 / 194 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.on | dark | right | 0 / 66 | 12 / 98 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.disabled | dark | bottom | 5.4 / 6.8 | 13.5 / 22.9 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.disabled | dark | left | -28 / -45.7 | 10 / -9.5 | 0 / 78.5 | 0 / 78.5 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.checkbox.disabled | dark | right | 17.5 / 27 | 29 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| stepper | dark | top | -64 / -50 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| stepper | dark | bottom | -94.5 / -89.5 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| stepper | dark | left | 0 / -10.3 | 21.3 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| stepper | dark | right | 0 / -10.3 | 21.3 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| slider | dark | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -5@1 r6 / -6@1 r7 |
| slider | dark | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -10@1 r12 / -11@1 r12 |
| slider | dark | left | 0 / 0 | 65 / 44.8 | 0 / 9.5 | 0 / 19 | – / – | -8@1 r10 / -7@1 r9 |
| slider | dark | right | 0 / 0 | 65 / 43 | 0 / 0 | 0 / 0 | – / – | -8@1 r10 / -7@1 r9 |
| slider.disabled | dark | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -5@1 r6 / -6@1 r7 |
| slider.disabled | dark | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -10@1 r12 / -11@1 r12 |
| slider.disabled | dark | left | 0 / 0 | 65 / 48 | 0 / 0 | 0 / 0 | – / – | -8@1 r10 / -7@1 r9 |
| slider.disabled | dark | right | 0 / 0 | 65 / 43 | 0 / 0 | 0 / 0 | – / – | -8@1 r10 / -7@1 r9 |
| picker.segmented | dark | top | 3.1 / 3.7 | -11.5 / -17.7 | -18.6 / -22.2 | 25.6 / 30.2 | – / – | 0@12 r0 / 0@12 r0 |
| picker.segmented | dark | bottom | 3.1 / 3.6 | -11.5 / -17.7 | -18.6 / -20.9 | 25.6 / 29.9 | – / – | 0@12 r0 / 0@12 r0 |
| picker.segmented | dark | left | 0 / 105 | 11 / 114 | 0 / 3.5 | 0 / 4 | – / -0 | 0@12 r0 / 9@12 r0 |
| picker.segmented | dark | right | 0 / 85.1 | 11 / 81.9 | 0 / 2.5 | 0 / 3 | – / 0 | 0@12 r0 / 9@12 r0 |
| picker.segmented.disabled | dark | top | 1.6 / 1.5 | -0 / -1.7 | -12.4 / -8.9 | 17 / 12.1 | – / – | 0@12 r0 / 0@12 r0 |
| picker.segmented.disabled | dark | bottom | 1.6 / 1.5 | -0 / -1.7 | -12.4 / -8.4 | 17 / 12 | – / – | 0@12 r0 / 0@12 r0 |
| picker.segmented.disabled | dark | left | 0 / 41.9 | 11 / 50.9 | 0 / 1.5 | 0 / 2 | – / 0 | 0@12 r0 / 9@12 r0 |
| picker.segmented.disabled | dark | right | 0 / 33.3 | 11 / 38.8 | 0 / 1 | 0 / 1.5 | – / -0 | 0@12 r0 / 9@12 r0 |
| picker.menu | dark | top | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu | dark | bottom | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu | dark | left | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu | dark | right | 0 / 0 | 11 / 11 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu.disabled | dark | bottom | -0.7 / -1.6 | 17.2 / 16.7 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu.disabled | dark | left | 32 / 29 | 37 / 29 | 0 / 0 | 0 / 0 | 0 / 0 | 5@12 r0 / 5@12 r0 |
| picker.menu.disabled | dark | right | 4.5 / 2 | 18 / 36 | 0 / 0 | 0 / 0 | 0 / – | 5@12 r0 / 5@12 r0 |
| textfield.roundedBorder | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | dark | left | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | dark | right | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | dark | left | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | dark | right | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.automatic | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.automatic | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.automatic | dark | left | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.automatic | dark | right | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| searchfield | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| searchfield | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| searchfield | dark | left | 2 / 2 | -86 / -86 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| searchfield | dark | right | 2 / 5 | -86 / -83 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 |
| disclosure.closed | dark | bottom | 0.7 / 3.4 | 51.2 / 54.1 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 |
| disclosure.closed | dark | left | 119 / 107 | 119 / 54 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| disclosure.closed | dark | right | 68 / 55 | 54 / 13 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| disclosure.open | dark | top | 2.2 / 2.5 | 16.7 / 14.1 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 |
| disclosure.open | dark | bottom | 9.2 / 13.7 | 54.8 / 67.3 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.cjk | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.cjk | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| button.glass.cjk | dark | left | 0 / -2 | -63 / -62 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.cjk | dark | right | 0 / -5 | -63 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.cjk | dark | top | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.cjk | dark | bottom | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.cjk | dark | left | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.cjk | dark | right | 0 / 0 | -88 / -88 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| label.cjk | dark | bottom | -36.1 / -37.4 | 14.9 / 17.6 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| label.cjk | dark | left | 27 / 67.5 | 101 / 56 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| label.cjk | dark | right | 39.5 / 26.5 | 10 / 100 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.rect | light | top | 19.8 / 59 | -20 / 68 | 0 / 0 | 0 / 0 | 0 / 0 | -1@2 r0 / 0@12 r0 |
| glass.regular.rect | light | bottom | 17.9 / 59 | -23.6 / 68 | 0 / 0 | 0 / 0 | 0 / 0 | -5@2 r12 / 0@12 r0 |
| glass.regular.rect | light | left | 0 / 0 | -66 / -40 | 0 / 0 | 0 / 0 | – / – | -3@1 r5 / 0@12 r0 |
| glass.regular.rect | light | right | 0 / 0 | -66 / -40 | 0 / 0 | 0 / 0 | – / – | -3@1 r5 / 0@12 r0 |
| glass.clear.rect | light | top | 89 / 59 | 122 / 68 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | light | bottom | 89 / 59 | 122 / 68 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | light | left | 0 / 0 | -64 / -40 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | light | right | 0 / 0 | -64 / -40 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| glass.regular.capsule | light | left | -2.1 / -11 | -60 / -60 | -0.5 / 0 | 1 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| glass.regular.capsule | light | right | -2.1 / -11 | -60 / -60 | -0.5 / 0 | 1 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| glass.clear.capsule | light | top | 89 / 21 | 122 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | light | bottom | 89 / 21 | 122 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -2@2 r2 |
| glass.clear.capsule | light | left | -2 / -11 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | light | right | -2 / -11 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.container.fusion | light | left | -2 / 0 | -61 / 67 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| glass.container.fusion | light | right | -2 / 0 | -61 / 67 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| glass.regular.circle | light | top | 18 / 11 | -18 / -18 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.circle | light | bottom | 16.5 / 5 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | -2@1 r1 / -2@2 r2 |
| glass.regular.circle | light | left | -2 / -11 | -61 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| glass.regular.circle | light | right | -2 / -11 | -61 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| glass.regular.rect | dark | top | 29.7 / 39 | 28 / 23 | 0 / 0 | 0 / 0 | -0 / 0 | -1@5 r0 / 0@12 r0 |
| glass.regular.rect | dark | bottom | 27.8 / 39 | 27 / 23 | -0 / 0 | 0.1 / 0 | -0 / 0 | -7@3 r12 / 0@12 r0 |
| glass.regular.rect | dark | left | 0 / -2 | -69 / -59 | 0 / 0 | 0 / 0 | – / – | -4@1 r7 / 0@12 r0 |
| glass.regular.rect | dark | right | 0 / -2 | -69 / -59 | 0 / 0 | 0 / 0 | – / – | -4@1 r7 / 0@12 r0 |
| glass.clear.rect | dark | top | 89 / 39 | 122 / 23 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | dark | bottom | 89 / 39 | 122 / 23 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | dark | left | 0 / -2 | -64 / -59 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | dark | right | 0 / -2 | -64 / -59 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| glass.regular.capsule | dark | left | -1 / -5 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| glass.regular.capsule | dark | right | -1 / -5 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| glass.clear.capsule | dark | top | 89 / 28.5 | 122 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | dark | bottom | 89 / 28.5 | 122 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -2@3 r3 |
| glass.clear.capsule | dark | left | -2 / -5 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | dark | right | -2 / -5 | -60 / -60 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.regular.circle | dark | top | 27 / 23 | 38 / 33 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.circle | dark | bottom | 25.5 / 19 | 37 / 29 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| glass.regular.circle | dark | left | -1 / -5 | -62 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| glass.regular.circle | dark | right | -1 / -5 | -62 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| sidebar | light | top | 0 / 0 | -29.5 / -22.3 | 0 / 0 | 0 / 0 | – / – | 70@12 r0 / 69@12 r0 |
| toolbar.group | light | top | 10.5 / 13 | 88 / 89 | 0 / 0 | 0 / 0 | 0 / 0 | 107@7 r0 / 107@7 r0 |
| toolbar.group | light | bottom | 5 / 13 | 86 / 87 | 0 / 0 | 0 / 0 | 0 / 0 | 104@4 r0 / 104@2 r0 |
| toolbar.group | light | left | -0.2 / -3 | 49 / 50 | 1 / 0 | 1 / 0 | – / – | 106@1 r0 / 107@4 r0 |
| toolbar.group | light | right | -0.2 / -5 | 49 / 52 | 1 / 0 | 1 / 0 | – / – | 106@1 r0 / 107@6 r0 |
| sheet (sheet) | light | top | 0 / 0 | 73 / 73 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| sheet (sheet) | light | bottom | 0 / 0 | 96 / 96 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| sheet (sheet) | light | left | 0 / 0 | 96 / 96 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| sheet (sheet) | light | right | 0 / 0 | 96 / 96 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| alert (alert) | light | top | 18 / 19 | 74.5 / 75 | 0.5 / 0 | 0.5 / 0 | -0.02 / 0 | 0@12 r0 / 0@12 r0 |
| alert (alert) | light | bottom | 16.8 / 19 | 73.8 / 75 | 0.2 / 0 | 0.3 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 |
| alert (alert) | light | left | 0 / 0 | 53 / 56 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| alert (alert) | light | right | 0 / 0 | 53 / 56 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| menu (menu) | light | top | 21.2 / 19.5 | 95.7 / 96 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -5@1 r3 |
| menu (menu) | light | bottom | 19.2 / 19.5 | 94.7 / 96 | 0 / 0 | 0.1 / 0 | 0 / 0 | 0@12 r0 / -16@1 r7 |
| menu (menu) | light | left | -0.5 / 0 | 71 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / -10@1 r5 |
| menu (menu) | light | right | -0.5 / 0 | 71 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / -10@1 r5 |
| sidebar | dark | top | 0 / 0 | -22.3 / -22.3 | 0 / 0 | 0 / 0 | – / – | -46.9@12 r12 / -47@12 r12 |
| toolbar.group | dark | top | 35.4 / 35 | -1.9 / -2 | -1 / 0 | 1 / 0 | 0.02 / 0 | -69.9@8 r8 / -70@8 r8 |
| toolbar.group | dark | bottom | 42.5 / 35 | 11.1 / -2 | 0 / 0 | 0 / 0 | 0 / 0 | -70.9@5 r8 / -71@3 r8 |
| toolbar.group | dark | left | -2 / -3 | -107 / -106 | -0.5 / 0 | 1 / 0 | – / – | -69.9@4 r4 / -70@4 r4 |
| toolbar.group | dark | right | -2 / -6 | -107 / -105 | -0.5 / 0 | 1 / 0 | – / – | -70.8@1 r7 / -70@6 r6 |
| sheet (sheet) | dark | top | 19.8 / 19 | -15.8 / -16.6 | 0.5 / 0 | 1 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| sheet (sheet) | dark | bottom | 0 / 0 | -35.6 / -35.6 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| sheet (sheet) | dark | left | 0 / 0 | -35.6 / -35.6 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| sheet (sheet) | dark | right | 0 / 0 | -35.6 / -35.6 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| alert (alert) | dark | top | 33.9 / 32 | 58.4 / 55 | -0.1 / 0 | 0.1 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 |
| alert (alert) | dark | bottom | 32.5 / 32 | 57.8 / 55 | 0.5 / 0 | 0.5 / 0 | -0.01 / 0 | 0@12 r0 / 0@12 r0 |
| alert (alert) | dark | left | 0 / 0 | 21 / 23 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| alert (alert) | dark | right | 0 / 0 | 21 / 23 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| menu (menu) | dark | top | 29.7 / 28.5 | 26.2 / 24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -6@1 r3 |
| menu (menu) | dark | bottom | 29.2 / 28.5 | 26.2 / 24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -17@1 r7 |
| press.button.glass | light | top | 20.7 / 21 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.button.glass | light | bottom | 19.5 / 21 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| press.button.glass | light | left | -4 / -5 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glass | light | right | -4 / -11 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glassProminent | light | top | 24.5 / 23.2 | -44.5 / -44.5 | -12 / -19 | 36.5 / 43 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent | light | bottom | 24.5 / 23.2 | -44.5 / -44.5 | -12.5 / -19 | 37.5 / 43 | – / – | -1@8 r0 / -2@2 r2 |
| press.button.glassProminent | light | left | -0.8 / -0.8 | -51.8 / -51.3 | -23 / -28.5 | 45 / 56 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glassProminent | light | right | -0.8 / -1.6 | -51.8 / -51.9 | -23 / -32 | 45 / 62 | – / – | -1@1 r0 / 0@12 r0 |
| press.toggle.switch | light | top | -108.1 / -103.6 | -26.7 / -24.9 | 170.6 / 168.8 | 171.8 / 170.6 | – / – | -2.4@1 r7 / -2.8@1 r7 |
| press.toggle.switch | light | bottom | -110.1 / -105.3 | -29.3 / -27.5 | 166.9 / 163 | 168.3 / 166.4 | – / – | -4.8@1 r12 / -4.5@1 r11 |
| press.toggle.switch | light | left | 16.7 / 18.8 | -7.7 / -3.5 | -91.5 / -111 | 160 / 215 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | light | right | -106.7 / -87.6 | -11.6 / -5.7 | 104 / 68.5 | 167.5 / 173 | – / – | -4@1 r8 / -3@2 r6 |
| press.slider | light | top | 0 / 0 | 124 / 127 | 0 / 0 | 0 / 0 | – / – | -4@1 r5 / -5@1 r5 |
| press.slider | light | bottom | 0 / 0 | 123 / 127 | 0 / 0 | 0 / 0 | – / – | -9@1 r10 / -10@1 r11 |
| press.slider | light | left | 0 / 0 | 70 / 52.9 | 0 / 10 | 0 / 20 | – / – | -6@1 r7 / -7@1 r8 |
| press.slider | light | right | 0 / 0 | 70 / 50 | 0 / 0 | 0 / 0 | – / – | -8@1 r8 / -7@1 r8 |
| press.segmented | light | top | 0 / 0 | -24.4 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.segmented | light | bottom | 0 / 0 | -24.4 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.segmented | light | left | 3 / 1.5 | -21.5 / -20.9 | -13 / -11.5 | 26 / 23 | – / – | -8@12 r12 / -5.1@12 r12 |
| press.segmented | light | right | 3 / 1.5 | -21.5 / -20.9 | -13 / -11.5 | 26 / 23 | – / – | -8@12 r12 / -5.1@12 r12 |
| press.button.glass (press.button.glass) | light | top | 23.2 / 21.9 | -19 / -19 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.button.glass (press.button.glass) | light | bottom | 21.5 / 22 | -20 / -20 | 0 / 0 | 0 / 0 | 0 / 0 | -1@8 r0 / -2@2 r2 |
| press.button.glass (press.button.glass) | light | left | -3 / -1 | -56 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glass (press.button.glass) | light | right | -3 / -5 | -56 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | light | top | 27.4 / 26.2 | -44.5 / -44.5 | 4 / -3.5 | 28.5 / 28 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | light | bottom | 27.4 / 26.2 | -44.5 / -44.5 | 3 / -3.5 | 28 / 28 | – / – | -1@8 r0 / -2@2 r2 |
| press.button.glassProminent (press.button.glassProminent) | light | left | -0.8 / -0.1 | -51.8 / -51.3 | -14 / -20 | 27 / 39 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | light | right | -0.8 / -0.1 | -51.8 / -51.9 | -14 / -23 | 27 / 45 | – / – | -1@1 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | light | top | -108.1 / -103.6 | -26.7 / -24.9 | 170.6 / 168.8 | 171.8 / 170.6 | – / – | -2.4@1 r7 / -2.8@1 r7 |
| press.toggle.switch (press.toggle.switch) | light | bottom | -110.1 / -105.3 | -29.3 / -27.5 | 166.9 / 163 | 168.3 / 166.4 | – / – | -4.8@1 r12 / -4.5@1 r11 |
| press.toggle.switch (press.toggle.switch) | light | left | 16.7 / 18.8 | -7.7 / -3.5 | -91.5 / -111 | 160 / 215 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | light | right | -106.7 / -87.6 | -11.6 / -5.7 | 104 / 68.5 | 167.5 / 173 | – / – | -4@1 r8 / -3@2 r6 |
| press.slider (drag.slider) | light | top | -18.5 / -18.5 | -30 / -31 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.slider (drag.slider) | light | bottom | -20.5 / -19.5 | -33 / -33 | 0 / 0 | 0 / 0 | – / – | -9@5 r10 / -9@5 r9 |
| press.slider (drag.slider) | light | left | -29.4 / -33.5 | -22 / -26 | -7 / 0 | 7 / 0 | – / – | -5@1 r3 / -5@1 r2 |
| press.slider (drag.slider) | light | right | -30 / -32.5 | -22 / -25 | 0 / 0 | 0 / 0 | – / – | -5@1 r3 / -5@1 r2 |
| press.segmented (press.segmented) | light | top | 3.1 / 3.1 | -21.8 / -19.7 | -14.8 / -16.3 | 20.5 / 22.2 | – / – | 0@12 r0 / 0@12 r0 |
| press.segmented (press.segmented) | light | bottom | 3.1 / 3.1 | -21.8 / -19.7 | -14.8 / -15.5 | 20.4 / 22 | – / – | 0@12 r0 / 0@12 r0 |
| press.segmented (press.segmented) | light | left | 3 / 1.5 | -21.5 / -20.9 | -13 / -11.5 | 26 / 23 | – / – | -8@12 r12 / -5.1@12 r12 |
| press.segmented (press.segmented) | light | right | 3 / 2 | -23 / -22.1 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glass | dark | top | 29 / 28.5 | 40 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.button.glass | dark | bottom | 27.5 / 28.5 | 39 / 39 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| press.button.glass | dark | left | -2 / -2 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glass | dark | right | -2 / -5 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glassProminent | dark | top | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent | dark | bottom | 23.2 / 21.5 | 16.3 / 16.3 | 0 / 0 | 0 / 0 | – / – | -1@9 r0 / -2@3 r3 |
| press.button.glassProminent | dark | left | -0.7 / -1.4 | -57 / -62 | -127.5 / -131 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent | dark | right | -0.7 / -3.5 | -57 / -60 | -127.5 / -135 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | dark | top | -88.7 / -89.2 | -18.3 / -24.9 | 142 / 143.8 | 143.6 / 145.6 | – / – | -2.4@1 r5 / -2.8@1 r7 |
| press.toggle.switch | dark | bottom | -91 / -91 | -21.2 / -27.5 | 138.1 / 138 | 139.6 / 141.3 | – / – | -4.9@1 r11 / -4.5@1 r11 |
| press.toggle.switch | dark | left | 14.1 / 18.8 | -1.8 / -3.5 | -84 / -111 | 148 / 215 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | dark | right | -90.5 / -73.8 | -7.1 / -5.7 | 79.5 / 39 | 141 / 143.5 | – / – | -4@2 r9 / -3@2 r6 |
| press.slider | dark | top | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -5@1 r6 / -6@1 r7 |
| press.slider | dark | bottom | 0 / 0 | 109 / 109 | 0 / 0 | 0 / 0 | – / – | -10@1 r12 / -11@1 r12 |
| press.slider | dark | left | 0 / 0 | 65 / 44.8 | 0 / 9.5 | 0 / 19 | – / – | -8@1 r10 / -7@1 r9 |
| press.slider | dark | right | 0 / 0 | 65 / 43 | 0 / 0 | 0 / 0 | – / – | -8@1 r10 / -7@1 r9 |
| press.segmented | dark | top | 0 / 0 | -15.4 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.segmented | dark | bottom | 0 / 0 | -15.4 / -22.3 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.segmented | dark | left | 4.5 / 2.5 | -10.9 / -19.9 | -13 / -11.5 | 26 / 23 | – / – | 11@12 r0 / 9@12 r0 |
| press.segmented | dark | right | 4.5 / 2.5 | -10.9 / -19.9 | -13 / -11.5 | 26 / 23 | – / – | 11@12 r0 / 9@12 r0 |
| press.button.glass (press.button.glass) | dark | top | 27 / 29.9 | 57 / 59.9 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.button.glass (press.button.glass) | dark | bottom | 25.5 / 30 | 56 / 60 | 0 / 0 | 0 / 0 | 0 / 0 | -1@9 r0 / -2@3 r3 |
| press.button.glass (press.button.glass) | dark | left | -3 / 3 | -57 / -62 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glass (press.button.glass) | dark | right | -2 / 0 | -57 / -60 | 0 / 0 | 0 / 0 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | dark | top | 21.8 / 22 | 29.2 / 30.8 | 0 / -0.5 | 0 / 1 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | dark | bottom | 21.8 / 22 | 29.2 / 30.8 | 0 / -0.5 | 0 / 1 | – / – | -1@9 r0 / -2@3 r3 |
| press.button.glassProminent (press.button.glassProminent) | dark | left | -0.7 / -2.3 | -57 / -62 | -127.5 / -130 | 255 / 254 | – / – | -1@1 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | dark | right | -0.7 / -4.4 | -57 / -60 | -127.5 / -134 | 255 / 254 | – / – | -1@1 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | dark | top | -88.7 / -89.2 | -18.3 / -24.9 | 142 / 143.8 | 143.6 / 145.6 | – / – | -2.4@1 r5 / -2.8@1 r7 |
| press.toggle.switch (press.toggle.switch) | dark | bottom | -91 / -91 | -21.2 / -27.5 | 138.1 / 138 | 139.6 / 141.3 | – / – | -4.9@1 r11 / -4.5@1 r11 |
| press.toggle.switch (press.toggle.switch) | dark | left | 14.1 / 18.8 | -1.8 / -3.5 | -84 / -111 | 148 / 215 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | dark | right | -90.5 / -73.8 | -7.1 / -5.7 | 79.5 / 39 | 141 / 143.5 | – / – | -4@2 r9 / -3@2 r6 |
| press.slider (drag.slider) | dark | top | -18 / -18.5 | -30 / -31 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.slider (drag.slider) | dark | bottom | -23.5 / -21.5 | -39 / -36 | 0 / 0 | 0 / 0 | – / – | -23@5 r12 / -24@5 r10 |
| press.slider (drag.slider) | dark | left | -25.8 / -32 | -32 / -35 | -5.5 / 0 | 5.5 / 0 | – / – | -13@1 r4 / -14@1 r3 |
| press.slider (drag.slider) | dark | right | -26 / -32 | -32 / -35 | 0 / 0 | 0 / 0 | – / – | -13@1 r4 / -14@1 r3 |
| press.segmented (press.segmented) | dark | top | 0.6 / 1 | 9.1 / 4.6 | -14 / -16.5 | 19.3 / 22.5 | – / – | 0@12 r0 / 0@12 r0 |
| press.segmented (press.segmented) | dark | bottom | 0.6 / 1 | 9.1 / 4.6 | -14 / -15.7 | 19.3 / 22.2 | – / – | 0@12 r0 / 0@12 r0 |
| press.segmented (press.segmented) | dark | left | 4.5 / 2.5 | -10.9 / -19.9 | -13 / -11.5 | 26 / 23 | – / – | 11@12 r0 / 9@12 r0 |
| press.segmented (press.segmented) | dark | right | 0 / 0 | 26 / 26 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
