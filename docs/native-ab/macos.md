# macOS native A/B

Version 27.0 (Build 26A425), scale 1 (lengths in pixels, tolerances a point's worth); system accent sRGB dark/light (0, 122, 255). Native − web; severity is |delta| over the tolerance below. Colour (body ΔE2000) is read over the flat backdrop only.

Noise floor: native capture vs backdrop where no control lies, after converting from the display profile to sRGB: max 0, p99 0 levels; web max 0.

Tolerances: width 1, height 1, radius 1, ink.height 0.5, ink.width 2, ink.left 1, ink.baseline 0.5, ink.stroke 0.15, ink.colour 3, body.deltaE 2, edge.top.outline 6, edge.top.rim 4, edge.bottom.outline 6, edge.bottom.rim 4, shadow.depth 2, shadow.reach 2, opacity 0.05, scrim 3.

## Ranked (worst theme and backdrop per slot and metric)

| # | slot | metric | native | web | native − web | severity | where |
|---|---|---|---|---|---|---|---|
| 1 | press.slider | width | 219 | 84 | 135 | 135 | dark/picture |
| 2 | press.slider [drag.slider] | width | 219 | 144 | 75 | 75 | dark/picture/drag.slider |
| 3 | glass.clear.capsule | edge.bottom.outline | 94.9 | -85.9 | 180.8 | 30.13 | light/flat |
| 4 | glass.clear.capsule | edge.top.outline | 94.9 | -85.9 | 180.8 | 30.13 | light/flat |
| 5 | disclosure.open | ink.left | 39 | 13 | 26 | 26 | dark/picture |
| 6 | glass.regular.rect | edge.bottom.outline | -95.5 | 59 | -154.5 | 25.75 | light/flat |
| 7 | glass.regular.rect | edge.top.outline | -92 | 59 | -151 | 25.17 | light/flat |
| 8 | slider.disabled | width | 187 | 208 | -21 | 21 | dark/picture |
| 9 | glass.regular.rect | edge.bottom.rim | 81.2 | 2.1 | 79.1 | 19.77 | dark/picture |
| 10 | button.glass.destructive.large | ink.colour | (1, 0, 0) | (255, 57, 61) | 51.92 | 17.31 | light/picture |
| 11 | button.glass.destructive.extraLarge | ink.colour | (1, 1, 1) | (255, 58, 61) | 51.92 | 17.31 | light/picture |
| 12 | button.glass.destructive.regular | ink.colour | (0, 0, 0) | (254, 57, 61) | 51.89 | 17.3 | light/flat |
| 13 | glass.container.fusion | edge.bottom.outline | -82.9 | 20.6 | -103.5 | 17.25 | light/flat |
| 14 | glass.container.fusion | edge.top.outline | -81.9 | 20.6 | -102.5 | 17.08 | light/flat |
| 15 | press.button.glassProminent | edge.top.outline | -4.2 | 94.6 | -98.8 | 16.47 | light/picture |
| 16 | press.button.glassProminent | edge.bottom.outline | -5.2 | 93.1 | -98.3 | 16.38 | light/picture |
| 17 | button.glassProminent.regular | edge.top.outline | -5.7 | 91.7 | -97.4 | 16.23 | light/picture |
| 18 | button.glassProminent.regular | edge.bottom.outline | -6.6 | 90.1 | -96.7 | 16.12 | light/picture |
| 19 | press.slider [drag.slider] | height | 34 | 50 | -16 | 16 | dark/picture/drag.slider |
| 20 | button.glassProminent.large | edge.top.outline | -5.6 | 86.8 | -92.4 | 15.4 | light/picture |
| 21 | button.glassProminent.extraLarge | edge.top.outline | -3 | 88.3 | -91.3 | 15.22 | light/picture |
| 22 | button.glassProminent.large | edge.bottom.outline | -6.5 | 84.5 | -91 | 15.17 | light/picture |
| 23 | picker.menu.disabled | width | 91 | 77 | 14 | 14 | dark/picture |
| 24 | button.borderedProminent.regular | edge.top.outline | -0 | 80.7 | -80.7 | 13.45 | light/picture |
| 25 | button.borderedProminent.large | edge.bottom.outline | 0.7 | 80.8 | -80.1 | 13.35 | light/picture |
| 26 | button.borderedProminent.extraLarge | edge.top.outline | 2.5 | 82.2 | -79.7 | 13.28 | light/picture |
| 27 | button.borderedProminent.large | edge.top.outline | 0.6 | 79.6 | -79 | 13.17 | light/picture |
| 28 | button.borderedProminent.regular | edge.bottom.outline | -0 | 78.6 | -78.6 | 13.1 | light/picture |
| 29 | disclosure.open | ink.width | 87 | 113 | -26 | 13 | dark/picture |
| 30 | glass.regular.rect | height | 113 | 100 | 13 | 13 | dark/picture |
| 31 | glass.container.fusion | edge.bottom.rim | -35.5 | 15.2 | -50.7 | 12.68 | light/flat |
| 32 | picker.menu.disabled | edge.top.outline | -74.6 | 0.6 | -75.2 | 12.53 | dark/picture |
| 33 | glass.container.fusion | edge.top.rim | -34.4 | 15.2 | -49.6 | 12.4 | light/flat |
| 34 | glass.regular.rect | ink.baseline | 2.5 | 8 | -5.5 | 11 | dark/picture |
| 35 | glass.regular.rect | radius | 25.16 | 15.03 | 10.13 | 10.13 | dark/picture |
| 36 | glass.regular.circle | edge.top.rim | -26.8 | -66.4 | 39.6 | 9.9 | light/picture |
| 37 | glass.regular.circle | edge.bottom.outline | 21.8 | -34.5 | 56.3 | 9.38 | dark/picture |
| 38 | glass.clear.rect | edge.bottom.outline | 95 | 39 | 56 | 9.33 | dark/flat |
| 39 | glass.clear.rect | edge.top.outline | 95 | 39 | 56 | 9.33 | dark/flat |
| 40 | glass.regular.circle | edge.top.outline | 11.3 | -44.5 | 55.8 | 9.3 | dark/picture |
| 41 | glass.regular.rect | body.deltaE | (200, 200, 199) | (137, 137, 137) | 18.39 | 9.2 | light/flat |
| 42 | glass.regular.circle | edge.bottom.rim | -17.5 | -53.6 | 36.1 | 9.03 | light/picture |
| 43 | toggle.switch.disabled | height | 33 | 24 | 9 | 9 | light/picture |
| 44 | picker.menu.disabled | ink.left | 4 | 13 | -9 | 9 | light/picture |
| 45 | glass.container.fusion | body.deltaE | (197, 197, 196) | (137, 137, 137) | 17.59 | 8.79 | light/flat |
| 46 | toggle.switch.disabled | opacity | 0.832 | 0.4 | 0.432 | 8.64 | dark/flat |
| 47 | button.glassProminent.extraLarge | edge.bottom.outline | -16.1 | 35 | -51.1 | 8.52 | light/picture |
| 48 | toggle.switch.disabled | radius | 18.73 | 10.35 | 8.38 | 8.38 | dark/picture |
| 49 | toggle.switch.off | height | 33 | 25 | 8 | 8 | light/picture |
| 50 | toggle.checkbox.disabled | height | 6 | 14 | -8 | 8 | dark/picture |
| 51 | glass.regular.rect | width | 248 | 240 | 8 | 8 | dark/picture |
| 52 | press.toggle.switch | height | 33 | 25 | 8 | 8 | light/picture |
| 53 | glass.clear.rect | body.deltaE | (155, 155, 155) | (112, 112, 112) | 15.71 | 7.86 | dark/flat |
| 54 | picker.menu.disabled | ink.width | 92 | 77 | 15 | 7.5 | light/picture |
| 55 | toggle.switch.on | radius | 19.01 | 11.52 | 7.49 | 7.49 | light/picture |
| 56 | press.toggle.switch | radius | 18.97 | 11.52 | 7.45 | 7.45 | dark/picture |
| 57 | toggle.switch.on | height | 32 | 25 | 7 | 7 | light/picture |
| 58 | button.glass.regular | edge.bottom.rim | 23.7 | -4.2 | 27.9 | 6.97 | dark/picture |
| 59 | button.glass.disabled.regular | edge.bottom.rim | 23.4 | -4.4 | 27.8 | 6.95 | dark/picture |
| 60 | picker.menu.disabled | edge.top.rim | -24.3 | 3.3 | -27.6 | 6.9 | dark/picture |
| 61 | button.glassProminent.regular | edge.bottom.rim | 27 | -0 | 27 | 6.75 | light/flat |
| 62 | button.glassProminent.regular | edge.top.rim | 27 | -0 | 27 | 6.75 | light/flat |
| 63 | button.glassProminent.large | edge.bottom.rim | 26.4 | -0 | 26.4 | 6.6 | light/flat |
| 64 | button.glassProminent.large | edge.top.rim | 26.4 | -0 | 26.4 | 6.6 | light/flat |
| 65 | press.button.glassProminent | edge.bottom.rim | 26.4 | -0 | 26.4 | 6.6 | light/flat |
| 66 | press.button.glassProminent | edge.top.rim | 26.4 | -0 | 26.4 | 6.6 | light/flat |
| 67 | button.bordered.extraLarge | ink.width | 39 | 26 | 13 | 6.5 | dark/picture |
| 68 | button.glassProminent.disabled.regular | edge.bottom.rim | 22.4 | -3.4 | 25.8 | 6.45 | dark/picture |
| 69 | toggle.checkbox.disabled | opacity | 0.074 | 0.391 | -0.317 | 6.34 | dark/picture |
| 70 | disclosure.closed | ink.stroke | 1.295 | 2.243 | -0.948 | 6.32 | dark/picture |
| 71 | picker.menu.disabled | radius | 6.73 | 12.99 | -6.26 | 6.26 | light/picture |
| 72 | button.glassProminent.extraLarge | edge.top.rim | 25 | 0 | 25 | 6.25 | light/flat |
| 73 | button.glassProminent.extraLarge | edge.bottom.rim | 24.9 | 0 | 24.9 | 6.22 | light/flat |
| 74 | button.glass.regular | edge.top.rim | 30.3 | 5.9 | 24.4 | 6.1 | dark/flat |
| 75 | button.glass.destructive.regular | edge.top.rim | 30.3 | 5.9 | 24.4 | 6.1 | dark/flat |
| 76 | toggle.checkbox.disabled | width | 52 | 58 | -6 | 6 | dark/picture |
| 77 | glass.regular.rect | shadow.reach | 12 | 0 | 12 | 6 | light/flat |
| 78 | glass.regular.rect | edge.top.rim | 29.8 | 6 | 23.8 | 5.95 | dark/flat |
| 79 | button.bordered.large | edge.bottom.rim | -19.8 | 3.7 | -23.5 | 5.88 | dark/picture |
| 80 | button.plain.regular | ink.stroke | 1.599 | 2.476 | -0.877 | 5.85 | dark/picture |
| 81 | button.glass.disabled.regular | edge.top.rim | 29.2 | 5.8 | 23.4 | 5.85 | dark/flat |
| 82 | button.glassProminent.disabled.regular | edge.top.rim | 29.2 | 5.8 | 23.4 | 5.85 | dark/flat |
| 83 | button.bordered.large | edge.top.rim | -19.3 | 4 | -23.3 | 5.83 | dark/picture |
| 84 | button.glass.destructive.regular | edge.bottom.rim | 29.3 | 6.1 | 23.2 | 5.8 | dark/flat |
| 85 | glass.clear.capsule | body.deltaE | (155, 155, 155) | (195, 195, 195) | 11.23 | 5.62 | light/flat |
| 86 | button.glass.disabled.large | shadow.reach | 11 | 0 | 11 | 5.5 | dark/picture |
| 87 | button.glassProminent.disabled.large | shadow.reach | 11 | 0 | 11 | 5.5 | dark/picture |
| 88 | picker.menu.disabled | edge.bottom.rim | 13.2 | -8.6 | 21.8 | 5.45 | light/flat |
| 89 | button.plain.large | ink.stroke | 1.822 | 2.62 | -0.798 | 5.32 | dark/flat |
| 90 | button.plain.extraLarge | ink.stroke | 1.822 | 2.62 | -0.798 | 5.32 | dark/flat |
| 91 | button.glass.disabled.regular | opacity | 0.859 | 1.124 | -0.265 | 5.3 | dark/picture |
| 92 | textfield.roundedBorder.placeholder | radius | 3.74 | 9.03 | -5.29 | 5.29 | dark/picture |
| 93 | button.borderedProminent.extraLarge | edge.bottom.outline | 2.6 | 33.3 | -30.7 | 5.12 | light/picture |
| 94 | menu | radius | 15.99 | 10.92 | 5.07 | 5.07 | light/picture/menu |
| 95 | button.glass.regular | edge.bottom.outline | 0 | 30 | -30 | 5 | dark/flat |
| 96 | button.glass.regular | edge.top.outline | 0 | 30 | -30 | 5 | dark/flat |
| 97 | button.glass.regular | shadow.reach | 10 | 0 | 10 | 5 | light/picture |
| 98 | button.glassProminent.extraLarge | shadow.reach | 10 | 0 | 10 | 5 | dark/picture |
| 99 | button.glass.destructive.regular | edge.bottom.outline | 0 | 30 | -30 | 5 | dark/flat |
| 100 | button.glass.destructive.regular | edge.top.outline | 0 | 30 | -30 | 5 | dark/flat |
| 101 | toggle.switch.off | width | 58 | 53 | 5 | 5 | dark/picture |
| 102 | button.glass.disabled.regular | edge.bottom.outline | 0 | 29.9 | -29.9 | 4.98 | dark/flat |
| 103 | button.glass.disabled.regular | edge.top.outline | 0 | 29.9 | -29.9 | 4.98 | dark/flat |
| 104 | button.glassProminent.disabled.regular | edge.bottom.outline | 0 | 29.9 | -29.9 | 4.98 | dark/flat |
| 105 | button.glassProminent.disabled.regular | edge.top.outline | 0 | 29.9 | -29.9 | 4.98 | dark/flat |
| 106 | picker.segmented.disabled | opacity | 0.744 | 0.508 | 0.236 | 4.72 | dark/flat |
| 107 | glass.regular.capsule | shadow.reach | 9 | 0 | 9 | 4.5 | dark/picture |
| 108 | textfield.cjk | ink.colour | (58, 56, 53) | (13, 12, 12) | 13.27 | 4.42 | light/picture |
| 109 | button.plain.regular | ink.colour | (49, 41, 30) | (4, 3, 2) | 12.6 | 4.2 | light/picture |
| 110 | button.glassProminent.regular | radius | 7.93 | 3.74 | 4.19 | 4.19 | dark/flat |
| 111 | textfield.roundedBorder | ink.colour | (58, 58, 56) | (18, 17, 17) | 12.45 | 4.15 | light/picture |
| 112 | button.glass.regular | radius | 7.78 | 3.74 | 4.04 | 4.04 | dark/picture |
| 113 | button.glass.large | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 114 | button.glass.extraLarge | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 115 | button.glass.destructive.large | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 116 | button.glass.destructive.extraLarge | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 117 | button.glass.disabled.extraLarge | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 118 | button.glassProminent.disabled.extraLarge | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 119 | toggle.switch.on | width | 58 | 54 | 4 | 4 | dark/picture |
| 120 | toggle.switch.disabled | width | 58 | 54 | 4 | 4 | dark/picture |
| 121 | slider | height | 19 | 23 | -4 | 4 | dark/flat |
| 122 | slider.disabled | height | 19 | 23 | -4 | 4 | dark/flat |
| 123 | button.glass.cjk | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 124 | picker.menu.disabled | ink.height | 14 | 12 | 2 | 4 | light/picture |
| 125 | glass.regular.rect | ink.left | 102 | 98 | 4 | 4 | dark/picture |
| 126 | press.button.glass | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 127 | press.button.glassProminent | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 128 | press.toggle.switch | width | 58 | 54 | 4 | 4 | dark/picture |
| 129 | press.slider | height | 19 | 23 | -4 | 4 | dark/flat |
| 130 | button.glassProminent.disabled.extraLarge | edge.top.outline | -23.7 | -47.5 | 23.8 | 3.97 | light/picture |
| 131 | textfield.automatic | ink.colour | (56, 55, 54) | (17, 17, 17) | 11.86 | 3.95 | light/picture |
| 132 | button.glass.destructive.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 133 | button.glass.disabled.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 134 | button.glassProminent.disabled.regular | radius | 7.93 | 4.03 | 3.9 | 3.9 | dark/flat |
| 135 | button.bordered.large | edge.bottom.outline | -19.5 | 3.7 | -23.2 | 3.87 | dark/picture |
| 136 | button.bordered.large | edge.top.outline | -18.8 | 4.1 | -22.9 | 3.82 | dark/picture |
| 137 | button.plain.extraLarge | ink.colour | (45, 46, 49) | (3, 4, 4) | 11.38 | 3.79 | light/picture |
| 138 | disclosure.closed | ink.colour | (58, 52, 44) | (20, 18, 17) | 11.33 | 3.78 | light/picture |
| 139 | button.bordered.regular | edge.bottom.rim | -16.9 | -1.8 | -15.1 | 3.77 | dark/picture |
| 140 | button.bordered.regular | edge.top.rim | -15.2 | -0.1 | -15.1 | 3.77 | dark/picture |
| 141 | button.glass.disabled.extraLarge | edge.top.outline | -24.7 | -47.3 | 22.6 | 3.77 | light/picture |
| 142 | button.glassProminent.disabled.extraLarge | edge.bottom.outline | -75.5 | -98 | 22.5 | 3.75 | light/picture |
| 143 | glass.clear.rect | edge.bottom.rim | 21 | 6 | 15 | 3.75 | dark/flat |
| 144 | glass.clear.rect | edge.top.rim | 21 | 6 | 15 | 3.75 | dark/flat |
| 145 | glass.clear.capsule | edge.top.rim | 20.9 | 5.9 | 15 | 3.75 | dark/flat |
| 146 | button.glass.extraLarge | edge.top.outline | -26.8 | -49.2 | 22.4 | 3.73 | light/picture |
| 147 | press.button.glass | edge.top.outline | -25.2 | -47.5 | 22.3 | 3.72 | light/picture |
| 148 | glass.clear.capsule | edge.bottom.rim | 20.9 | 6.1 | 14.8 | 3.7 | dark/flat |
| 149 | button.plain.large | ink.colour | (45, 45, 47) | (3, 4, 4) | 11.08 | 3.69 | light/picture |
| 150 | button.glass.destructive.extraLarge | edge.top.outline | -26.8 | -48.9 | 22.1 | 3.68 | light/picture |
| 151 | button.bordered.extraLarge | ink.stroke | 0.945 | 1.495 | -0.55 | 3.67 | dark/picture |
| 152 | button.glass.disabled.extraLarge | edge.bottom.outline | -75.4 | -97.4 | 22 | 3.67 | light/picture |
| 153 | label.cjk | ink.colour | (50, 44, 36) | (13, 12, 10) | 10.88 | 3.63 | light/picture |
| 154 | press.button.glassProminent | ink.colour | (229, 255, 255) | (228, 229, 229) | 10.79 | 3.6 | light/flat/press.button.glassProminent |
| 155 | button.glassProminent.disabled.large | edge.top.outline | -25.1 | -46.5 | 21.4 | 3.57 | light/picture |
| 156 | button.glass.disabled.large | edge.top.outline | -26.2 | -47.5 | 21.3 | 3.55 | light/picture |
| 157 | button.glass.destructive.extraLarge | edge.bottom.outline | -76.2 | -97.3 | 21.1 | 3.52 | light/picture |
| 158 | button.glassProminent.regular | shadow.reach | 7 | 0 | 7 | 3.5 | light/picture |
| 159 | button.glassProminent.large | shadow.reach | 7 | 0 | 7 | 3.5 | dark/picture |
| 160 | button.glass.destructive.regular | shadow.reach | 7 | 0 | 7 | 3.5 | light/picture |
| 161 | button.glass.destructive.large | edge.top.outline | -28.4 | -49.4 | 21 | 3.5 | light/picture |
| 162 | button.glass.disabled.regular | shadow.reach | 7 | 0 | 7 | 3.5 | light/picture |
| 163 | button.glassProminent.disabled.regular | shadow.reach | 7 | 0 | 7 | 3.5 | light/picture |
| 164 | button.glass.extraLarge | edge.bottom.outline | -80.2 | -101 | 20.8 | 3.47 | light/picture |
| 165 | button.glass.large | edge.top.outline | -26.6 | -47.1 | 20.5 | 3.42 | light/picture |
| 166 | button.plain.large | edge.top.rim | -35.5 | -21.8 | -13.7 | 3.42 | dark/picture |
| 167 | button.bordered.extraLarge | ink.colour | (40, 43, 49) | (7, 8, 9) | 10.17 | 3.39 | light/picture |
| 168 | button.bordered.regular | ink.colour | (45, 43, 39) | (8, 8, 7) | 10.05 | 3.35 | light/picture |
| 169 | button.plain.extraLarge | edge.top.rim | -34.8 | -21.5 | -13.3 | 3.33 | dark/picture |
| 170 | glass.regular.capsule | edge.top.outline | -27.1 | -47.1 | 20 | 3.33 | light/picture |
| 171 | button.glassProminent.regular | ink.colour | (229, 255, 255) | (254, 255, 255) | 9.9 | 3.3 | light/flat |
| 172 | button.glassProminent.large | ink.colour | (229, 255, 255) | (254, 255, 255) | 9.9 | 3.3 | light/flat |
| 173 | button.glassProminent.extraLarge | ink.colour | (229, 255, 255) | (254, 255, 255) | 9.9 | 3.3 | light/flat |
| 174 | picker.menu | ink.colour | (51, 47, 41) | (18, 17, 15) | 9.87 | 3.29 | light/picture |
| 175 | button.bordered.large | ink.colour | (39, 42, 47) | (7, 7, 8) | 9.84 | 3.28 | light/picture |
| 176 | press.button.glass | edge.bottom.outline | -28.2 | -47.9 | 19.7 | 3.28 | light/picture |
| 177 | button.glassProminent.disabled.extraLarge | opacity | 0.23 | 0.069 | 0.161 | 3.22 | dark/picture |
| 178 | button.glass.disabled.large | edge.bottom.outline | -28.3 | -46.9 | 18.6 | 3.1 | light/picture |
| 179 | press.button.glass | edge.bottom.rim | 18.6 | 6.2 | 12.4 | 3.1 | light/picture/press.button.glass |
| 180 | button.glass.large | edge.bottom.outline | -30.6 | -48.8 | 18.2 | 3.03 | light/picture |
| 181 | button.glass.destructive.large | edge.bottom.outline | -29.8 | -48 | 18.2 | 3.03 | light/picture |
| 182 | button.glassProminent.disabled.large | edge.bottom.outline | -28.3 | -46.4 | 18.1 | 3.02 | light/picture |
| 183 | picker.menu.disabled | opacity | 0.777 | 0.928 | -0.151 | 3.02 | dark/picture |
| 184 | button.glassProminent.disabled.large | opacity | 0.227 | 0.077 | 0.15 | 3 | dark/picture |
| 185 | glass.regular.circle | shadow.reach | 6 | 0 | 6 | 3 | dark/picture |
| 186 | button.glass.disabled.regular | ink.colour | (185, 166, 138) | (153, 144, 129) | 8.97 | 2.99 | light/picture |
| 187 | picker.menu.disabled | ink.colour | (173, 152, 121) | (143, 128, 106) | 8.91 | 2.97 | light/picture |
| 188 | press.button.glass | edge.top.rim | 17.7 | 6.1 | 11.6 | 2.9 | light/picture/press.button.glass |
| 189 | disclosure.open | ink.colour | (44, 47, 54) | (20, 21, 23) | 8.67 | 2.89 | light/picture |
| 190 | glass.regular.capsule | edge.bottom.outline | -32.8 | -50.1 | 17.3 | 2.88 | light/picture |
| 191 | press.button.glassProminent | ink.stroke | 0.994 | 1.409 | -0.415 | 2.77 | light/picture |
| 192 | button.glassProminent.regular | ink.stroke | 0.996 | 1.409 | -0.413 | 2.75 | light/picture |
| 193 | button.glassProminent.large | ink.stroke | 0.996 | 1.409 | -0.413 | 2.75 | light/picture |
| 194 | button.glassProminent.extraLarge | ink.stroke | 0.996 | 1.409 | -0.413 | 2.75 | light/picture |
| 195 | button.glassProminent.disabled.extraLarge | ink.colour | (178, 175, 168) | (150, 149, 146) | 8.23 | 2.74 | light/picture |
| 196 | button.bordered.extraLarge | edge.bottom.rim | -16.6 | -5.8 | -10.8 | 2.7 | dark/picture |
| 197 | button.bordered.extraLarge | edge.top.rim | -16.1 | -5.3 | -10.8 | 2.7 | dark/picture |
| 198 | button.glass.disabled.large | opacity | 0.567 | 0.701 | -0.134 | 2.68 | light/picture |
| 199 | button.glass.disabled.extraLarge | opacity | 0.584 | 0.718 | -0.134 | 2.68 | light/picture |
| 200 | button.glass.disabled.extraLarge | ink.colour | (178, 174, 169) | (150, 148, 146) | 8.05 | 2.68 | light/picture |
| 201 | button.glassProminent.disabled.regular | ink.colour | (180, 170, 155) | (152, 147, 138) | 7.93 | 2.64 | light/picture |
| 202 | button.glassProminent.disabled.large | ink.colour | (177, 173, 166) | (150, 148, 145) | 7.74 | 2.58 | light/picture |
| 203 | button.glass.disabled.large | ink.colour | (177, 172, 166) | (150, 148, 144) | 7.72 | 2.57 | light/picture |
| 204 | button.bordered.regular | edge.bottom.outline | -17 | -1.8 | -15.2 | 2.53 | dark/picture |
| 205 | button.bordered.regular | edge.top.outline | -15.2 | -0.1 | -15.1 | 2.52 | dark/picture |
| 206 | button.borderedProminent.regular | body.deltaE | (0, 122, 255) | (0, 136, 255) | 5.04 | 2.52 | dark/flat |
| 207 | button.borderedProminent.extraLarge | body.deltaE | (0, 122, 255) | (0, 136, 255) | 5.04 | 2.52 | dark/flat |
| 208 | button.borderedProminent.large | radius | 12.02 | 14.52 | -2.5 | 2.5 | light/flat |
| 209 | button.borderedProminent.large | body.deltaE | (0, 122, 255) | (0, 136, 255) | 5 | 2.5 | dark/flat |
| 210 | glass.regular.rect | shadow.depth | -5 | 0 | -5 | 2.5 | light/flat |
| 211 | button.glass.cjk | edge.top.outline | -41 | -55.5 | 14.5 | 2.42 | light/picture |
| 212 | button.glassProminent.disabled.regular | opacity | 0.199 | 0.085 | 0.114 | 2.28 | dark/picture |
| 213 | glass.clear.capsule | ink.stroke | 1.333 | 0.993 | 0.34 | 2.27 | light/flat |
| 214 | press.button.glassProminent | body.deltaE | (0, 96, 222) | (0, 109, 229) | 4.55 | 2.27 | light/flat/press.button.glassProminent |
| 215 | button.glass.cjk | ink.colour | (18, 0, 0) | (6, 6, 4) | 6.75 | 2.25 | light/picture |
| 216 | press.segmented | body.deltaE | (112, 112, 112) | (122, 123, 125) | 4.46 | 2.23 | light/flat/press.segmented |
| 217 | toggle.switch.off | radius | 13.32 | 11.11 | 2.21 | 2.21 | dark/flat |
| 218 | glass.clear.capsule | radius | 20.36 | 22.54 | -2.18 | 2.18 | light/flat |
| 219 | button.borderedProminent.regular | radius | 3.74 | 5.91 | -2.17 | 2.17 | light/flat |
| 220 | disclosure.open | ink.stroke | 1.576 | 1.902 | -0.326 | 2.17 | dark/picture |
| 221 | menu | body.deltaE | (150, 150, 150) | (164, 164, 164) | 4.31 | 2.15 | dark/flat/menu |
| 222 | button.bordered.large | ink.stroke | 0.958 | 1.273 | -0.315 | 2.1 | dark/picture |
| 223 | button.glass.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 224 | button.glass.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 225 | button.glass.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 226 | button.glass.extraLarge | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 227 | button.glassProminent.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 228 | button.glassProminent.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 229 | button.glassProminent.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 230 | button.glassProminent.extraLarge | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 231 | button.bordered.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 232 | button.bordered.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 233 | button.bordered.extraLarge | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 234 | button.borderedProminent.regular | height | 24 | 26 | -2 | 2 | light/flat |
| 235 | button.borderedProminent.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 236 | button.borderedProminent.large | height | 28 | 30 | -2 | 2 | light/flat |
| 237 | button.borderedProminent.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 238 | button.borderedProminent.extraLarge | height | 36 | 38 | -2 | 2 | light/flat |
| 239 | button.borderedProminent.extraLarge | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 240 | button.glass.destructive.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 241 | button.glass.destructive.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 242 | button.glass.destructive.regular | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 243 | button.glass.destructive.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 244 | button.glass.destructive.large | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 245 | button.glass.destructive.extraLarge | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 246 | button.glass.destructive.extraLarge | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 247 | button.glass.disabled.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 248 | button.glass.disabled.regular | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 249 | button.glass.disabled.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 250 | button.glass.disabled.large | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 251 | button.glass.disabled.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 252 | button.glass.disabled.extraLarge | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 253 | button.glass.disabled.extraLarge | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 254 | button.glassProminent.disabled.regular | height | 26 | 24 | 2 | 2 | dark/flat |
| 255 | button.glassProminent.disabled.regular | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 256 | button.glassProminent.disabled.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 257 | button.glassProminent.disabled.large | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 258 | button.glassProminent.disabled.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 259 | button.glassProminent.disabled.extraLarge | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 260 | button.glassProminent.disabled.extraLarge | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 261 | toggle.checkbox.off | height | 16 | 14 | 2 | 2 | light/flat |
| 262 | toggle.checkbox.off | width | 60 | 58 | 2 | 2 | light/picture |
| 263 | toggle.checkbox.on | height | 16 | 14 | 2 | 2 | light/flat |
| 264 | toggle.checkbox.on | width | 60 | 58 | 2 | 2 | light/picture |
| 265 | stepper | width | 18 | 20 | -2 | 2 | dark/picture |
| 266 | picker.menu | ink.left | 16 | 14 | 2 | 2 | dark/picture |
| 267 | picker.menu.disabled | height | 15 | 13 | 2 | 2 | dark/picture |
| 268 | textfield.roundedBorder.placeholder | width | 200 | 202 | -2 | 2 | dark/picture |
| 269 | searchfield | ink.baseline | 7 | 6 | 1 | 2 | light/flat |
| 270 | searchfield | ink.height | 13 | 12 | 1 | 2 | light/flat |
| 271 | disclosure.open | ink.height | 28 | 29 | -1 | 2 | dark/picture |
| 272 | button.glass.cjk | ink.baseline | 7 | 6 | 1 | 2 | light/flat |
| 273 | button.glass.cjk | ink.height | 13 | 12 | 1 | 2 | light/flat |
| 274 | button.glass.cjk | width | 82 | 80 | 2 | 2 | light/flat |
| 275 | label.cjk | ink.baseline | 6 | 7 | -1 | 2 | light/flat |
| 276 | label.cjk | ink.height | 13 | 14 | -1 | 2 | light/flat |
| 277 | glass.clear.rect | ink.left | 106 | 104 | 2 | 2 | dark/flat |
| 278 | glass.clear.rect | width | 242 | 240 | 2 | 2 | light/flat |
| 279 | glass.regular.capsule | ink.baseline | 7 | 8 | -1 | 2 | dark/flat |
| 280 | glass.regular.capsule | ink.height | 12 | 13 | -1 | 2 | dark/flat |
| 281 | glass.clear.capsule | height | 44 | 46 | -2 | 2 | light/flat |
| 282 | glass.clear.capsule | ink.baseline | 7 | 8 | -1 | 2 | dark/flat |
| 283 | glass.clear.capsule | ink.height | 12 | 13 | -1 | 2 | dark/flat |
| 284 | glass.container.fusion | height | 66 | 64 | 2 | 2 | light/flat |
| 285 | glass.container.fusion | width | 136 | 134 | 2 | 2 | light/flat |
| 286 | form.grouped | width | 323 | 321 | 2 | 2 | dark/picture |
| 287 | press.button.glass | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 288 | press.button.glassProminent | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 289 | glass.clear.rect | radius | 15.11 | 17.07 | -1.96 | 1.96 | light/flat |
| 290 | press.segmented | radius | 5.47 | 7.32 | -1.85 | 1.85 | light/flat/press.segmented |
| 291 | glass.clear.rect | ink.stroke | 1.293 | 1.018 | 0.275 | 1.83 | light/flat |
| 292 | button.bordered.regular | ink.stroke | 1.013 | 1.28 | -0.267 | 1.78 | dark/picture |
| 293 | button.bordered.extraLarge | edge.bottom.outline | -16.6 | -5.9 | -10.7 | 1.78 | dark/picture |
| 294 | button.bordered.extraLarge | edge.top.outline | -15.5 | -4.9 | -10.6 | 1.77 | dark/picture |
| 295 | button.borderedProminent.extraLarge | radius | 16.01 | 17.7 | -1.69 | 1.69 | light/flat |
| 296 | searchfield | ink.colour | (141, 137, 132) | (127, 123, 118) | 4.96 | 1.65 | light/picture |
| 297 | glass.container.fusion | radius | 30.34 | 31.87 | -1.53 | 1.53 | dark/flat |
| 298 | label.cjk | ink.width | 104 | 107 | -3 | 1.5 | dark/picture |
| 299 | button.borderedProminent.regular | ink.stroke | 1.51 | 1.288 | 0.222 | 1.48 | dark/flat |
| 300 | button.borderedProminent.large | ink.stroke | 1.51 | 1.288 | 0.222 | 1.48 | dark/flat |
| 301 | button.borderedProminent.extraLarge | ink.stroke | 1.51 | 1.288 | 0.222 | 1.48 | dark/flat |
| 302 | button.glass.destructive.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 303 | button.glass.disabled.extraLarge | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | light/picture |
| 304 | button.glassProminent.disabled.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 305 | picker.menu | ink.stroke | 1.035 | 1.251 | -0.216 | 1.44 | dark/picture |
| 306 | button.glass.cjk | edge.bottom.outline | 25.5 | 17 | 8.5 | 1.42 | dark/picture |
| 307 | picker.menu.disabled | body.deltaE | (108, 108, 108) | (101, 101, 101) | 2.82 | 1.41 | light/flat |
| 308 | button.glass.destructive.extraLarge | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | light/picture |
| 309 | press.button.glass | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | light/picture |
| 310 | picker.menu | radius | 6.11 | 7.48 | -1.37 | 1.37 | light/flat |
| 311 | textfield.roundedBorder | radius | 6.45 | 7.81 | -1.36 | 1.36 | light/picture |
| 312 | button.glassProminent.large | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | dark/picture |
| 313 | button.glassProminent.extraLarge | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | light/picture |
| 314 | button.glass.disabled.regular | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | light/picture |
| 315 | button.glass.disabled.large | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | light/picture |
| 316 | button.glassProminent.disabled.regular | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | light/picture |
| 317 | press.button.glassProminent | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | dark/picture |
| 318 | label.cjk | ink.stroke | 1.584 | 1.78 | -0.196 | 1.31 | dark/picture |
| 319 | button.glass.regular | shadow.depth | -2.6 | 0 | -2.6 | 1.3 | light/picture |
| 320 | button.glassProminent.disabled.extraLarge | edge.top.rim | 11.8 | 6.6 | 5.2 | 1.3 | light/picture |
| 321 | glass.regular.capsule | ink.stroke | 1.188 | 0.993 | 0.195 | 1.3 | light/flat |
| 322 | button.glass.destructive.large | ink.stroke | 1.319 | 1.126 | 0.193 | 1.29 | dark/flat |
| 323 | button.glass.destructive.extraLarge | ink.stroke | 1.319 | 1.126 | 0.193 | 1.29 | dark/flat |
| 324 | button.glass.destructive.regular | ink.stroke | 1.318 | 1.126 | 0.192 | 1.28 | dark/flat |
| 325 | textfield.automatic | radius | 6.11 | 7.39 | -1.28 | 1.28 | light/picture |
| 326 | button.glass.extraLarge | shadow.depth | -2.5 | 0 | -2.5 | 1.25 | light/picture |
| 327 | button.glass.destructive.large | edge.top.rim | 6 | 11 | -5 | 1.25 | dark/picture |
| 328 | button.glass.disabled.extraLarge | edge.top.rim | 12.2 | 7.2 | 5 | 1.25 | light/picture |
| 329 | button.glassProminent.disabled.extraLarge | edge.bottom.rim | 11.6 | 6.6 | 5 | 1.25 | light/picture |
| 330 | glass.regular.rect | ink.stroke | 1.223 | 1.036 | 0.187 | 1.25 | light/flat |
| 331 | button.glass.disabled.extraLarge | edge.bottom.rim | 12.1 | 7.2 | 4.9 | 1.23 | light/picture |
| 332 | button.glassProminent.disabled.large | edge.bottom.rim | 12.9 | 8 | 4.9 | 1.23 | light/picture |
| 333 | button.glassProminent.disabled.large | edge.top.rim | 12.9 | 8 | 4.9 | 1.23 | light/picture |
| 334 | searchfield | edge.bottom.outline | 149.9 | 142.5 | 7.4 | 1.23 | dark/picture |
| 335 | press.button.glass | ink.stroke | 1.319 | 1.136 | 0.183 | 1.22 | light/flat/press.button.glass |
| 336 | picker.segmented | radius | 6.11 | 7.32 | -1.21 | 1.21 | light/flat |
| 337 | picker.segmented.disabled | radius | 6.11 | 7.32 | -1.21 | 1.21 | light/flat |
| 338 | button.glass.large | shadow.depth | -2.4 | 0 | -2.4 | 1.2 | dark/picture |
| 339 | button.glass.disabled.large | edge.bottom.rim | 13.4 | 8.6 | 4.8 | 1.2 | light/picture |
| 340 | button.glass.disabled.large | edge.top.rim | 13.4 | 8.6 | 4.8 | 1.2 | light/picture |
| 341 | textfield.automatic | edge.top.outline | 135 | 127.8 | 7.2 | 1.2 | dark/picture |
| 342 | button.glass.cjk | shadow.depth | -2.4 | 0 | -2.4 | 1.2 | dark/picture |
| 343 | button.glassProminent.extraLarge | body.deltaE | (0, 118, 239) | (0, 122, 255) | 2.37 | 1.19 | light/flat |
| 344 | glass.regular.circle | radius | 29.68 | 30.87 | -1.19 | 1.19 | dark/picture |
| 345 | button.glass.extraLarge | edge.top.rim | 13.1 | 8.5 | 4.6 | 1.15 | light/picture |
| 346 | button.glassProminent.disabled.extraLarge | shadow.depth | -2.3 | 0 | -2.3 | 1.15 | light/picture |
| 347 | textfield.roundedBorder.placeholder | ink.colour | (138, 138, 140) | (128, 129, 130) | 3.46 | 1.15 | light/picture |
| 348 | glass.regular.capsule | shadow.depth | -2.3 | 0 | -2.3 | 1.15 | light/picture |
| 349 | glass.regular.capsule | edge.top.rim | 14.6 | 10 | 4.6 | 1.15 | light/picture |
| 350 | button.glassProminent.large | body.deltaE | (0, 118, 240) | (0, 122, 255) | 2.26 | 1.13 | light/flat |
| 351 | textfield.cjk | radius | 6.11 | 7.24 | -1.13 | 1.13 | light/picture |
| 352 | button.glass.destructive.large | edge.bottom.rim | 14.8 | 10.3 | 4.5 | 1.12 | light/picture |
| 353 | button.glass.large | edge.top.rim | 14.5 | 10.1 | 4.4 | 1.1 | light/picture |
| 354 | button.glassProminent.regular | shadow.depth | -2.2 | 0 | -2.2 | 1.1 | light/picture |
| 355 | button.glass.destructive.extraLarge | edge.bottom.rim | 13 | 8.6 | 4.4 | 1.1 | light/picture |
| 356 | glass.regular.capsule | edge.bottom.rim | 14.4 | 10 | 4.4 | 1.1 | light/picture |
| 357 | button.glassProminent.regular | body.deltaE | (0, 119, 240) | (0, 122, 255) | 2.13 | 1.06 | light/flat |
| 358 | button.bordered.extraLarge | radius | 18.19 | 17.13 | 1.06 | 1.06 | dark/flat |
| 359 | button.glass.large | edge.bottom.rim | 14.3 | 10.1 | 4.2 | 1.05 | light/picture |
| 360 | button.bordered.regular | radius | 6.11 | 7.16 | -1.05 | 1.05 | light/flat |
| 361 | button.glass.destructive.regular | shadow.depth | -2.1 | 0 | -2.1 | 1.05 | light/picture |
| 362 | button.glass.destructive.extraLarge | edge.top.rim | 12.8 | 8.6 | 4.2 | 1.05 | light/picture |
| 363 | stepper | radius | 6.11 | 7.16 | -1.05 | 1.05 | light/flat |
| 364 | button.glass.extraLarge | edge.bottom.rim | 16.9 | 21 | -4.1 | 1.02 | light/flat |
| 365 | button.glassProminent.disabled.large | radius | 11.47 | 12.49 | -1.02 | 1.02 | dark/picture |
| 366 | button.glass.regular | ink.left | 14 | 13 | 1 | 1 | light/flat |
| 367 | button.glass.regular | width | 67 | 66 | 1 | 1 | light/flat |
| 368 | button.glass.large | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 369 | button.glass.large | width | 71 | 70 | 1 | 1 | light/flat |
| 370 | button.glass.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 371 | button.glass.extraLarge | width | 79 | 78 | 1 | 1 | light/flat |
| 372 | button.glassProminent.regular | ink.left | 14 | 13 | 1 | 1 | light/flat |
| 373 | button.glassProminent.regular | width | 67 | 66 | 1 | 1 | light/flat |
| 374 | button.glassProminent.large | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 375 | button.glassProminent.large | width | 71 | 70 | 1 | 1 | light/flat |
| 376 | button.glassProminent.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 377 | button.glassProminent.extraLarge | width | 79 | 78 | 1 | 1 | light/flat |
| 378 | button.bordered.regular | ink.left | 13 | 12 | 1 | 1 | light/flat |
| 379 | button.bordered.regular | width | 65 | 64 | 1 | 1 | light/flat |
| 380 | button.bordered.large | ink.left | 15 | 14 | 1 | 1 | light/flat |
| 381 | button.bordered.large | width | 69 | 68 | 1 | 1 | light/flat |
| 382 | button.bordered.extraLarge | ink.left | 19 | 18 | 1 | 1 | light/flat |
| 383 | button.bordered.extraLarge | width | 77 | 76 | 1 | 1 | light/flat |
| 384 | button.borderedProminent.regular | width | 65 | 66 | -1 | 1 | light/flat |
| 385 | button.borderedProminent.large | width | 69 | 70 | -1 | 1 | light/flat |
| 386 | button.borderedProminent.extraLarge | width | 77 | 78 | -1 | 1 | light/flat |
| 387 | button.plain.regular | ink.left | 0 | 1 | -1 | 1 | dark/flat |
| 388 | button.plain.regular | ink.width | 38 | 40 | -2 | 1 | light/flat |
| 389 | button.plain.regular | width | 39 | 40 | -1 | 1 | light/flat |
| 390 | button.plain.large | ink.left | 0 | 1 | -1 | 1 | dark/flat |
| 391 | button.plain.large | ink.width | 38 | 40 | -2 | 1 | light/flat |
| 392 | button.plain.large | width | 39 | 40 | -1 | 1 | light/flat |
| 393 | button.plain.extraLarge | ink.left | 0 | 1 | -1 | 1 | dark/flat |
| 394 | button.plain.extraLarge | ink.width | 38 | 40 | -2 | 1 | light/flat |
| 395 | button.plain.extraLarge | width | 39 | 40 | -1 | 1 | light/flat |
| 396 | button.glass.destructive.regular | ink.left | 14 | 13 | 1 | 1 | light/flat |
| 397 | button.glass.destructive.regular | width | 67 | 66 | 1 | 1 | light/flat |
| 398 | button.glass.destructive.large | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 399 | button.glass.destructive.large | width | 71 | 70 | 1 | 1 | light/flat |
| 400 | button.glass.destructive.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 401 | button.glass.destructive.extraLarge | width | 79 | 78 | 1 | 1 | light/flat |
| 402 | button.glass.disabled.regular | ink.left | 15 | 14 | 1 | 1 | dark/flat |
| 403 | button.glass.disabled.regular | width | 67 | 66 | 1 | 1 | light/flat |
| 404 | button.glass.disabled.large | ink.left | 16 | 15 | 1 | 1 | light/picture |
| 405 | button.glass.disabled.large | width | 71 | 70 | 1 | 1 | light/flat |
| 406 | button.glass.disabled.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/picture |
| 407 | button.glass.disabled.extraLarge | width | 79 | 78 | 1 | 1 | light/flat |
| 408 | button.glassProminent.disabled.regular | ink.left | 14 | 13 | 1 | 1 | light/picture |
| 409 | button.glassProminent.disabled.regular | width | 67 | 66 | 1 | 1 | light/flat |
| 410 | button.glassProminent.disabled.large | ink.left | 16 | 15 | 1 | 1 | light/picture |
| 411 | button.glassProminent.disabled.large | width | 71 | 70 | 1 | 1 | light/flat |
| 412 | button.glassProminent.disabled.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/picture |
| 413 | button.glassProminent.disabled.extraLarge | width | 79 | 78 | 1 | 1 | light/flat |
| 414 | picker.menu.disabled | shadow.depth | -5 | -3 | -2 | 1 | light/flat |
| 415 | textfield.roundedBorder.placeholder | ink.left | 7 | 8 | -1 | 1 | dark/picture |
| 416 | disclosure.closed | height | 10 | 11 | -1 | 1 | dark/picture |
| 417 | disclosure.closed | ink.left | 0 | 1 | -1 | 1 | dark/picture |
| 418 | disclosure.closed | ink.baseline | 5 | 4.5 | 0.5 | 1 | dark/picture |
| 419 | disclosure.open | height | 30 | 31 | -1 | 1 | dark/picture |
| 420 | disclosure.open | ink.baseline | 15 | 14.5 | 0.5 | 1 | dark/picture |
| 421 | disclosure.open | width | 127 | 126 | 1 | 1 | light/flat |
| 422 | label.cjk | ink.left | 1 | 0 | 1 | 1 | light/flat |
| 423 | glass.clear.capsule | ink.left | 58 | 57 | 1 | 1 | dark/flat |
| 424 | glass.container.fusion | shadow.reach | 2 | 0 | 2 | 1 | dark/picture |
| 425 | form.grouped | height | 136 | 135 | 1 | 1 | light/picture |
| 426 | press.button.glass | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 427 | press.button.glass | width | 71 | 70 | 1 | 1 | light/flat |
| 428 | press.button.glassProminent | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 429 | press.button.glassProminent | width | 71 | 70 | 1 | 1 | light/flat |
| 430 | textfield.cjk | edge.bottom.outline | 138.6 | 132.7 | 5.9 | 0.98 | dark/picture |
| 431 | textfield.cjk | edge.top.outline | 138.9 | 133 | 5.9 | 0.98 | dark/picture |
| 432 | press.button.glass | radius | 11.62 | 12.59 | -0.97 | 0.97 | dark/picture |
| 433 | press.button.glassProminent | radius | 11.62 | 12.59 | -0.97 | 0.97 | dark/picture |
| 434 | slider.disabled | opacity | 0.551 | 0.598 | -0.047 | 0.94 | dark/flat |
| 435 | button.glass.disabled.large | radius | 11.57 | 12.49 | -0.92 | 0.92 | dark/picture |
| 436 | glass.regular.capsule | radius | 19.81 | 20.71 | -0.9 | 0.9 | dark/picture |
| 437 | button.glass.regular | ink.stroke | 1.272 | 1.141 | 0.131 | 0.87 | light/flat |
| 438 | button.glass.large | ink.stroke | 1.27 | 1.141 | 0.129 | 0.86 | light/flat |
| 439 | glass.regular.circle | shadow.depth | -1.7 | 0 | -1.7 | 0.85 | dark/picture |
| 440 | button.glass.extraLarge | ink.stroke | 1.266 | 1.141 | 0.125 | 0.83 | light/flat |
| 441 | button.glassProminent.large | radius | 13.69 | 14.52 | -0.83 | 0.83 | light/flat |
| 442 | picker.segmented | body.deltaE | (120, 120, 120) | (122, 123, 125) | 1.66 | 0.83 | light/flat |
| 443 | picker.menu.disabled | ink.stroke | 1 | 1.125 | -0.125 | 0.83 | light/picture |
| 444 | button.glass.large | radius | 11.72 | 12.54 | -0.82 | 0.82 | dark/picture |
| 445 | button.glass.cjk | radius | 11.72 | 12.49 | -0.77 | 0.77 | dark/picture |
| 446 | button.plain.large | edge.bottom.rim | -3.6 | -6.6 | 3 | 0.75 | dark/picture |
| 447 | button.glass.destructive.large | radius | 11.77 | 12.49 | -0.72 | 0.72 | dark/picture |
| 448 | button.glass.extraLarge | radius | 17.83 | 17.13 | 0.7 | 0.7 | light/picture |
| 449 | button.glass.destructive.extraLarge | radius | 17.9 | 17.2 | 0.7 | 0.7 | light/picture |
| 450 | button.plain.extraLarge | edge.bottom.rim | -3.2 | -6 | 2.8 | 0.7 | dark/picture |
| 451 | picker.segmented.disabled | body.deltaE | (117, 117, 117) | (118, 119, 121) | 1.41 | 0.7 | light/flat |
| 452 | button.glass.disabled.extraLarge | radius | 17.8 | 17.13 | 0.67 | 0.67 | light/picture |
| 453 | glass.container.fusion | shadow.depth | -1.3 | 0 | -1.3 | 0.65 | dark/picture |
| 454 | button.plain.large | edge.bottom.outline | 4.5 | 8.3 | -3.8 | 0.63 | dark/picture |
| 455 | searchfield | edge.top.outline | 149.6 | 145.9 | 3.7 | 0.62 | dark/picture |
| 456 | button.glass.disabled.large | ink.stroke | 1.118 | 1.209 | -0.091 | 0.61 | dark/flat |
| 457 | button.glass.disabled.extraLarge | ink.stroke | 1.076 | 1.168 | -0.092 | 0.61 | light/picture |
| 458 | button.glassProminent.disabled.large | ink.stroke | 1.118 | 1.209 | -0.091 | 0.61 | dark/flat |
| 459 | button.plain.extraLarge | edge.bottom.outline | 4.1 | 7.7 | -3.6 | 0.6 | dark/picture |
| 460 | button.glass.disabled.regular | ink.stroke | 1.124 | 1.209 | -0.085 | 0.57 | dark/flat |
| 461 | button.glassProminent.disabled.regular | ink.stroke | 1.124 | 1.209 | -0.085 | 0.57 | dark/flat |
| 462 | button.glassProminent.disabled.extraLarge | ink.stroke | 1.082 | 1.167 | -0.085 | 0.57 | light/picture |
| 463 | textfield.cjk | ink.stroke | 1.376 | 1.29 | 0.086 | 0.57 | dark/flat |
| 464 | button.bordered.large | radius | 13.22 | 13.78 | -0.56 | 0.56 | light/picture |
| 465 | button.glass.cjk | ink.stroke | 1.139 | 1.222 | -0.083 | 0.55 | light/picture |
| 466 | button.glassProminent.disabled.extraLarge | radius | 17.7 | 17.17 | 0.53 | 0.53 | light/picture |
| 467 | toolbar.group | body.deltaE | (90, 90, 92) | (90, 90, 90) | 1.04 | 0.52 | dark/flat |
| 468 | button.glassProminent.extraLarge | radius | 17.64 | 17.13 | 0.51 | 0.51 | light/picture |
| 469 | button.glass.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 470 | button.glass.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 471 | button.glass.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 472 | button.glassProminent.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 473 | button.glassProminent.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 474 | button.glassProminent.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 475 | button.bordered.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 476 | button.bordered.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 477 | button.borderedProminent.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 478 | button.borderedProminent.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 479 | button.borderedProminent.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 480 | button.glass.destructive.regular | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 481 | button.glass.destructive.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 482 | button.glass.destructive.extraLarge | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 483 | picker.menu | ink.width | 74 | 75 | -1 | 0.5 | dark/picture |
| 484 | textfield.roundedBorder.placeholder | ink.width | 70 | 71 | -1 | 0.5 | light/flat |
| 485 | searchfield | ink.width | 58 | 59 | -1 | 0.5 | light/flat |
| 486 | button.glass.cjk | ink.width | 50 | 49 | 1 | 0.5 | light/flat |
| 487 | glass.clear.rect | ink.width | 32 | 31 | 1 | 0.5 | light/flat |
| 488 | glass.clear.capsule | ink.width | 47 | 48 | -1 | 0.5 | dark/flat |
| 489 | press.button.glass | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 490 | press.button.glassProminent | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 491 | textfield.roundedBorder.placeholder | ink.stroke | 1.358 | 1.284 | 0.074 | 0.49 | dark/flat |
| 492 | glass.clear.rect | ink.colour | (6, 3, 0) | (4, 4, 3) | 1.37 | 0.46 | light/picture |
| 493 | textfield.automatic | edge.bottom.outline | 144.8 | 142.1 | 2.7 | 0.45 | dark/picture |
| 494 | button.glass.cjk | edge.bottom.rim | 7.6 | 5.8 | 1.8 | 0.45 | dark/flat |
| 495 | glass.regular.rect | ink.colour | (4, 1, 0) | (8, 8, 7) | 1.32 | 0.44 | light/picture |
| 496 | button.glass.cjk | edge.top.rim | 4.3 | 6 | -1.7 | 0.42 | dark/picture |
| 497 | textfield.roundedBorder | ink.stroke | 1.264 | 1.207 | 0.057 | 0.38 | dark/flat |
| 498 | textfield.automatic | ink.stroke | 1.264 | 1.207 | 0.057 | 0.38 | dark/flat |
| 499 | sidebar | body.deltaE | (82, 82, 83) | (81, 81, 81) | 0.76 | 0.38 | dark/flat |
| 500 | searchfield | ink.stroke | 1.215 | 1.159 | 0.056 | 0.37 | dark/flat |
| 501 | picker.menu.disabled | edge.bottom.outline | -0.4 | -2.2 | 1.8 | 0.3 | light/picture |
| 502 | press.button.glass | body.deltaE | (177, 177, 177) | (175, 175, 175) | 0.51 | 0.26 | light/flat/press.button.glass |
| 503 | glass.clear.capsule | ink.colour | (0, 1, 3) | (3, 3, 3) | 0.75 | 0.25 | light/picture |
| 504 | glass.regular.circle | body.deltaE | (197, 197, 197) | (195, 195, 195) | 0.48 | 0.24 | light/flat |
| 505 | button.borderedProminent.regular | ink.colour | (253, 254, 255) | (254, 255, 255) | 0.69 | 0.23 | light/flat |
| 506 | button.borderedProminent.large | ink.colour | (253, 254, 255) | (254, 255, 255) | 0.69 | 0.23 | light/flat |
| 507 | button.borderedProminent.extraLarge | ink.colour | (253, 254, 255) | (254, 255, 255) | 0.69 | 0.23 | light/flat |
| 508 | searchfield | radius | 14.64 | 14.84 | -0.2 | 0.2 | dark/flat |
| 509 | glass.regular.capsule | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.38 | 0.19 | light/flat |
| 510 | press.button.glass | ink.colour | (2, 1, 0) | (4, 4, 4) | 0.57 | 0.19 | light/picture |
| 511 | button.glass.extraLarge | body.deltaE | (137, 137, 137) | (138, 138, 138) | 0.33 | 0.17 | dark/flat |
| 512 | button.glass.destructive.extraLarge | body.deltaE | (137, 137, 137) | (138, 138, 138) | 0.34 | 0.17 | dark/flat |
| 513 | button.glass.disabled.extraLarge | body.deltaE | (137, 137, 137) | (138, 138, 138) | 0.33 | 0.17 | dark/flat |
| 514 | button.glassProminent.disabled.extraLarge | body.deltaE | (137, 137, 137) | (138, 138, 138) | 0.33 | 0.17 | dark/flat |
| 515 | textfield.roundedBorder.placeholder | edge.top.rim | 1 | 1.7 | -0.7 | 0.17 | dark/picture |
| 516 | button.glass.regular | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.47 | 0.16 | light/flat |
| 517 | button.glass.large | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.47 | 0.16 | light/flat |
| 518 | button.glass.extraLarge | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.47 | 0.16 | light/flat |
| 519 | button.glass.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.31 | 0.15 | light/flat |
| 520 | button.glass.destructive.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.31 | 0.15 | light/flat |
| 521 | button.glass.disabled.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.3 | 0.15 | light/flat |
| 522 | button.glassProminent.disabled.regular | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.3 | 0.15 | light/flat |
| 523 | picker.menu | edge.top.rim | 1.5 | 2.1 | -0.6 | 0.15 | light/picture |
| 524 | textfield.roundedBorder | edge.top.rim | 0.8 | 1.4 | -0.6 | 0.15 | dark/picture |
| 525 | textfield.automatic | edge.top.rim | 1 | 1.6 | -0.6 | 0.15 | dark/picture |
| 526 | searchfield | edge.top.rim | 0.4 | 1 | -0.6 | 0.15 | dark/picture |
| 527 | glass.clear.rect | shadow.depth | -0.3 | 0 | -0.3 | 0.15 | light/picture |
| 528 | glass.regular.capsule | ink.colour | (0, 0, 0) | (3, 3, 3) | 0.43 | 0.14 | light/picture |
| 529 | textfield.roundedBorder.placeholder | edge.top.outline | 1.1 | 1.9 | -0.8 | 0.13 | dark/picture |
| 530 | sheet | scrim | -104.1 | -104.5 | 0.4 | 0.13 | dark/picture/sheet |
| 531 | alert | scrim | -104.5 | -104.9 | 0.4 | 0.13 | dark/picture/alert |
| 532 | button.glass.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.23 | 0.12 | light/flat |
| 533 | textfield.roundedBorder.placeholder | edge.bottom.outline | -47.1 | -47.8 | 0.7 | 0.12 | light/picture |
| 534 | textfield.roundedBorder.placeholder | edge.bottom.rim | 0.8 | 1.3 | -0.5 | 0.12 | dark/picture |
| 535 | button.glass.cjk | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.25 | 0.12 | light/flat |
| 536 | button.glass.destructive.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.22 | 0.11 | light/flat |
| 537 | button.glass.disabled.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.22 | 0.11 | light/flat |
| 538 | button.glassProminent.disabled.large | body.deltaE | (196, 196, 196) | (195, 195, 195) | 0.22 | 0.11 | light/flat |
| 539 | picker.menu | edge.top.outline | 1.6 | 2.2 | -0.6 | 0.1 | light/picture |
| 540 | textfield.roundedBorder | edge.top.outline | 0.8 | 1.4 | -0.6 | 0.1 | dark/picture |
| 541 | textfield.roundedBorder | edge.bottom.rim | 0.7 | 1.1 | -0.4 | 0.1 | dark/picture |
| 542 | alert | body.deltaE | (214, 214, 214) | (213, 213, 213) | 0.16 | 0.08 | light/flat/alert |
| 543 | textfield.automatic | edge.bottom.rim | 0.4 | 0.7 | -0.3 | 0.07 | dark/picture |
| 544 | textfield.cjk | edge.top.rim | 0.5 | 0.8 | -0.3 | 0.07 | dark/picture |
| 545 | button.bordered.regular | shadow.depth | -0.1 | 0 | -0.1 | 0.05 | light/picture |
| 546 | button.borderedProminent.large | shadow.depth | -0.1 | 0 | -0.1 | 0.05 | light/picture |
| 547 | button.borderedProminent.large | edge.bottom.rim | -0 | 0.2 | -0.2 | 0.05 | dark/flat |
| 548 | button.borderedProminent.large | edge.top.rim | -0 | 0.2 | -0.2 | 0.05 | dark/flat |
| 549 | picker.menu | edge.bottom.rim | 0 | 0.2 | -0.2 | 0.05 | light/flat |
| 550 | textfield.roundedBorder | edge.bottom.outline | 0.7 | 1 | -0.3 | 0.05 | dark/picture |
| 551 | form.grouped | body.deltaE | (118, 118, 118) | (119, 119, 119) | 0.1 | 0.05 | light/flat |
| 552 | alert | shadow.depth | -2.3 | -2.4 | 0.1 | 0.05 | light/picture/alert |
| 553 | picker.menu | edge.bottom.outline | 0 | 0.2 | -0.2 | 0.03 | light/flat |
| 554 | searchfield | edge.bottom.rim | -0.1 | -0.2 | 0.1 | 0.03 | light/picture |
| 555 | sheet | body.deltaE | (32, 30, 30) | (32, 30, 30) | 0.05 | 0.03 | dark/flat/sheet |
| 556 | searchfield | body.deltaE | (40, 40, 40) | (40, 40, 40) | 0.01 | 0.01 | dark/flat |
| 557 | button.glass.regular | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 558 | button.glass.large | height | 30 | 30 | 0 | 0 | light/flat |
| 559 | button.glass.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 560 | button.glass.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 561 | button.glass.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 562 | button.glassProminent.regular | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 563 | button.glassProminent.large | height | 30 | 30 | 0 | 0 | light/flat |
| 564 | button.glassProminent.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 565 | button.glassProminent.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 566 | button.glassProminent.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 567 | button.bordered.regular | height | 24 | 24 | 0 | 0 | light/flat |
| 568 | button.bordered.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 569 | button.bordered.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 570 | button.bordered.regular | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 571 | button.bordered.large | height | 28 | 28 | 0 | 0 | light/flat |
| 572 | button.bordered.large | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 573 | button.bordered.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 574 | button.bordered.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 575 | button.bordered.large | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 576 | button.bordered.extraLarge | height | 36 | 36 | 0 | 0 | light/flat |
| 577 | button.bordered.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 578 | button.bordered.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 579 | button.bordered.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 580 | button.bordered.extraLarge | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 581 | button.borderedProminent.regular | ink.left | 13 | 13 | 0 | 0 | light/flat |
| 582 | button.borderedProminent.regular | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 583 | button.borderedProminent.regular | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 584 | button.borderedProminent.regular | edge.bottom.rim | -0 | -0 | 0 | 0 | light/flat |
| 585 | button.borderedProminent.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 586 | button.borderedProminent.regular | edge.top.rim | -0 | -0 | 0 | 0 | light/flat |
| 587 | button.borderedProminent.large | ink.left | 15 | 15 | 0 | 0 | light/flat |
| 588 | button.borderedProminent.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 589 | button.borderedProminent.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 590 | button.borderedProminent.extraLarge | ink.left | 19 | 19 | 0 | 0 | light/flat |
| 591 | button.borderedProminent.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 592 | button.borderedProminent.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 593 | button.borderedProminent.extraLarge | edge.bottom.rim | -0 | 0 | -0 | 0 | light/flat |
| 594 | button.borderedProminent.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 595 | button.borderedProminent.extraLarge | edge.top.rim | -0 | 0 | -0 | 0 | light/flat |
| 596 | button.plain.regular | height | 11 | 11 | 0 | 0 | light/flat |
| 597 | button.plain.regular | ink.baseline | 4.5 | 4.5 | 0 | 0 | light/flat |
| 598 | button.plain.regular | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 599 | button.plain.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 600 | button.plain.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 601 | button.plain.large | height | 11 | 11 | 0 | 0 | light/flat |
| 602 | button.plain.large | ink.baseline | 4.5 | 4.5 | 0 | 0 | light/flat |
| 603 | button.plain.large | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 604 | button.plain.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 605 | button.plain.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 606 | button.plain.extraLarge | height | 11 | 11 | 0 | 0 | light/flat |
| 607 | button.plain.extraLarge | ink.baseline | 4.5 | 4.5 | 0 | 0 | light/flat |
| 608 | button.plain.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 609 | button.plain.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 610 | button.plain.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 611 | button.glass.destructive.large | height | 30 | 30 | 0 | 0 | light/flat |
| 612 | button.glass.destructive.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 613 | button.glass.disabled.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 614 | button.glass.disabled.large | height | 30 | 30 | 0 | 0 | light/flat |
| 615 | button.glass.disabled.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 616 | button.glass.disabled.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 617 | button.glass.disabled.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 618 | button.glassProminent.disabled.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 619 | button.glassProminent.disabled.large | height | 30 | 30 | 0 | 0 | light/flat |
| 620 | button.glassProminent.disabled.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 621 | button.glassProminent.disabled.extraLarge | height | 38 | 38 | 0 | 0 | light/flat |
| 622 | button.glassProminent.disabled.extraLarge | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 623 | button.plain.large | edge.top.outline | 0 | 0 | 0 | 0 | dark/picture |
| 624 | button.plain.extraLarge | edge.top.outline | 0 | 0 | 0 | 0 | dark/picture |
| 625 | stepper | height | 24 | 24 | 0 | 0 | light/flat |
| 626 | stepper | body.deltaE | (115, 115, 115) | (115, 115, 115) | 0 | 0 | light/flat |
| 627 | slider | width | 220 | 220 | 0 | 0 | light/flat |
| 628 | picker.segmented | height | 24 | 24 | 0 | 0 | light/flat |
| 629 | picker.segmented | width | 180 | 180 | 0 | 0 | light/flat |
| 630 | picker.segmented.disabled | height | 24 | 24 | 0 | 0 | light/flat |
| 631 | picker.segmented.disabled | width | 180 | 180 | 0 | 0 | light/flat |
| 632 | picker.menu | height | 24 | 24 | 0 | 0 | light/flat |
| 633 | picker.menu | ink.baseline | 7 | 7 | 0 | 0 | light/flat |
| 634 | picker.menu | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 635 | picker.menu | ink.height | 12 | 12 | 0 | 0 | light/flat |
| 636 | picker.menu | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 637 | picker.menu | width | 100 | 100 | 0 | 0 | light/flat |
| 638 | picker.menu | body.deltaE | (120, 120, 120) | (120, 120, 120) | 0 | 0 | light/flat |
| 639 | picker.menu.disabled | shadow.reach | 4 | 4 | 0 | 0 | light/flat |
| 640 | textfield.roundedBorder | height | 26 | 26 | 0 | 0 | light/flat |
| 641 | textfield.roundedBorder | ink.left | 7 | 7 | 0 | 0 | light/flat |
| 642 | textfield.roundedBorder | ink.width | 25 | 25 | 0 | 0 | light/flat |
| 643 | textfield.roundedBorder | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 644 | textfield.roundedBorder | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 645 | textfield.roundedBorder | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 646 | textfield.roundedBorder | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 647 | textfield.roundedBorder | width | 202 | 202 | 0 | 0 | light/flat |
| 648 | textfield.roundedBorder | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 649 | textfield.roundedBorder.placeholder | height | 26 | 26 | 0 | 0 | light/flat |
| 650 | textfield.roundedBorder.placeholder | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 651 | textfield.roundedBorder.placeholder | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 652 | textfield.roundedBorder.placeholder | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 653 | textfield.roundedBorder.placeholder | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 654 | textfield.roundedBorder.placeholder | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 655 | textfield.automatic | height | 26 | 26 | 0 | 0 | light/flat |
| 656 | textfield.automatic | ink.left | 7 | 7 | 0 | 0 | light/flat |
| 657 | textfield.automatic | ink.width | 25 | 25 | 0 | 0 | light/flat |
| 658 | textfield.automatic | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 659 | textfield.automatic | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 660 | textfield.automatic | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 661 | textfield.automatic | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 662 | textfield.automatic | width | 202 | 202 | 0 | 0 | light/flat |
| 663 | textfield.automatic | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 664 | searchfield | height | 26 | 26 | 0 | 0 | light/flat |
| 665 | searchfield | ink.left | 8 | 8 | 0 | 0 | light/flat |
| 666 | searchfield | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 667 | searchfield | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 668 | searchfield | width | 202 | 202 | 0 | 0 | light/flat |
| 669 | disclosure.closed | ink.width | 51 | 51 | 0 | 0 | light/flat |
| 670 | disclosure.closed | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 671 | disclosure.closed | width | 51 | 51 | 0 | 0 | light/flat |
| 672 | button.glass.cjk | height | 30 | 30 | 0 | 0 | light/flat |
| 673 | button.glass.cjk | ink.left | 16 | 16 | 0 | 0 | light/flat |
| 674 | textfield.cjk | height | 26 | 26 | 0 | 0 | light/flat |
| 675 | textfield.cjk | ink.left | 7 | 7 | 0 | 0 | light/flat |
| 676 | textfield.cjk | ink.width | 64 | 64 | 0 | 0 | light/flat |
| 677 | textfield.cjk | ink.baseline | 7 | 7 | 0 | 0 | light/flat |
| 678 | textfield.cjk | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 679 | textfield.cjk | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 680 | textfield.cjk | edge.bottom.rim | 0 | 0 | 0 | 0 | light/flat |
| 681 | textfield.cjk | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 682 | textfield.cjk | width | 202 | 202 | 0 | 0 | light/flat |
| 683 | textfield.cjk | body.deltaE | (237, 237, 237) | (237, 237, 237) | 0 | 0 | light/flat |
| 684 | picker.menu.disabled | ink.baseline | 7 | 7 | 0 | 0 | light/picture |
| 685 | glass.regular.rect | ink.width | 45 | 45 | 0 | 0 | light/flat |
| 686 | glass.regular.rect | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 687 | glass.clear.rect | height | 100 | 100 | 0 | 0 | light/flat |
| 688 | glass.clear.rect | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 689 | glass.clear.rect | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 690 | glass.clear.rect | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 691 | glass.regular.capsule | height | 46 | 46 | 0 | 0 | light/flat |
| 692 | glass.regular.capsule | ink.left | 57 | 57 | 0 | 0 | light/flat |
| 693 | glass.regular.capsule | ink.width | 48 | 48 | 0 | 0 | light/flat |
| 694 | glass.regular.capsule | width | 162 | 162 | 0 | 0 | light/flat |
| 695 | glass.clear.capsule | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 696 | glass.clear.capsule | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 697 | glass.clear.capsule | width | 162 | 162 | 0 | 0 | light/flat |
| 698 | glass.regular.circle | height | 66 | 66 | 0 | 0 | light/flat |
| 699 | glass.regular.circle | width | 66 | 66 | 0 | 0 | light/flat |
| 700 | sidebar | height | 720 | 720 | 0 | 0 | light/flat |
| 701 | sidebar | width | 220 | 220 | 0 | 0 | light/flat |
| 702 | toolbar.group | height | 52 | 52 | 0 | 0 | light/flat |
| 703 | toolbar.group | width | 460 | 460 | 0 | 0 | light/flat |
| 704 | sheet | height | 120 | 120 | 0 | 0 | light/flat/sheet |
| 705 | sheet | shadow.depth | 0 | 0 | 0 | 0 | light/flat/sheet |
| 706 | sheet | shadow.reach | 0 | 0 | 0 | 0 | light/flat/sheet |
| 707 | sheet | width | 360 | 360 | 0 | 0 | light/flat/sheet |
| 708 | alert | height | 122 | 122 | 0 | 0 | light/flat/alert |
| 709 | alert | shadow.reach | 0 | 0 | 0 | 0 | light/flat/alert |
| 710 | alert | width | 260 | 260 | 0 | 0 | light/flat/alert |
| 711 | menu | height | 141 | 141 | 0 | 0 | light/flat/menu |
| 712 | menu | scrim | 0 | 0 | 0 | 0 | light/flat/menu |
| 713 | menu | width | 173 | 173 | 0 | 0 | light/flat/menu |
| 714 | press.button.glass | height | 30 | 30 | 0 | 0 | light/flat |
| 715 | press.button.glass | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 716 | press.button.glassProminent | height | 30 | 30 | 0 | 0 | light/flat |
| 717 | press.button.glassProminent | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 718 | press.segmented | height | 24 | 24 | 0 | 0 | light/flat |
| 719 | press.segmented | width | 180 | 180 | 0 | 0 | light/flat |

## Per slot (flat backdrop)

| slot | theme | box N / W | radius N / W | ink h N / W | stroke N / W | body N / W (ΔE) | edge top rows 0–3 N / W | shadow N / W | opacity N / W |
|---|---|---|---|---|---|---|---|---|---|
| button.glass.mini | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.small | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.regular | light | 67×26 / 66×26 | 5.39 / 6 | 10 / 10 | 1.272 / 1.141 | (196, 196, 196) / (195, 195, 195) (0.31) | (-87, 23, 5, 2) / (-86, 21, 2, 0) | -1 / 0 | – / – |
| button.glass.large | light | 71×30 / 70×30 | 14.16 / 14.63 | 10 / 10 | 1.27 / 1.141 | (196, 196, 196) / (195, 195, 195) (0.23) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / 0 | – / – |
| button.glass.extraLarge | light | 79×38 / 78×38 | 17.8 / 17.8 | 10 / 10 | 1.266 / 1.141 | (196, 196, 196) / (195, 195, 195) (0.25) | (-86, 18, 6, 2) / (-86, 21, 2, -0) | -1 / 0 | – / – |
| button.glassProminent.mini | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glassProminent.small | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glassProminent.regular | light | 67×26 / 66×26 | 5.29 / 5.91 | 10 / 10 | 1.011 / 1.409 | (0, 119, 240) / (0, 122, 255) (2.13) | (-19, 27, 6, 3) / (3, -0, -0, -0) | -1 / 0 | – / – |
| button.glassProminent.large | light | 71×30 / 70×30 | 13.69 / 14.52 | 10 / 10 | 1.013 / 1.409 | (0, 118, 240) / (0, 122, 255) (2.26) | (-18, 26, 6, 4) / (3, -0, -0, -0) | -1 / 0 | – / – |
| button.glassProminent.extraLarge | light | 79×38 / 78×38 | 17.67 / 17.7 | 10 / 10 | 1.011 / 1.409 | (0, 118, 239) / (0, 122, 255) (2.37) | (-18, 25, 6, 4) / (3, 0, 0, 0) | -1 / 0 | – / – |
| button.bordered.mini | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.bordered.small | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.bordered.regular | light | 65×24 / 64×24 | 6.11 / 7.16 | 9 / 9 | 1.051 / 1.153 | (120, 120, 120) / (120, 120, 120) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.bordered.large | light | 69×28 / 68×28 | 14.48 / 14.32 | 9 / 9 | 1.051 / 1.153 | (120, 120, 120) / (120, 120, 120) (0) | (0, 0, 0, 0) / (-0, -0, -0, -0) | 0 / 0 | – / – |
| button.bordered.extraLarge | light | 77×36 / 76×36 | 18.69 / 17.83 | 9 / 9 | 1.051 / 1.153 | (120, 120, 120) / (120, 120, 120) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.mini | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.borderedProminent.small | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.borderedProminent.regular | light | 65×24 / 66×26 | 3.74 / 5.91 | 10 / 10 | 1.51 / 1.409 | (0, 122, 255) / (0, 122, 255) (0) | (-0, -0, -0, -0) / (3, -0, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.large | light | 69×28 / 70×30 | 12.02 / 14.52 | 10 / 10 | 1.51 / 1.409 | (0, 122, 255) / (0, 122, 255) (0) | (0, -0, -0, -0) / (3, -0, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | light | 77×36 / 78×38 | 16.01 / 17.7 | 10 / 10 | 1.51 / 1.409 | (0, 122, 255) / (0, 122, 255) (0) | (1, -0, -0, -0) / (3, 0, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.plain.small | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.plain.regular | light | 39×11 / 40×11 | – / – | 9 / 9 | 1.49 / 1.547 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.plain.large | light | 39×11 / 40×11 | – / – | 9 / 9 | 1.49 / 1.547 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.plain.extraLarge | light | 39×11 / 40×11 | – / – | 9 / 9 | 1.49 / 1.547 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.glass.destructive.mini | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.destructive.small | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.destructive.regular | light | 67×26 / 66×26 | 5.39 / 6 | 10 / 9 | 1.272 / 1.145 | (196, 196, 196) / (195, 195, 195) (0.31) | (-87, 23, 5, 2) / (-86, 21, 2, 0) | -1 / 0 | – / – |
| button.glass.destructive.large | light | 71×30 / 70×30 | 14.16 / 14.63 | 10 / 9 | 1.27 / 1.145 | (196, 196, 196) / (195, 195, 195) (0.22) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / 0 | – / – |
| button.glass.destructive.extraLarge | light | 79×38 / 78×38 | 17.8 / 17.8 | 10 / 9 | 1.266 / 1.145 | (196, 196, 196) / (195, 195, 195) (0.25) | (-86, 18, 6, 2) / (-86, 21, 2, -0) | -1 / 0 | – / – |
| button.glass.disabled.mini | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.disabled.small | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.disabled.regular | light | 67×26 / 66×26 | 5.39 / 6 | 9 / 9 | 1.086 / 1.135 | (196, 196, 196) / (195, 195, 195) (0.3) | (-87, 23, 5, 2) / (-86, 21, 2, 0) | -1 / 0 | 0.896 / 0.915 |
| button.glass.disabled.large | light | 71×30 / 70×30 | 14.16 / 14.63 | 9 / 9 | 1.088 / 1.135 | (196, 196, 196) / (195, 195, 195) (0.22) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / 0 | 0.908 / 0.924 |
| button.glass.disabled.extraLarge | light | 79×38 / 78×38 | 17.8 / 17.8 | 9 / 9 | 1.071 / 1.135 | (196, 196, 196) / (195, 195, 195) (0.25) | (-86, 18, 6, 2) / (-86, 21, 2, -0) | -1 / 0 | 0.935 / 0.947 |
| button.glassProminent.disabled.mini | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glassProminent.disabled.small | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glassProminent.disabled.regular | light | 67×26 / 66×26 | 5.39 / 6 | 9 / 9 | 1.086 / 1.135 | (196, 196, 196) / (195, 195, 195) (0.3) | (-87, 23, 5, 2) / (-86, 21, 2, 0) | -1 / 0 | 0.466 / 0.497 |
| button.glassProminent.disabled.large | light | 71×30 / 70×30 | 14.16 / 14.63 | 9 / 9 | 1.088 / 1.135 | (196, 196, 196) / (195, 195, 195) (0.22) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / 0 | 0.465 / 0.493 |
| button.glassProminent.disabled.extraLarge | light | 79×38 / 78×38 | 17.8 / 17.8 | 9 / 9 | 1.071 / 1.135 | (196, 196, 196) / (195, 195, 195) (0.25) | (-86, 18, 6, 2) / (-86, 21, 2, -0) | -1 / 0 | 0.48 / 0.502 |
| button.glass.mini | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.small | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.regular | dark | 67×26 / 66×24 | 7.93 / 4.03 | 10 / 10 | 1.318 / 1.288 | (137, 137, 137) / (138, 138, 138) (0.21) | (0, 30, 7, 4) / (30, 6, 4, 3) | -1 / 0 | – / – |
| button.glass.large | dark | 71×28 / 70×28 | 12.49 / 12.77 | 10 / 10 | 1.319 / 1.288 | (137, 137, 137) / (138, 138, 138) (0.19) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / 0 | – / – |
| button.glass.extraLarge | dark | 79×36 / 78×36 | 16.3 / 15.9 | 10 / 10 | 1.319 / 1.288 | (137, 137, 137) / (138, 138, 138) (0.33) | (28, 8, 5, 2) / (30, 6, 4, 3) | -1 / 0 | – / – |
| button.glassProminent.mini | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glassProminent.small | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glassProminent.regular | dark | 67×26 / 66×24 | 7.93 / 3.74 | 10 / 10 | 1.242 / 1.288 | (0, 142, 255) / (0, 136, 255) (2.02) | (0, 24, 5, 2) / (-0, -0, -0, -0) | -1 / 0 | – / – |
| button.glassProminent.large | dark | 71×28 / 70×28 | 12.21 / 12.59 | 10 / 10 | 1.241 / 1.288 | (0, 142, 255) / (0, 136, 254) (2.07) | (24, 5, 3, 2) / (0, 0, 0, 0) | -1 / 0 | – / – |
| button.glassProminent.extraLarge | dark | 79×36 / 78×36 | 16.23 / 15.72 | 10 / 10 | 1.241 / 1.288 | (0, 141, 255) / (0, 136, 255) (1.82) | (23, 6, 3, 2) / (0, 0, 0, 0) | -1 / 0 | – / – |
| button.bordered.mini | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.bordered.small | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.bordered.regular | dark | 65×24 / 64×24 | 6.11 / 6.11 | 10 / 10 | 1.311 / 1.286 | (139, 139, 139) / (139, 139, 139) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.bordered.large | dark | 69×28 / 68×28 | 14.48 / 13.99 | 10 / 10 | 1.311 / 1.286 | (139, 139, 139) / (139, 139, 139) (0) | (-0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.bordered.extraLarge | dark | 77×36 / 76×36 | 18.19 / 17.13 | 10 / 10 | 1.311 / 1.286 | (139, 139, 139) / (139, 139, 139) (0) | (-1, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.mini | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.borderedProminent.small | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.borderedProminent.regular | dark | 65×24 / 66×24 | 3.74 / 3.74 | 10 / 10 | 1.51 / 1.288 | (0, 122, 255) / (0, 136, 255) (5.04) | (-0, -0, -0, -0) / (-0, -0, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.large | dark | 69×28 / 70×28 | 12.02 / 12.59 | 10 / 10 | 1.51 / 1.288 | (0, 122, 255) / (0, 136, 255) (5) | (0, -0, -0, -0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | dark | 77×36 / 78×36 | 16.01 / 15.72 | 10 / 10 | 1.51 / 1.288 | (0, 122, 255) / (0, 136, 255) (5.04) | (1, -0, -0, -0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.plain.small | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.plain.regular | dark | 39×11 / 40×11 | – / – | 10 / 10 | 1.822 / 2.62 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.plain.large | dark | 39×11 / 40×11 | – / – | 10 / 10 | 1.822 / 2.62 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.plain.extraLarge | dark | 39×11 / 40×11 | – / – | 10 / 10 | 1.822 / 2.62 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.glass.destructive.mini | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.destructive.small | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.destructive.regular | dark | 67×26 / 66×24 | 7.93 / 4.03 | 10 / 9 | 1.318 / 1.126 | (137, 137, 137) / (138, 138, 138) (0.21) | (0, 30, 7, 4) / (30, 6, 4, 3) | -1 / 0 | – / – |
| button.glass.destructive.large | dark | 71×28 / 70×28 | 12.49 / 12.77 | 10 / 9 | 1.319 / 1.126 | (137, 137, 137) / (138, 138, 138) (0.19) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / 0 | – / – |
| button.glass.destructive.extraLarge | dark | 79×36 / 78×36 | 16.3 / 15.9 | 10 / 9 | 1.319 / 1.126 | (137, 137, 137) / (138, 138, 138) (0.34) | (28, 8, 5, 2) / (30, 6, 4, 3) | -1 / 0 | – / – |
| button.glass.disabled.mini | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.disabled.small | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glass.disabled.regular | dark | 67×26 / 66×24 | 7.93 / 4.03 | 9 / 9 | 1.124 / 1.209 | (138, 138, 138) / (138, 138, 138) (0.17) | (0, 29, 6, 3) / (30, 6, 4, 3) | -1 / 0 | 0.72 / 0.734 |
| button.glass.disabled.large | dark | 71×28 / 70×28 | 12.49 / 12.77 | 9 / 9 | 1.118 / 1.209 | (137, 137, 137) / (138, 138, 138) (0.2) | (29, 7, 4, 1) / (30, 6, 4, 3) | -1 / 0 | 0.731 / 0.746 |
| button.glass.disabled.extraLarge | dark | 79×36 / 78×36 | 16.3 / 15.9 | 9 / 9 | 1.159 / 1.209 | (137, 137, 137) / (138, 138, 138) (0.33) | (28, 7, 4, 2) / (30, 6, 4, 3) | -1 / 0 | 0.776 / 0.789 |
| button.glassProminent.disabled.mini | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glassProminent.disabled.small | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| button.glassProminent.disabled.regular | dark | 67×26 / 66×24 | 7.93 / 4.03 | 9 / 9 | 1.124 / 1.209 | (138, 138, 138) / (138, 138, 138) (0.17) | (0, 29, 6, 3) / (30, 6, 4, 3) | -1 / 0 | 0.145 / 0.153 |
| button.glassProminent.disabled.large | dark | 71×28 / 70×28 | 12.49 / 12.77 | 9 / 9 | 1.118 / 1.209 | (137, 137, 137) / (138, 138, 138) (0.2) | (29, 7, 4, 1) / (30, 6, 4, 3) | -1 / 0 | 0.132 / 0.141 |
| button.glassProminent.disabled.extraLarge | dark | 79×36 / 78×36 | 16.3 / 15.9 | 9 / 9 | 1.159 / 1.209 | (137, 137, 137) / (138, 138, 138) (0.33) | (28, 7, 4, 2) / (30, 6, 4, 3) | -1 / 0 | 0.118 / 0.126 |
| toggle.switch.off | light | 54×25 / 54×24 | 12.15 / 11.16 | 17 / 16 | 6.212 / 6.264 | (255, 255, 255) / (255, 255, 255) (0) | (-140, -141, -75, -59) / (-143, -144, -75, -62) | -3.4 / -1.8 | – / – |
| toggle.switch.on | light | 54×25 / 54×24 | 11.52 / 10.35 | 17 / 16 | 5.978 / 6.299 | (255, 255, 255) / (255, 255, 255) (0) | (-153, -154, -81, -64) / (-149, -151, -78, -65) | -3.5 / -1.8 | – / – |
| toggle.switch.disabled | light | 54×25 / 54×24 | 11.47 / 10.68 | 17 / 16 | 6.192 / 6.299 | (255, 255, 255) / (179, 179, 179) (17.53) | (-143, -144, -76, -60) / (-60, -60, -31, -26) | -3.5 / -0.5 | 0.812 / 0.4 |
| toggle.checkbox.off | light | 59×16 / 58×14 | – / – | 10 / 14 | 1.018 / 2.223 | – | (0, 0, -0, -18) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.on | light | 59×16 / 58×14 | – / – | 16 / 14 | 2.086 / 2.639 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.disabled | light | 59×16 / 58×14 | – / – | – / 14 | – / 2.157 | (108, 108, 108) / (96, 96, 96) (4.74) | (0, 0, 8, 4) / (0, 0, 13, -7) | 0 / 0 | 0.153 / 0.404 |
| stepper | light | 20×24 / 20×24 | 6.11 / 7.16 | 18 / 17 | 1.128 / 1.092 | (115, 115, 115) / (115, 115, 115) (0) | (4, 4, 4, -4) / (4, 4, 4, -2) | 0 / 0 | – / – |
| stepper.labelled | light | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| slider | light | 220×19 / 220×21 | – / – | 16 / 20 | 6.946 / 7.779 | (117, 117, 117) / (116, 116, 116) (0.38) | (104, 116, 121, 132) / (103, 120, 129, 131) | -0.8 / -0.7 | – / – |
| slider.disabled | light | 220×18 / 220×21 | – / – | 16 / 20 | 8.591 / 9.887 | (115, 115, 115) / (114, 114, 114) (0.36) | (106, 118, 123, 134) / (105, 122, 131, 132) | -0.8 / -0.7 | 0.593 / 0.627 |
| picker.segmented | light | 180×24 / 180×24 | 6.11 / 7.32 | 16 / 16 | 4.853 / 4.922 | (120, 120, 120) / (122, 123, 125) (1.66) | (-10, -10, -10, -11) / (-10, -11, -11, -11) | 0 / 0 | – / – |
| picker.segmented.disabled | light | 180×24 / 180×24 | 6.11 / 7.32 | 16 / 16 | 12.578 / 11.02 | (117, 117, 117) / (118, 119, 121) (1.41) | (-1, -2, -2, -2) / (0, -0, -0, -1) | 0 / 0 | 0.672 / 0.483 |
| picker.menu | light | 100×24 / 100×24 | 6.11 / 7.48 | 12 / 12 | 0.993 / 1.047 | (120, 120, 120) / (120, 120, 120) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| picker.menu.disabled | light | 79×13 / 77×13 | – / – | – / 9 | – / 1.43 | (108, 108, 108) / (101, 101, 101) (2.82) | (10, -2, -4, -3) / (10, -1, -9, -6) | -5 / -3 | 0.658 / 0.692 |
| textfield.roundedBorder | light | 202×26 / 202×26 | 7.78 / 7.85 | 10 / 10 | 1.023 / 1.012 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | light | 202×26 / 202×26 | 7.78 / 7.85 | 10 / 10 | 1.044 / 1.028 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | light | 202×26 / 202×26 | 7.78 / 7.85 | 10 / 10 | 1.023 / 1.012 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| searchfield | light | 202×26 / 202×26 | 13.48 / 13.52 | 13 / 12 | 0.999 / 1.012 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| disclosure.closed | light | 51×11 / 51×11 | – / – | 10 / 10 | 1.457 / 1.394 | – | (-24, -76, -48, -62) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| disclosure.open | light | 127×31 / 126×31 | – / – | 30 / 30 | 1.307 / 1.303 | – | (-45, -59, -68, -72) / (-52, -64, -68, -83) | 0 / 0 | – / – |
| button.glass.cjk | light | 82×30 / 80×30 | 14.16 / 14.24 | 13 / 12 | 1.282 / 1.202 | (196, 196, 196) / (195, 195, 195) (0.25) | (-87, 22, 5, 2) / (-86, 21, 2, -0) | -1 / 0 | – / – |
| textfield.cjk | light | 202×26 / 202×26 | 7.78 / 7.85 | 13 / 13 | 1.061 / 1.038 | (237, 237, 237) / (237, 237, 237) (0) | (-118, 0, 0, 0) / (-118, 0, 0, 0) | 0 / 0 | – / – |
| label.cjk | light | 108×14 / 108×14 | – / – | 13 / 14 | 1.316 / 1.242 | – | (0, -3, -30, -26) / (0, -8, -35, -37) | 0 / 0 | – / – |
| toggle.switch.off | dark | 53×25 / 54×24 | 13.32 / 11.11 | 17 / 16 | 7.851 / 6.197 | (239, 239, 239) / (240, 240, 240) (0.21) | (-101, -102, -53, -43) / (-90, -91, -47, -39) | -3.9 / -1.8 | – / – |
| toggle.switch.on | dark | 54×25 / 54×24 | 11.52 / 10.35 | 17 / 16 | 6.145 / 6.299 | (226, 237, 255) / (219, 238, 255) (3.38) | (-126, -126, -64, -52) / (-120, -121, -62, -52) | -3.9 / -1.8 | – / – |
| toggle.switch.disabled | dark | 54×25 / 54×24 | 11.52 / 10.68 | 17 / 16 | 6.206 / 6.302 | (230, 238, 250) / (165, 172, 179) (16.29) | (-117, -118, -60, -49) / (-48, -48, -25, -21) | -3.9 / -0.5 | 0.832 / 0.4 |
| toggle.checkbox.off | dark | 60×16 / 58×14 | – / – | 10 / 14 | 1.29 / 2.172 | – | (0, 0, 0, 38) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.on | dark | 60×16 / 58×14 | – / – | 16 / 14 | 2.964 / 2.631 | – | (0, 0, -3, 48) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.disabled | dark | 59×16 / 58×14 | – / – | – / 14 | – / 2.524 | – | (0, 0, -9, -0) / (0, 0, 10, 24) | 0 / 0 | 0.179 / 0.403 |
| stepper | dark | 20×24 / 20×24 | 6.11 / 6.11 | 18 / 17 | 1.181 / 1.084 | (143, 143, 143) / (143, 143, 143) (0) | (-5, -4, -4, 5) / (-4, -4, -4, 2) | 0 / 0 | – / – |
| stepper.labelled | dark | – / – | – / – | – / – | – / – | – | – / – | – / – | – / – |
| slider | dark | 220×19 / 220×23 | – / – | 16 / 20 | 6.456 / 6.118 | (141, 141, 141) / (141, 141, 141) (0.06) | (71, 90, 93, 92) / (-19, 67, 76, 83) | -1 / -0.1 | – / – |
| slider.disabled | dark | 220×19 / 220×23 | – / – | 16 / 20 | 8.659 / 8.837 | (142, 142, 142) / (142, 142, 142) (0.01) | (69, 89, 91, 90) / (-20, 66, 75, 82) | -1 / -0.1 | 0.551 / 0.598 |
| picker.segmented | dark | 180×24 / 180×24 | 6.11 / 6.11 | 16 / 16 | 5.169 / 4.994 | (139, 139, 139) / (137, 137, 137) (0.71) | (-15, -16, -17, -17) / (-12, -13, -14, -14) | 0 / 0 | – / – |
| picker.segmented.disabled | dark | 180×24 / 180×24 | 6.11 / 6.11 | 16 / 16 | 12.851 / 5.107 | (139, 139, 139) / (138, 138, 138) (0.65) | (-11, -12, -12, -12) / (-6, -6, -6, -6) | 0 / 0 | 0.744 / 0.508 |
| picker.menu | dark | 100×24 / 100×24 | 6.11 / 6.83 | 12 / 12 | 1.248 / 1.243 | (139, 139, 139) / (139, 139, 139) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| picker.menu.disabled | dark | 79×14 / 77×13 | – / – | – / 11 | – / 1.64 | (151, 151, 151) / (157, 157, 157) (2.14) | (-16, -6, 6, -3) / (-5, 5, 12, 10) | 0 / 0 | 0.571 / 0.666 |
| textfield.roundedBorder | dark | 202×26 / 202×26 | 9.16 / 9.35 | 10 / 10 | 1.264 / 1.207 | (40, 40, 40) / (40, 40, 40) (0) | (95, 0, 0, 0) / (95, 0, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | dark | 202×26 / 202×26 | 9.16 / 9.35 | 10 / 10 | 1.358 / 1.284 | (40, 40, 40) / (40, 40, 40) (0) | (95, 0, 0, 0) / (95, 0, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | dark | 202×26 / 202×26 | 9.16 / 9.35 | 10 / 10 | 1.264 / 1.207 | (40, 40, 40) / (40, 40, 40) (0) | (95, 0, 0, 0) / (95, 0, 0, 0) | 0 / 0 | – / – |
| searchfield | dark | 202×26 / 202×26 | 14.64 / 14.84 | 13 / 12 | 1.215 / 1.159 | (40, 40, 40) / (40, 40, 40) (0.01) | (95, -0, -0, -0) / (95, -0, -0, -0) | 0 / 0 | – / – |
| disclosure.closed | dark | 51×11 / 51×11 | – / – | 10 / 10 | 1.862 / 2.321 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| disclosure.open | dark | 127×31 / 126×31 | – / – | 30 / 30 | 1.806 / 1.945 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.glass.cjk | dark | 82×28 / 82×28 | 12.58 / 12.77 | 12 / 13 | 1.368 / 1.313 | (138, 138, 138) / (138, 138, 138) (0.15) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / 0 | – / – |
| textfield.cjk | dark | 202×26 / 202×26 | 9.16 / 9.35 | 13 / 13 | 1.376 / 1.29 | (40, 40, 40) / (40, 40, 40) (0) | (95, 0, 0, 0) / (95, 0, 0, 0) | 0 / 0 | – / – |
| label.cjk | dark | 108×14 / 108×14 | – / – | 14 / 14 | 1.641 / 1.779 | – | (8, 61, 67, 46) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| glass.regular.rect | light | 242×102 / 240×100 | 15.93 / 17.07 | 13 / 13 | 1.223 / 1.036 | (200, 200, 199) / (137, 137, 137) (18.39) | (-92, 20, 4, 1) / (59, 12, 1, 0) | -5 / 0 | – / – |
| glass.clear.rect | light | 242×100 / 240×100 | 15.11 / 17.07 | 10 / 10 | 1.293 / 1.018 | (155, 155, 155) / (137, 137, 137) (6.01) | (95, 21, 13, 8) / (59, 12, 1, 0) | 0 / 0 | – / – |
| glass.regular.capsule | light | 162×46 / 162×46 | 21.8 / 22.54 | 13 / 13 | 1.188 / 0.993 | (196, 196, 196) / (195, 195, 195) (0.38) | (-87, 22, 5, 2) / (-86, 21, 2, 0) | -1 / 0 | – / – |
| glass.clear.capsule | light | 162×44 / 162×46 | 20.36 / 22.54 | 13 / 13 | 1.333 / 0.993 | (155, 155, 155) / (195, 195, 195) (11.23) | (95, 21, 13, 8) / (-86, 21, 2, 0) | 0 / 0 | – / – |
| glass.container.fusion | light | 136×66 / 134×64 | 31.58 / 33.02 | 44 / – | 1.647 / – | (197, 197, 196) / (137, 137, 137) (17.59) | (-82, -34, -17, -12) / (21, 15, 4, 2) | -0.6 / 0 | – / – |
| glass.regular.circle | light | 66×66 / 66×66 | 31.54 / 32.49 | – / – | – / – | (197, 197, 197) / (195, 195, 195) (0.48) | (-83, -29, -15, -12) / (-81, -55, -25, -18) | -1.1 / 0 | – / – |
| form.grouped | light | 323×123 / 323×123 | – / – | 122 / 122 | 1.583 / 1.568 | (118, 118, 118) / (119, 119, 119) (0.1) | (0, 0, 0, 0) / (0, 0, 0, 0) | -4 / -4 | – / – |
| glass.regular.rect | dark | 242×106 / 240×100 | 19.49 / 15.86 | 13 / 13 | 1.315 / 1.301 | (125, 125, 125) / (112, 112, 112) (5.16) | (0, 30, 6, 4) / (39, 6, 1, 0) | -5 / 0 | – / – |
| glass.clear.rect | dark | 242×100 / 240×100 | 15.11 / 15.86 | 10 / 10 | 1.287 / 1.201 | (155, 155, 155) / (112, 112, 112) (15.71) | (95, 21, 13, 8) / (39, 6, 1, 0) | 0 / 0 | – / – |
| glass.regular.capsule | dark | 162×44 / 162×44 | 20.81 / 20.76 | 12 / 13 | 1.312 / 1.227 | (137, 137, 137) / (138, 138, 138) (0.24) | (31, 8, 5, 2) / (30, 6, 4, 3) | -1 / 0 | – / – |
| glass.clear.capsule | dark | 162×44 / 162×44 | 20.36 / 20.76 | 12 / 13 | 1.303 / 1.227 | (155, 155, 155) / (138, 138, 138) (5.7) | (95, 21, 13, 8) / (30, 6, 4, 3) | 0 / 0 | – / – |
| glass.container.fusion | dark | 136×64 / 134×64 | 30.34 / 31.87 | – / – | – / – | (137, 137, 137) / (112, 112, 112) (9.85) | (14, 10, 5, 3) / (30, 9, 4, 2) | -0.6 / 0 | – / – |
| glass.regular.circle | dark | 66×64 / 66×64 | 30.37 / 31.02 | – / – | – / – | (138, 138, 138) / (138, 138, 138) (0.16) | (16, 10, 5, 3) / (-14, 1, 0, -1) | -1 / 0 | – / – |
| form.grouped | dark | 320×124 / 320×123 | – / – | 122 / 122 | 1.801 / 1.74 | (139, 139, 139) / (139, 139, 139) (0.05) | (0, 0, 0, 0) / (0, 0, 0, 0) | 4 / 4 | – / – |
| sidebar | light | 220×720 / 220×720 | 0 / 0 | 151 / 149 | 6.71 / 7.38 | (198, 198, 198) / (197, 197, 197) (0.25) | (-0, -0, -0, -0) / (0, 0, 0, 0) | – / – | – / – |
| toolbar.group | light | 460×52 / 460×52 | 0 / 0 | 19 / 36 | 1.074 / 1.194 | (242, 242, 242) / (242, 242, 242) (0.09) | (-7, -7, -7, -7) / (-7, -7, -7, -7) | – / – | – / – |
| sheet (sheet) | light | 360×120 / 360×120 | 15.79 / 15.34 | 77 / 77 | 1.578 / 1.841 | (254, 254, 254) / (254, 254, 254) (0) | (-22, 1, 1, 1) / (-22, 1, 1, 1) | 0 / 0 | – / – |
| alert (alert) | light | 260×122 / 260×122 | 27.6 / 27.48 | 79 / 79 | 3.886 / 3.668 | (214, 214, 214) / (213, 213, 213) (0.16) | (19, 5, 2, 2) / (21, 6, 5, 2) | 0 / 0 | – / – |
| menu (menu) | light | 173×141 / 173×141 | 12.77 / 12.82 | 85 / 85 | 2.535 / 2.457 | (203, 203, 203) / (204, 204, 204) (0.24) | (20, 4, 2, 0) / (24, 0, 0, 0) | 0 / -16 | – / – |
| sidebar | dark | 220×720 / 220×720 | 0 / 0 | 164 / 149 | 8.07 / 8.882 | (82, 82, 83) / (81, 81, 81) (0.76) | (-0, -0, -0, -0) / (0, 0, 0, 0) | – / – | – / – |
| toolbar.group | dark | 460×52 / 460×52 | 0 / 0 | 28 / 20 | 1.706 / 1.137 | (90, 90, 92) / (90, 90, 90) (1.04) | (-32, -32, -32, -32) / (-32, -32, -32, -32) | – / – | – / – |
| sheet (sheet) | dark | 360×120 / 360×120 | 17.13 / 16.08 | 77 / 77 | 2.051 / 2.154 | (32, 30, 30) / (32, 30, 30) (0.05) | (19, -1, -1, -1) / (18, -1, -1, -1) | 0 / 0 | – / – |
| alert (alert) | dark | 260×122 / 260×122 | 28.31 / 28.25 | 79 / 79 | 4.586 / 4.128 | (90, 90, 90) / (90, 90, 90) (0.05) | (32, 5, 1, -0) / (30, 2, -0, -2) | 0 / 0 | – / – |
| menu (menu) | dark | 173×141 / 173×141 | – / – | 124 / 124 | 1.799 / 1.634 | (150, 150, 150) / (164, 164, 164) (4.31) | (4, 0, 0, 0) / (1, 0, 0, 0) | 0 / -17 | – / – |
| press.button.glass | light | 71×30 / 70×30 | 14.16 / 14.63 | 10 / 10 | 1.27 / 1.141 | (196, 196, 196) / (195, 195, 195) (0.23) | (-86, 21, 5, 2) / (-86, 21, 2, -0) | -1 / 0 | – / – |
| press.button.glassProminent | light | 71×30 / 70×30 | 13.69 / 14.52 | 10 / 10 | 1.013 / 1.409 | (0, 118, 240) / (0, 122, 255) (2.26) | (-18, 26, 6, 4) / (3, -0, -0, -0) | -1 / 0 | – / – |
| press.toggle.switch | light | 54×25 / 54×24 | 11.42 / 10.35 | 17 / 16 | 5.977 / 6.298 | (255, 255, 255) / (255, 255, 255) (0) | (-153, -154, -82, -64) / (-149, -151, -78, -65) | -3.6 / -1.8 | – / – |
| press.slider | light | 220×18 / 220×21 | – / – | 16 / 20 | 6.945 / 7.779 | (117, 117, 117) / (116, 116, 116) (0.38) | (104, 117, 121, 132) / (103, 120, 129, 131) | -0.8 / -0.7 | – / – |
| press.segmented | light | 180×24 / 180×24 | 6.11 / 7.32 | 16 / 16 | 4.853 / 4.922 | (120, 120, 120) / (122, 123, 125) (1.66) | (-10, -10, -10, -11) / (-10, -11, -11, -11) | 0 / 0 | – / – |
| press.button.glass (press.button.glass) | light | 71×30 / 70×30 | 14.8 / 14.6 | 10 / 10 | 1.319 / 1.136 | (177, 177, 177) / (175, 175, 175) (0.51) | (-67, 24, 7, 3) / (-66, 22, 2, -0) | -1 / 0 | – / – |
| press.button.glassProminent (press.button.glassProminent) | light | 71×30 / 70×30 | 13.69 / 14.52 | 10 / 10 | 1.044 / 1.406 | (0, 96, 222) / (0, 109, 229) (4.55) | (-1, 30, 7, 4) / (14, 11, -0, -0) | -1 / 0 | – / – |
| press.toggle.switch (press.toggle.switch) | light | 54×25 / 54×24 | 11.42 / 10.35 | 17 / 16 | 5.977 / 6.318 | (255, 255, 255) / (128, 189, 255) (26.28) | (-153, -154, -82, -64) / (-75, -76, -25, -31) | -3.6 / -1.8 | – / – |
| press.slider (drag.slider) | light | 220×31 / 220×39 | – / – | 12 / 33 | 5.525 / 4.807 | (117, 117, 117) / (115, 115, 115) (0.81) | (-19, -1, 22, 17) / (96, 24, 14, 10) | -0.8 / -0.9 | – / – |
| press.segmented (press.segmented) | light | 180×24 / 180×24 | 5.47 / 7.32 | 16 / 16 | 5.028 / 3.326 | (112, 112, 112) / (122, 123, 125) (4.46) | (-4, -5, -5, -6) / (18, -2, -4, -4) | 0 / 0 | – / – |
| press.button.glass | dark | 71×28 / 70×28 | 12.49 / 12.77 | 10 / 10 | 1.319 / 1.288 | (137, 137, 137) / (138, 138, 138) (0.19) | (30, 8, 5, 2) / (30, 6, 4, 3) | -1 / 0 | – / – |
| press.button.glassProminent | dark | 71×28 / 70×28 | 12.21 / 12.59 | 10 / 10 | 1.241 / 1.288 | (0, 142, 255) / (0, 136, 254) (2.07) | (24, 5, 3, 2) / (0, 0, 0, 0) | -1 / 0 | – / – |
| press.toggle.switch | dark | 54×25 / 54×24 | 11.52 / 10.35 | 17 / 16 | 6.145 / 6.299 | (226, 237, 255) / (219, 238, 255) (3.38) | (-126, -126, -64, -52) / (-120, -121, -62, -52) | -3.9 / -1.8 | – / – |
| press.slider | dark | 220×19 / 220×23 | – / – | 16 / 20 | 6.456 / 6.118 | (141, 141, 141) / (141, 141, 141) (0.06) | (71, 90, 93, 92) / (-19, 67, 76, 83) | -1 / -0.1 | – / – |
| press.segmented | dark | 180×24 / 180×24 | 6.11 / 6.11 | 16 / 16 | 5.169 / 4.994 | (139, 139, 139) / (137, 137, 137) (0.71) | (-15, -16, -17, -17) / (-12, -13, -14, -14) | 0 / 0 | – / – |
| press.button.glass (press.button.glass) | dark | 71×28 / 70×28 | 13.13 / 12.77 | 10 / 10 | 1.309 / 1.285 | (157, 157, 157) / (158, 158, 158) (0.28) | (27, 6, 4, 1) / (30, 5, 3, 2) | -1 / 0 | – / – |
| press.button.glassProminent (press.button.glassProminent) | dark | 71×28 / 70×28 | 12.21 / 12.59 | 10 / 10 | 1.271 / 1.286 | (0, 162, 255) / (43, 156, 254) (2.98) | (22, 5, 3, 2) / (9, 0, 0, 0) | -1 / 0 | – / – |
| press.toggle.switch (press.toggle.switch) | dark | 54×25 / 54×24 | 11.52 / 10.35 | 17 / 16 | 6.145 / 6.332 | (226, 237, 255) / (128, 196, 255) (17.87) | (-126, -126, -64, -52) / (-70, -72, -27, -30) | -3.9 / -1.8 | – / – |
| press.slider (drag.slider) | dark | 220×33 / 220×46 | – / – | 16 / 33 | 4.728 / 4.597 | (141, 141, 141) / (141, 141, 141) (0.11) | (-30, -12, 10, 6) / (-9, -10, -12, 31) | -0.8 / -1 | – / – |
| press.segmented (press.segmented) | dark | 180×24 / 180×24 | 5.47 / 6.11 | 16 / 16 | 5.243 / 3.205 | (148, 148, 148) / (137, 137, 137) (3.69) | (-22, -22, -23, -23) / (8, -5, -6, -6) | 0 / 0 | – / – |
