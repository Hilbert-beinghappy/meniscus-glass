# macOS native A/B

Version 27.0 (Build 26A425), scale 1 (lengths in pixels); system accent sRGB (0, 122, 255). Native − web; severity is |delta| over the tolerance below. Colour (body ΔE2000) is read over the flat backdrop only.

Noise floor: native capture vs backdrop where no control lies, after converting from the display profile to sRGB: max 2, p99 1 levels; web max 0.

Tolerances: width 1, height 1, radius 1, ink.height 0.5, ink.width 2, ink.left 1, ink.baseline 0.5, ink.stroke 0.15, ink.colour 3, body.deltaE 2, edge.top.outline 6, edge.top.rim 4, edge.bottom.outline 6, edge.bottom.rim 4, shadow.depth 2, shadow.reach 2, opacity 0.05, scrim 3.

## Ranked (worst theme and backdrop per slot and metric)

| # | slot | metric | native | web | native − web | severity | where |
|---|---|---|---|---|---|---|---|
| 1 | slider.disabled | width | 220 | 83 | 137 | 137 | light/flat |
| 2 | slider | width | 220 | 84 | 136 | 136 | light/flat |
| 3 | press.slider | width | 220 | 84 | 136 | 136 | light/flat |
| 4 | press.slider [drag.slider] | width | 220 | 144 | 76 | 76 | light/flat/drag.slider |
| 5 | form.grouped | height | 123 | 190 | -67 | 67 | light/flat |
| 6 | form.grouped | width | 320 | 380 | -60 | 60 | dark/flat |
| 7 | menu | width | 173 | 113 | 60 | 60 | light/flat/menu |
| 8 | stepper | width | 18 | 73 | -55 | 55 | dark/picture |
| 9 | button.plain.extraLarge | width | 39 | 80 | -41 | 41 | light/flat |
| 10 | disclosure.open | width | 127 | 92 | 35 | 35 | light/flat |
| 11 | disclosure.open | ink.left | 39 | 4 | 35 | 35 | dark/picture |
| 12 | alert | scrim | -104.5 | 0 | -104.5 | 34.83 | dark/picture/alert |
| 13 | sheet | scrim | -104.1 | 0 | -104.1 | 34.7 | dark/picture/sheet |
| 14 | button.borderedProminent.large | ink.colour | (253, 254, 255) | (0, 0, 0) | 99.43 | 33.14 | light/flat |
| 15 | button.borderedProminent.extraLarge | ink.colour | (253, 254, 255) | (0, 0, 0) | 99.43 | 33.14 | light/flat |
| 16 | button.borderedProminent.regular | ink.colour | (253, 254, 255) | (1, 1, 1) | 99.18 | 33.06 | light/flat |
| 17 | press.button.glassProminent | ink.colour | (230, 255, 255) | (0, 0, 0) | 98.49 | 32.83 | light/picture |
| 18 | button.glassProminent.large | ink.colour | (229, 255, 255) | (0, 0, 0) | 98.45 | 32.82 | light/flat |
| 19 | button.glassProminent.extraLarge | ink.colour | (229, 255, 255) | (0, 0, 0) | 98.45 | 32.82 | light/flat |
| 20 | button.glassProminent.regular | ink.colour | (229, 255, 255) | (1, 1, 1) | 98.25 | 32.75 | light/flat |
| 21 | button.plain.large | width | 39 | 69 | -30 | 30 | light/flat |
| 22 | textfield.roundedBorder.placeholder | width | 200 | 228 | -28 | 28 | dark/picture |
| 23 | textfield.roundedBorder | width | 201 | 228 | -27 | 27 | dark/picture |
| 24 | button.plain.extraLarge | height | 10 | 36 | -26 | 26 | dark/picture |
| 25 | textfield.automatic | width | 202 | 228 | -26 | 26 | light/flat |
| 26 | searchfield | width | 202 | 228 | -26 | 26 | light/flat |
| 27 | textfield.cjk | width | 202 | 228 | -26 | 26 | light/flat |
| 28 | glass.regular.rect | edge.bottom.outline | -95.5 | 59 | -154.5 | 25.75 | light/flat |
| 29 | glass.regular.rect | edge.top.outline | -92 | 59 | -151 | 25.17 | light/flat |
| 30 | button.glass.disabled.regular | edge.bottom.outline | -88 | 60.2 | -148.2 | 24.7 | light/flat |
| 31 | glass.regular.capsule | edge.bottom.outline | -88.4 | 59 | -147.4 | 24.57 | light/flat |
| 32 | button.glass.disabled.regular | edge.top.outline | -87 | 60.2 | -147.2 | 24.53 | light/flat |
| 33 | button.glass.regular | edge.bottom.outline | -88.1 | 59 | -147.1 | 24.52 | light/flat |
| 34 | button.glass.cjk | edge.bottom.outline | -87.9 | 59 | -146.9 | 24.48 | light/flat |
| 35 | button.glass.disabled.large | edge.bottom.outline | -87.5 | 59.3 | -146.8 | 24.47 | light/flat |
| 36 | button.glass.large | edge.bottom.outline | -87.5 | 59 | -146.5 | 24.42 | light/flat |
| 37 | press.button.glass | edge.bottom.outline | -87.5 | 59 | -146.5 | 24.42 | light/flat |
| 38 | glass.regular.capsule | edge.top.outline | -87.4 | 59 | -146.4 | 24.4 | light/flat |
| 39 | button.glass.regular | edge.top.outline | -87.1 | 59 | -146.1 | 24.35 | light/flat |
| 40 | button.glass.extraLarge | edge.bottom.outline | -86.9 | 59 | -145.9 | 24.32 | light/flat |
| 41 | button.glass.disabled.extraLarge | edge.bottom.outline | -86.9 | 59 | -145.9 | 24.32 | light/flat |
| 42 | button.glass.cjk | edge.top.outline | -86.9 | 59 | -145.9 | 24.32 | light/flat |
| 43 | button.glass.disabled.large | edge.top.outline | -86.4 | 59.3 | -145.7 | 24.28 | light/flat |
| 44 | button.glass.large | edge.top.outline | -86.4 | 59 | -145.4 | 24.23 | light/flat |
| 45 | press.button.glass | edge.top.outline | -86.4 | 59 | -145.4 | 24.23 | light/flat |
| 46 | button.glass.extraLarge | edge.top.outline | -85.8 | 59 | -144.8 | 24.13 | light/flat |
| 47 | button.glass.disabled.extraLarge | edge.top.outline | -85.8 | 59 | -144.8 | 24.13 | light/flat |
| 48 | button.plain.regular | width | 39 | 63 | -24 | 24 | light/flat |
| 49 | button.glass.destructive.regular | edge.bottom.outline | -88.1 | 36 | -124.1 | 20.68 | light/flat |
| 50 | button.glassProminent.disabled.regular | edge.bottom.outline | -88 | 36 | -124 | 20.67 | light/flat |
| 51 | button.glass.destructive.large | edge.bottom.outline | -87.5 | 36.1 | -123.6 | 20.6 | light/flat |
| 52 | button.glassProminent.disabled.large | edge.bottom.outline | -87.5 | 36 | -123.5 | 20.58 | light/flat |
| 53 | button.glass.destructive.regular | edge.top.outline | -87.1 | 36 | -123.1 | 20.52 | light/flat |
| 54 | button.glassProminent.disabled.regular | edge.top.outline | -87 | 36 | -123 | 20.5 | light/flat |
| 55 | button.glass.destructive.extraLarge | edge.bottom.outline | -86.9 | 36 | -122.9 | 20.48 | light/flat |
| 56 | button.glassProminent.disabled.extraLarge | edge.bottom.outline | -86.9 | 36 | -122.9 | 20.48 | light/flat |
| 57 | button.glass.destructive.large | edge.top.outline | -86.4 | 36.1 | -122.5 | 20.42 | light/flat |
| 58 | button.glassProminent.disabled.large | edge.top.outline | -86.4 | 36 | -122.4 | 20.4 | light/flat |
| 59 | button.glass.destructive.extraLarge | edge.top.outline | -85.8 | 36 | -121.8 | 20.3 | light/flat |
| 60 | button.glassProminent.disabled.extraLarge | edge.top.outline | -85.8 | 36 | -121.8 | 20.3 | light/flat |
| 61 | picker.segmented | width | 180 | 200 | -20 | 20 | light/flat |
| 62 | picker.segmented.disabled | width | 180 | 200 | -20 | 20 | light/flat |
| 63 | toolbar.group | height | 52 | 32 | 20 | 20 | light/flat |
| 64 | press.segmented | width | 180 | 200 | -20 | 20 | light/flat |
| 65 | glass.regular.rect | edge.bottom.rim | 81.2 | 2.1 | 79.1 | 19.77 | dark/picture |
| 66 | button.glassProminent.disabled.extraLarge | opacity | 0.06 | 1.014 | -0.954 | 19.08 | light/picture |
| 67 | button.glassProminent.disabled.large | opacity | 0.227 | 1.178 | -0.951 | 19.02 | dark/picture |
| 68 | button.plain.extraLarge | ink.left | 0 | 19 | -19 | 19 | light/flat |
| 69 | toggle.switch.off | width | 58 | 39 | 19 | 19 | dark/picture |
| 70 | searchfield | edge.bottom.outline | 149.9 | 38.1 | 111.8 | 18.63 | dark/picture |
| 71 | searchfield | edge.top.outline | 149.6 | 38.1 | 111.5 | 18.58 | dark/picture |
| 72 | form.grouped | body.deltaE | (118, 118, 118) | (253, 253, 253) | 36.44 | 18.22 | light/flat |
| 73 | button.plain.large | height | 10 | 28 | -18 | 18 | dark/picture |
| 74 | button.plain.extraLarge | ink.width | 6 | 42 | -36 | 18 | dark/picture |
| 75 | button.plain.extraLarge | ink.height | 1 | 10 | -9 | 18 | dark/picture |
| 76 | toggle.switch.on | width | 58 | 40 | 18 | 18 | dark/picture |
| 77 | toggle.switch.disabled | width | 58 | 40 | 18 | 18 | dark/picture |
| 78 | press.toggle.switch | width | 58 | 40 | 18 | 18 | dark/picture |
| 79 | glass.regular.circle | edge.bottom.outline | -83.9 | 23 | -106.9 | 17.82 | light/flat |
| 80 | textfield.automatic | edge.bottom.outline | 144.8 | 38.1 | 106.7 | 17.78 | dark/picture |
| 81 | glass.regular.circle | edge.top.outline | -82.6 | 23.6 | -106.2 | 17.7 | light/flat |
| 82 | disclosure.open | ink.width | 127 | 92 | 35 | 17.5 | dark/flat |
| 83 | glass.container.fusion | edge.bottom.outline | -82.9 | 20.6 | -103.5 | 17.25 | light/flat |
| 84 | glass.container.fusion | edge.top.outline | -81.9 | 20.6 | -102.5 | 17.08 | light/flat |
| 85 | button.plain.large | ink.width | 6 | 40 | -34 | 17 | dark/picture |
| 86 | button.glassProminent.disabled.regular | opacity | 0.199 | 1.049 | -0.85 | 17 | dark/picture |
| 87 | slider.disabled | opacity | 0.211 | 1.052 | -0.841 | 16.82 | dark/picture |
| 88 | textfield.cjk | edge.top.outline | 138.9 | 38.1 | 100.8 | 16.8 | dark/picture |
| 89 | textfield.cjk | edge.bottom.outline | 138.6 | 38.1 | 100.5 | 16.75 | dark/picture |
| 90 | textfield.automatic | edge.top.outline | 135 | 38.1 | 96.9 | 16.15 | dark/picture |
| 91 | picker.menu.disabled | edge.top.outline | -74.6 | 21.9 | -96.5 | 16.08 | dark/picture |
| 92 | button.plain.large | ink.height | 1 | 9 | -8 | 16 | dark/picture |
| 93 | button.plain.extraLarge | ink.baseline | -3 | 5 | -8 | 16 | dark/picture |
| 94 | picker.menu.disabled | width | 79 | 95 | -16 | 16 | light/flat |
| 95 | press.slider [drag.slider] | height | 34 | 50 | -16 | 16 | dark/picture/drag.slider |
| 96 | sheet | body.deltaE | (247, 247, 247) | (123, 129, 141) | 31.99 | 15.99 | light/flat/sheet |
| 97 | button.glass.destructive.large | body.deltaE | (196, 196, 196) | (170, 106, 109) | 30.45 | 15.22 | light/flat |
| 98 | button.glass.destructive.extraLarge | body.deltaE | (196, 196, 196) | (170, 106, 109) | 30.44 | 15.22 | light/flat |
| 99 | button.glass.destructive.regular | body.deltaE | (196, 196, 196) | (170, 106, 109) | 30.43 | 15.21 | light/flat |
| 100 | button.plain.large | ink.left | 0 | 15 | -15 | 15 | light/flat |
| 101 | picker.menu.disabled | height | 13 | 28 | -15 | 15 | light/flat |
| 102 | button.plain.regular | ink.colour | (49, 41, 30) | (58, 107, 214) | 42.09 | 14.03 | light/picture |
| 103 | button.plain.large | ink.baseline | -3 | 4 | -7 | 14 | dark/picture |
| 104 | toolbar.group | body.deltaE | (241, 241, 241) | (137, 137, 137) | 27.51 | 13.76 | light/flat |
| 105 | button.plain.large | ink.colour | (20, 20, 20) | (58, 107, 214) | 40.29 | 13.43 | light/flat |
| 106 | button.plain.extraLarge | ink.colour | (20, 20, 20) | (58, 107, 214) | 40.29 | 13.43 | light/flat |
| 107 | textfield.roundedBorder | edge.bottom.outline | -118 | -38.2 | -79.8 | 13.3 | light/flat |
| 108 | textfield.roundedBorder | edge.top.outline | -118 | -38.2 | -79.8 | 13.3 | light/flat |
| 109 | textfield.roundedBorder.placeholder | edge.bottom.outline | -118 | -38.2 | -79.8 | 13.3 | light/flat |
| 110 | textfield.roundedBorder.placeholder | edge.top.outline | -118 | -38.2 | -79.8 | 13.3 | light/flat |
| 111 | button.glassProminent.disabled.extraLarge | body.deltaE | (196, 196, 196) | (107, 126, 166) | 26.57 | 13.29 | light/flat |
| 112 | button.glassProminent.disabled.regular | body.deltaE | (196, 196, 196) | (107, 126, 166) | 26.55 | 13.28 | light/flat |
| 113 | button.glassProminent.disabled.large | body.deltaE | (196, 196, 196) | (107, 126, 166) | 26.55 | 13.28 | light/flat |
| 114 | button.bordered.extraLarge | ink.left | 6 | 19 | -13 | 13 | light/picture |
| 115 | button.plain.regular | height | 11 | 24 | -13 | 13 | light/flat |
| 116 | button.plain.regular | ink.left | 0 | 13 | -13 | 13 | light/flat |
| 117 | glass.regular.rect | height | 113 | 100 | 13 | 13 | dark/picture |
| 118 | sheet | height | 120 | 133 | -13 | 13 | light/flat/sheet |
| 119 | glass.container.fusion | edge.bottom.rim | -35.5 | 15.2 | -50.7 | 12.68 | light/flat |
| 120 | glass.container.fusion | edge.top.rim | -34.4 | 15.2 | -49.6 | 12.4 | light/flat |
| 121 | alert | body.deltaE | (208, 208, 208) | (124, 125, 127) | 24.68 | 12.34 | light/flat/alert |
| 122 | picker.menu.disabled | ink.width | 92 | 69 | 23 | 11.5 | light/picture |
| 123 | glass.regular.circle | edge.bottom.rim | -30.2 | 15.4 | -45.6 | 11.4 | light/flat |
| 124 | button.bordered.large | ink.left | 4 | 15 | -11 | 11 | light/picture |
| 125 | button.bordered.extraLarge | ink.width | 65 | 43 | 22 | 11 | light/picture |
| 126 | toggle.switch.off | height | 33 | 22 | 11 | 11 | light/picture |
| 127 | toggle.switch.disabled | height | 33 | 22 | 11 | 11 | light/picture |
| 128 | picker.menu | ink.width | 92 | 70 | 22 | 11 | light/picture |
| 129 | glass.regular.rect | ink.baseline | 2.5 | 8 | -5.5 | 11 | dark/picture |
| 130 | press.toggle.switch | height | 33 | 22 | 11 | 11 | light/picture |
| 131 | press.button.glassProminent | edge.top.outline | 11.8 | 77.5 | -65.7 | 10.95 | light/picture/press.button.glassProminent |
| 132 | glass.regular.circle | edge.top.rim | -29.1 | 14.2 | -43.3 | 10.82 | light/flat |
| 133 | menu | radius | 17.95 | 7.15 | 10.8 | 10.8 | light/picture/menu |
| 134 | button.bordered.large | ink.width | 61 | 40 | 21 | 10.5 | light/picture |
| 135 | picker.menu.disabled | edge.bottom.outline | 0 | 61 | -61 | 10.17 | light/flat |
| 136 | glass.regular.rect | radius | 25.16 | 15.03 | 10.13 | 10.13 | dark/picture |
| 137 | button.glassProminent.disabled.regular | ink.colour | (180, 170, 155) | (94, 100, 118) | 30.23 | 10.08 | light/picture |
| 138 | button.glassProminent.disabled.large | ink.height | 9 | 4 | 5 | 10 | dark/picture |
| 139 | button.glassProminent.disabled.extraLarge | ink.height | 9 | 4 | 5 | 10 | dark/picture |
| 140 | toggle.switch.on | height | 32 | 22 | 10 | 10 | light/picture |
| 141 | picker.menu | ink.left | 4 | 14 | -10 | 10 | light/picture |
| 142 | picker.menu.disabled | ink.left | 4 | 14 | -10 | 10 | light/picture |
| 143 | menu | height | 141 | 131 | 10 | 10 | light/flat/menu |
| 144 | button.glassProminent.disabled.extraLarge | ink.colour | (178, 175, 168) | (92, 101, 123) | 29.96 | 9.99 | light/picture |
| 145 | picker.menu | edge.bottom.outline | 0 | 59.2 | -59.2 | 9.87 | light/flat |
| 146 | picker.menu | edge.top.outline | 0 | 59.2 | -59.2 | 9.87 | light/flat |
| 147 | button.glassProminent.disabled.large | ink.colour | (177, 173, 166) | (92, 101, 122) | 29.59 | 9.86 | light/picture |
| 148 | toggle.switch.on | radius | 19.01 | 9.16 | 9.85 | 9.85 | light/picture |
| 149 | button.bordered.regular | edge.bottom.outline | 0 | 59 | -59 | 9.83 | light/flat |
| 150 | button.bordered.regular | edge.top.outline | 0 | 59 | -59 | 9.83 | light/flat |
| 151 | button.bordered.large | edge.bottom.outline | 0 | 59 | -59 | 9.83 | light/flat |
| 152 | button.bordered.large | edge.top.outline | 0 | 59 | -59 | 9.83 | light/flat |
| 153 | button.bordered.extraLarge | edge.bottom.outline | 0 | 59 | -59 | 9.83 | light/flat |
| 154 | button.bordered.extraLarge | edge.top.outline | 0 | 59 | -59 | 9.83 | light/flat |
| 155 | press.toggle.switch | radius | 18.97 | 9.16 | 9.81 | 9.81 | dark/picture |
| 156 | button.plain.large | edge.top.rim | -35.5 | 2.6 | -38.1 | 9.53 | dark/picture |
| 157 | button.bordered.regular | ink.width | 57 | 38 | 19 | 9.5 | light/picture |
| 158 | glass.clear.rect | edge.bottom.outline | 95 | 39 | 56 | 9.33 | dark/flat |
| 159 | glass.clear.rect | edge.top.outline | 95 | 39 | 56 | 9.33 | dark/flat |
| 160 | glass.clear.capsule | edge.bottom.outline | 94.9 | 39 | 55.9 | 9.32 | dark/flat |
| 161 | glass.clear.capsule | edge.top.outline | 94.9 | 39 | 55.9 | 9.32 | dark/flat |
| 162 | glass.regular.rect | body.deltaE | (200, 200, 199) | (137, 137, 137) | 18.39 | 9.2 | light/flat |
| 163 | button.glassProminent.regular | edge.bottom.outline | -18.8 | 36 | -54.8 | 9.13 | light/flat |
| 164 | button.glassProminent.regular | edge.top.outline | -18.8 | 36 | -54.8 | 9.13 | light/flat |
| 165 | button.glassProminent.large | edge.bottom.outline | -18.4 | 36 | -54.4 | 9.07 | light/flat |
| 166 | press.button.glassProminent | edge.bottom.outline | -18.4 | 36 | -54.4 | 9.07 | light/flat |
| 167 | button.glassProminent.large | edge.top.outline | -18.2 | 36 | -54.2 | 9.03 | light/flat |
| 168 | stepper | height | 19 | 28 | -9 | 9 | dark/picture |
| 169 | button.glassProminent.extraLarge | edge.bottom.outline | -17.8 | 36 | -53.8 | 8.97 | light/flat |
| 170 | sidebar | body.deltaE | (198, 198, 198) | (137, 137, 137) | 17.95 | 8.97 | light/flat |
| 171 | button.glassProminent.extraLarge | edge.top.outline | -17.6 | 36 | -53.6 | 8.93 | light/flat |
| 172 | searchfield | ink.colour | (141, 137, 132) | (66, 68, 73) | 26.65 | 8.88 | light/picture |
| 173 | stepper | radius | 6.11 | 14.96 | -8.85 | 8.85 | light/flat |
| 174 | picker.menu | radius | 6.11 | 14.96 | -8.85 | 8.85 | light/flat |
| 175 | glass.regular.circle | body.deltaE | (197, 197, 197) | (137, 137, 137) | 17.68 | 8.84 | light/flat |
| 176 | glass.regular.capsule | body.deltaE | (196, 196, 196) | (137, 137, 137) | 17.57 | 8.79 | light/flat |
| 177 | glass.container.fusion | body.deltaE | (197, 197, 196) | (137, 137, 137) | 17.59 | 8.79 | light/flat |
| 178 | button.glass.cjk | body.deltaE | (196, 196, 196) | (137, 137, 137) | 17.48 | 8.74 | light/flat |
| 179 | button.glass.regular | body.deltaE | (196, 196, 196) | (137, 137, 137) | 17.43 | 8.71 | light/flat |
| 180 | button.glass.large | body.deltaE | (196, 196, 196) | (137, 137, 137) | 17.43 | 8.71 | light/flat |
| 181 | button.glass.disabled.regular | body.deltaE | (196, 196, 196) | (137, 137, 137) | 17.43 | 8.71 | light/flat |
| 182 | button.glass.disabled.large | body.deltaE | (196, 196, 196) | (137, 137, 137) | 17.42 | 8.71 | light/flat |
| 183 | press.button.glass | body.deltaE | (196, 196, 196) | (137, 137, 137) | 17.43 | 8.71 | light/flat |
| 184 | button.glass.extraLarge | body.deltaE | (196, 196, 196) | (137, 137, 137) | 17.39 | 8.7 | light/flat |
| 185 | button.glass.disabled.extraLarge | body.deltaE | (196, 196, 196) | (137, 137, 137) | 17.39 | 8.7 | light/flat |
| 186 | textfield.roundedBorder.placeholder | radius | 3.74 | 12.4 | -8.66 | 8.66 | dark/picture |
| 187 | toggle.switch.disabled | opacity | 0.832 | 0.401 | 0.431 | 8.62 | dark/flat |
| 188 | toggle.switch.disabled | radius | 18.73 | 10.12 | 8.61 | 8.61 | dark/picture |
| 189 | textfield.roundedBorder.placeholder | ink.colour | (138, 138, 140) | (70, 72, 78) | 25.36 | 8.45 | light/picture |
| 190 | press.segmented | radius | 4.79 | 12.82 | -8.03 | 8.03 | light/picture/press.segmented |
| 191 | button.bordered.regular | ink.left | 4 | 12 | -8 | 8 | light/picture |
| 192 | toggle.checkbox.disabled | height | 6 | 14 | -8 | 8 | dark/picture |
| 193 | textfield.roundedBorder.placeholder | ink.left | 7 | 15 | -8 | 8 | dark/picture |
| 194 | searchfield | ink.left | 8 | 16 | -8 | 8 | light/flat |
| 195 | disclosure.open | ink.height | 28 | 32 | -4 | 8 | dark/picture |
| 196 | glass.regular.rect | width | 248 | 240 | 8 | 8 | dark/picture |
| 197 | button.plain.extraLarge | edge.top.rim | -34.8 | -3 | -31.8 | 7.95 | dark/picture |
| 198 | button.glassProminent.regular | body.deltaE | (0, 142, 255) | (117, 131, 166) | 15.73 | 7.87 | dark/flat |
| 199 | glass.clear.capsule | body.deltaE | (155, 155, 155) | (112, 112, 112) | 15.74 | 7.87 | dark/flat |
| 200 | button.glassProminent.large | body.deltaE | (0, 142, 254) | (117, 131, 166) | 15.72 | 7.86 | dark/flat |
| 201 | glass.clear.rect | body.deltaE | (155, 155, 155) | (112, 112, 112) | 15.71 | 7.86 | dark/flat |
| 202 | press.button.glassProminent | body.deltaE | (0, 142, 254) | (117, 131, 166) | 15.72 | 7.86 | dark/flat |
| 203 | button.glassProminent.extraLarge | body.deltaE | (0, 141, 255) | (117, 131, 166) | 15.65 | 7.83 | dark/flat |
| 204 | button.glassProminent.disabled.regular | edge.bottom.rim | 22.4 | -8.7 | 31.1 | 7.78 | dark/picture |
| 205 | picker.segmented | radius | 5.29 | 12.77 | -7.48 | 7.48 | light/picture |
| 206 | picker.segmented.disabled | radius | 5.29 | 12.77 | -7.48 | 7.48 | light/picture |
| 207 | button.glass.regular | radius | 5.39 | 12.86 | -7.47 | 7.47 | light/flat |
| 208 | button.glass.disabled.regular | radius | 5.39 | 12.86 | -7.47 | 7.47 | light/flat |
| 209 | picker.menu.disabled | opacity | 0.439 | 0.812 | -0.373 | 7.46 | light/picture |
| 210 | button.glass.regular | edge.top.rim | 30.3 | 1 | 29.3 | 7.33 | dark/flat |
| 211 | button.glass.destructive.regular | edge.top.rim | 30.3 | 1 | 29.3 | 7.33 | dark/flat |
| 212 | button.borderedProminent.regular | body.deltaE | (0, 122, 255) | (117, 131, 166) | 14.55 | 7.28 | dark/flat |
| 213 | button.borderedProminent.large | body.deltaE | (0, 122, 255) | (117, 131, 166) | 14.55 | 7.28 | dark/flat |
| 214 | button.borderedProminent.extraLarge | body.deltaE | (0, 122, 255) | (117, 131, 166) | 14.55 | 7.28 | dark/flat |
| 215 | button.borderedProminent.regular | radius | 3.74 | 11.01 | -7.27 | 7.27 | light/flat |
| 216 | button.glass.regular | edge.bottom.rim | 29.3 | 1 | 28.3 | 7.08 | dark/flat |
| 217 | button.glass.destructive.regular | edge.bottom.rim | 29.3 | 1 | 28.3 | 7.08 | dark/flat |
| 218 | button.glass.disabled.regular | edge.top.rim | 29.2 | 1 | 28.2 | 7.05 | dark/flat |
| 219 | button.glassProminent.disabled.regular | edge.top.rim | 29.2 | 1 | 28.2 | 7.05 | dark/flat |
| 220 | textfield.roundedBorder | ink.left | 7 | 14 | -7 | 7 | light/flat |
| 221 | textfield.automatic | ink.left | 7 | 14 | -7 | 7 | light/flat |
| 222 | textfield.cjk | ink.left | 7 | 14 | -7 | 7 | light/flat |
| 223 | button.glassProminent.regular | edge.bottom.rim | 25.7 | -2.2 | 27.9 | 6.97 | light/picture |
| 224 | textfield.roundedBorder | radius | 6.45 | 13.29 | -6.84 | 6.84 | light/picture |
| 225 | button.glass.disabled.regular | edge.bottom.rim | 28.2 | 1 | 27.2 | 6.8 | dark/flat |
| 226 | button.bordered.regular | radius | 6.11 | 12.86 | -6.75 | 6.75 | light/flat |
| 227 | picker.menu.disabled | body.deltaE | (150, 150, 150) | (114, 114, 114) | 13.23 | 6.62 | dark/flat |
| 228 | textfield.automatic | radius | 6.11 | 12.59 | -6.48 | 6.48 | light/picture |
| 229 | textfield.cjk | radius | 6.11 | 12.54 | -6.43 | 6.43 | light/picture |
| 230 | disclosure.closed | ink.stroke | 1.295 | 2.252 | -0.957 | 6.38 | dark/picture |
| 231 | picker.menu.disabled | edge.bottom.rim | -26.5 | -1.4 | -25.1 | 6.28 | dark/picture |
| 232 | picker.menu.disabled | edge.top.rim | -24.3 | 0.6 | -24.9 | 6.22 | dark/picture |
| 233 | picker.menu.disabled | radius | 6.73 | 12.95 | -6.22 | 6.22 | light/picture |
| 234 | toggle.checkbox.disabled | opacity | 0.074 | 0.381 | -0.307 | 6.14 | dark/picture |
| 235 | button.glassProminent.regular | edge.top.rim | 27 | 2.5 | 24.5 | 6.12 | light/flat |
| 236 | button.glass.destructive.regular | radius | 5.39 | 11.5 | -6.11 | 6.11 | light/flat |
| 237 | button.glassProminent.large | edge.bottom.rim | 25.2 | 1.1 | 24.1 | 6.03 | light/picture |
| 238 | button.glassProminent.large | edge.top.rim | 26.4 | 2.4 | 24 | 6 | light/flat |
| 239 | button.borderedProminent.regular | edge.bottom.outline | -0 | 36 | -36 | 6 | light/flat |
| 240 | button.borderedProminent.regular | edge.top.outline | -0 | 36 | -36 | 6 | light/flat |
| 241 | toggle.checkbox.disabled | width | 52 | 58 | -6 | 6 | dark/picture |
| 242 | picker.menu | ink.height | 15 | 12 | 3 | 6 | light/picture |
| 243 | picker.menu.disabled | ink.height | 14 | 11 | 3 | 6 | light/picture |
| 244 | glass.regular.rect | shadow.reach | 12 | 0 | 12 | 6 | light/flat |
| 245 | sheet | shadow.reach | 12 | 0 | 12 | 6 | light/picture/sheet |
| 246 | alert | shadow.reach | 12 | 0 | 12 | 6 | light/picture/alert |
| 247 | press.button.glassProminent | edge.top.rim | 26.4 | 2.4 | 24 | 6 | light/flat |
| 248 | press.button.glassProminent | edge.bottom.rim | 25.2 | 1.2 | 24 | 6 | light/picture |
| 249 | button.borderedProminent.large | edge.bottom.outline | 0.3 | 36 | -35.7 | 5.95 | light/flat |
| 250 | button.borderedProminent.large | edge.top.outline | 0.3 | 36 | -35.7 | 5.95 | light/flat |
| 251 | glass.regular.rect | edge.top.rim | 29.8 | 6 | 23.8 | 5.95 | dark/flat |
| 252 | button.borderedProminent.extraLarge | edge.bottom.outline | 1.1 | 36 | -34.9 | 5.82 | light/flat |
| 253 | button.borderedProminent.extraLarge | edge.top.outline | 1.1 | 36 | -34.9 | 5.82 | light/flat |
| 254 | button.glassProminent.regular | radius | 5.29 | 11.01 | -5.72 | 5.72 | light/flat |
| 255 | stepper | body.deltaE | (143, 143, 143) | (113, 113, 113) | 11.32 | 5.66 | dark/flat |
| 256 | button.glassProminent.disabled.regular | radius | 5.39 | 11.01 | -5.62 | 5.62 | light/flat |
| 257 | button.glass.disabled.large | shadow.reach | 11 | 0 | 11 | 5.5 | dark/picture |
| 258 | button.glassProminent.disabled.large | shadow.reach | 11 | 0 | 11 | 5.5 | dark/picture |
| 259 | button.bordered.large | edge.top.rim | -19.3 | 2.6 | -21.9 | 5.47 | dark/picture |
| 260 | button.glass.disabled.extraLarge | ink.colour | (178, 174, 169) | (126, 125, 122) | 16.37 | 5.46 | light/picture |
| 261 | button.glass.disabled.regular | ink.colour | (185, 166, 138) | (133, 119, 98) | 16.32 | 5.44 | light/picture |
| 262 | button.glass.disabled.large | ink.colour | (177, 172, 166) | (128, 125, 120) | 15.81 | 5.27 | light/picture |
| 263 | button.bordered.large | body.deltaE | (139, 139, 139) | (112, 112, 112) | 10.44 | 5.22 | dark/flat |
| 264 | button.bordered.regular | body.deltaE | (139, 139, 139) | (112, 112, 112) | 10.43 | 5.21 | dark/flat |
| 265 | button.bordered.extraLarge | body.deltaE | (139, 139, 139) | (112, 112, 112) | 10.43 | 5.21 | dark/flat |
| 266 | picker.menu | body.deltaE | (139, 139, 139) | (112, 112, 112) | 10.43 | 5.21 | dark/flat |
| 267 | button.bordered.extraLarge | ink.stroke | 0.945 | 1.713 | -0.768 | 5.12 | dark/picture |
| 268 | button.glass.regular | shadow.reach | 10 | 0 | 10 | 5 | light/picture |
| 269 | button.glassProminent.extraLarge | edge.top.rim | 25 | 5 | 20 | 5 | light/flat |
| 270 | button.glassProminent.extraLarge | shadow.reach | 10 | 0 | 10 | 5 | dark/picture |
| 271 | button.bordered.extraLarge | width | 75 | 80 | -5 | 5 | dark/picture |
| 272 | button.borderedProminent.extraLarge | width | 77 | 82 | -5 | 5 | light/flat |
| 273 | button.glassProminent.disabled.extraLarge | ink.width | 34 | 44 | -10 | 5 | dark/flat |
| 274 | picker.menu | width | 100 | 95 | 5 | 5 | light/flat |
| 275 | button.glassProminent.extraLarge | edge.bottom.rim | 24.9 | 5 | 19.9 | 4.97 | light/flat |
| 276 | button.glassProminent.disabled.large | edge.top.rim | 21.2 | 2.4 | 18.8 | 4.7 | light/flat |
| 277 | button.glass.disabled.extraLarge | opacity | 0.584 | 0.817 | -0.233 | 4.66 | light/picture |
| 278 | button.glass.destructive.large | edge.top.rim | 21.2 | 2.6 | 18.6 | 4.65 | light/flat |
| 279 | button.glass.disabled.large | opacity | 0.567 | 0.794 | -0.227 | 4.54 | light/picture |
| 280 | button.bordered.extraLarge | edge.bottom.rim | -16.6 | 1.5 | -18.1 | 4.53 | dark/picture |
| 281 | button.glass.disabled.regular | opacity | 0.896 | 0.67 | 0.226 | 4.52 | light/flat |
| 282 | button.glassProminent.disabled.extraLarge | ink.stroke | 1.159 | 1.835 | -0.676 | 4.51 | dark/flat |
| 283 | button.glass.destructive.large | edge.bottom.rim | 20.5 | 2.5 | 18 | 4.5 | light/flat |
| 284 | button.glass.cjk | edge.top.rim | 22.5 | 4.5 | 18 | 4.5 | light/flat |
| 285 | glass.regular.capsule | shadow.reach | 9 | 0 | 9 | 4.5 | dark/picture |
| 286 | button.glassProminent.disabled.large | edge.bottom.rim | 20.5 | 2.6 | 17.9 | 4.47 | light/flat |
| 287 | textfield.cjk | ink.colour | (58, 56, 53) | (13, 13, 13) | 13.2 | 4.4 | light/picture |
| 288 | button.bordered.large | edge.bottom.rim | -19.8 | -2.4 | -17.4 | 4.35 | dark/picture |
| 289 | button.bordered.regular | edge.top.rim | -15.2 | 2.1 | -17.3 | 4.33 | dark/picture |
| 290 | button.glass.cjk | edge.bottom.rim | 21.7 | 4.6 | 17.1 | 4.28 | light/flat |
| 291 | button.glass.large | edge.top.rim | 21.2 | 4.5 | 16.7 | 4.17 | light/flat |
| 292 | press.button.glass | edge.top.rim | 21.2 | 4.5 | 16.7 | 4.17 | light/flat |
| 293 | textfield.roundedBorder | ink.colour | (58, 58, 56) | (18, 18, 18) | 12.4 | 4.13 | light/picture |
| 294 | button.bordered.large | ink.stroke | 0.958 | 1.573 | -0.615 | 4.1 | dark/picture |
| 295 | button.glass.disabled.large | edge.top.rim | 21.2 | 4.9 | 16.3 | 4.08 | light/flat |
| 296 | button.glass.large | edge.bottom.rim | 20.5 | 4.4 | 16.1 | 4.03 | light/flat |
| 297 | button.glassProminent.disabled.large | ink.stroke | 1.118 | 1.722 | -0.604 | 4.03 | dark/flat |
| 298 | press.button.glass | edge.bottom.rim | 20.5 | 4.4 | 16.1 | 4.03 | light/flat |
| 299 | button.glass.regular | width | 67 | 63 | 4 | 4 | light/flat |
| 300 | button.glass.large | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 301 | button.glass.extraLarge | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 302 | button.glass.destructive.regular | width | 67 | 63 | 4 | 4 | light/flat |
| 303 | button.glass.destructive.large | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 304 | button.glass.destructive.extraLarge | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 305 | button.glass.disabled.regular | width | 67 | 63 | 4 | 4 | light/flat |
| 306 | button.glass.disabled.extraLarge | ink.width | 34 | 42 | -8 | 4 | dark/flat |
| 307 | button.glass.disabled.extraLarge | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 308 | button.glassProminent.disabled.extraLarge | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 309 | slider | height | 19 | 23 | -4 | 4 | dark/flat |
| 310 | slider.disabled | height | 25 | 21 | 4 | 4 | dark/picture |
| 311 | picker.segmented | height | 24 | 28 | -4 | 4 | light/flat |
| 312 | picker.segmented.disabled | height | 24 | 28 | -4 | 4 | light/flat |
| 313 | picker.menu | height | 24 | 28 | -4 | 4 | light/flat |
| 314 | picker.menu | ink.colour | (51, 47, 41) | (6, 6, 5) | 11.99 | 4 | light/picture |
| 315 | textfield.roundedBorder | height | 24 | 28 | -4 | 4 | dark/picture |
| 316 | textfield.roundedBorder.placeholder | height | 24 | 28 | -4 | 4 | dark/picture |
| 317 | searchfield | ink.height | 13 | 11 | 2 | 4 | light/flat |
| 318 | disclosure.closed | width | 51 | 55 | -4 | 4 | light/flat |
| 319 | disclosure.open | height | 30 | 34 | -4 | 4 | dark/picture |
| 320 | button.glass.cjk | ink.height | 13 | 11 | 2 | 4 | light/flat |
| 321 | button.glass.cjk | width | 82 | 78 | 4 | 4 | light/flat |
| 322 | button.glass.cjk | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 323 | button.glass.cjk | ink.baseline | 7 | 5 | 2 | 4 | light/flat |
| 324 | glass.regular.rect | ink.left | 102 | 98 | 4 | 4 | dark/picture |
| 325 | alert | height | 122 | 126 | -4 | 4 | light/flat/alert |
| 326 | press.button.glass | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 327 | press.button.glassProminent | shadow.reach | 8 | 0 | 8 | 4 | dark/picture |
| 328 | press.slider | height | 19 | 23 | -4 | 4 | dark/flat |
| 329 | press.segmented | height | 24 | 28 | -4 | 4 | light/flat |
| 330 | button.glassProminent.extraLarge | ink.stroke | 1.241 | 1.84 | -0.599 | 3.99 | dark/flat |
| 331 | button.plain.large | edge.top.outline | 0 | 23.9 | -23.9 | 3.98 | dark/picture |
| 332 | picker.menu.disabled | ink.colour | (173, 152, 121) | (136, 119, 92) | 11.95 | 3.98 | light/picture |
| 333 | button.glass.disabled.large | edge.bottom.rim | 20.5 | 4.8 | 15.7 | 3.92 | light/flat |
| 334 | textfield.automatic | ink.colour | (56, 55, 54) | (18, 18, 18) | 11.75 | 3.92 | light/picture |
| 335 | disclosure.open | ink.colour | (44, 47, 54) | (8, 8, 9) | 11.51 | 3.84 | light/picture |
| 336 | button.bordered.extraLarge | ink.colour | (40, 43, 49) | (0, 0, 1) | 11.35 | 3.78 | light/picture |
| 337 | glass.clear.rect | edge.top.rim | 21 | 6 | 15 | 3.75 | dark/flat |
| 338 | glass.clear.rect | edge.bottom.rim | 21 | 6 | 15 | 3.75 | dark/flat |
| 339 | button.plain.extraLarge | ink.stroke | 1.004 | 1.563 | -0.559 | 3.73 | dark/picture |
| 340 | glass.clear.capsule | edge.top.rim | 20.9 | 6 | 14.9 | 3.73 | dark/flat |
| 341 | glass.clear.capsule | edge.bottom.rim | 20.9 | 6 | 14.9 | 3.73 | dark/flat |
| 342 | button.plain.extraLarge | edge.top.outline | 0 | 22.3 | -22.3 | 3.72 | dark/picture |
| 343 | button.bordered.regular | ink.colour | (45, 43, 39) | (2, 2, 2) | 11.02 | 3.67 | light/picture |
| 344 | label.cjk | ink.colour | (50, 44, 36) | (13, 12, 10) | 10.88 | 3.63 | light/picture |
| 345 | button.bordered.large | ink.colour | (39, 42, 47) | (2, 2, 3) | 10.65 | 3.55 | light/picture |
| 346 | button.plain.regular | ink.stroke | 1.822 | 1.289 | 0.533 | 3.55 | dark/flat |
| 347 | button.glassProminent.regular | shadow.reach | 7 | 0 | 7 | 3.5 | light/picture |
| 348 | button.glassProminent.large | shadow.reach | 7 | 0 | 7 | 3.5 | dark/picture |
| 349 | button.glass.destructive.regular | shadow.reach | 7 | 0 | 7 | 3.5 | light/picture |
| 350 | button.glass.disabled.regular | shadow.reach | 7 | 0 | 7 | 3.5 | light/picture |
| 351 | button.glass.disabled.extraLarge | ink.stroke | 1.159 | 1.684 | -0.525 | 3.5 | dark/flat |
| 352 | button.glassProminent.disabled.regular | shadow.reach | 7 | 0 | 7 | 3.5 | light/picture |
| 353 | button.bordered.regular | edge.bottom.rim | -16.9 | -3 | -13.9 | 3.48 | dark/picture |
| 354 | button.glassProminent.disabled.regular | ink.stroke | 1.124 | 1.625 | -0.501 | 3.34 | dark/flat |
| 355 | press.button.glassProminent | ink.stroke | 1.271 | 1.771 | -0.5 | 3.33 | dark/flat/press.button.glassProminent |
| 356 | button.bordered.extraLarge | edge.top.rim | -16.1 | -3 | -13.1 | 3.27 | dark/picture |
| 357 | button.glass.disabled.extraLarge | edge.top.rim | 5.6 | -7.5 | 13.1 | 3.27 | dark/picture |
| 358 | button.glassProminent.large | ink.stroke | 1.241 | 1.73 | -0.489 | 3.26 | dark/flat |
| 359 | disclosure.closed | ink.colour | (58, 52, 44) | (26, 24, 22) | 9.6 | 3.2 | light/picture |
| 360 | button.glass.destructive.extraLarge | edge.top.rim | 17.7 | 5 | 12.7 | 3.17 | light/flat |
| 361 | button.glassProminent.disabled.extraLarge | edge.top.rim | 17.7 | 5 | 12.7 | 3.17 | light/flat |
| 362 | button.plain.large | edge.bottom.outline | 4.5 | 23.2 | -18.7 | 3.12 | dark/picture |
| 363 | glass.regular.capsule | edge.top.rim | 22.3 | 10 | 12.3 | 3.08 | light/flat |
| 364 | button.glassProminent.regular | width | 67 | 64 | 3 | 3 | light/flat |
| 365 | button.glassProminent.extraLarge | width | 79 | 82 | -3 | 3 | light/flat |
| 366 | button.glass.disabled.regular | ink.width | 39 | 33 | 6 | 3 | light/flat |
| 367 | button.glass.disabled.large | ink.width | 34 | 40 | -6 | 3 | dark/flat |
| 368 | button.glassProminent.disabled.regular | width | 67 | 64 | 3 | 3 | light/flat |
| 369 | button.glassProminent.disabled.large | ink.width | 34 | 40 | -6 | 3 | dark/flat |
| 370 | button.glassProminent.disabled.extraLarge | width | 79 | 82 | -3 | 3 | light/flat |
| 371 | disclosure.open | ink.baseline | 14.5 | 16 | -1.5 | 3 | light/flat |
| 372 | glass.regular.circle | shadow.reach | 6 | 0 | 6 | 3 | dark/picture |
| 373 | press.button.glassProminent | width | 71 | 74 | -3 | 3 | light/flat/press.button.glassProminent |
| 374 | button.glass.destructive.extraLarge | edge.bottom.rim | 16.9 | 5 | 11.9 | 2.98 | light/flat |
| 375 | button.glassProminent.disabled.extraLarge | edge.bottom.rim | 16.9 | 5 | 11.9 | 2.98 | light/flat |
| 376 | toggle.switch.off | radius | 13.32 | 10.35 | 2.97 | 2.97 | dark/flat |
| 377 | glass.regular.capsule | edge.bottom.rim | 21.6 | 10 | 11.6 | 2.9 | light/flat |
| 378 | press.button.glass | radius | 11.67 | 14.55 | -2.88 | 2.88 | dark/picture/press.button.glass |
| 379 | press.button.glass | ink.colour | (0, 0, 0) | (36, 36, 36) | 8.65 | 2.88 | light/picture/press.button.glass |
| 380 | button.plain.large | ink.stroke | 1.026 | 1.454 | -0.428 | 2.85 | dark/picture |
| 381 | button.glass.disabled.large | ink.stroke | 1.118 | 1.528 | -0.41 | 2.73 | dark/flat |
| 382 | press.button.glass | ink.stroke | 1.265 | 1.667 | -0.402 | 2.68 | dark/picture/press.button.glass |
| 383 | button.bordered.regular | ink.stroke | 1.013 | 1.409 | -0.396 | 2.64 | dark/picture |
| 384 | button.glassProminent.regular | ink.stroke | 1.242 | 1.632 | -0.39 | 2.6 | dark/flat |
| 385 | button.glass.extraLarge | ink.stroke | 1.326 | 1.713 | -0.387 | 2.58 | dark/picture |
| 386 | button.plain.extraLarge | edge.bottom.outline | 4.1 | 19.4 | -15.3 | 2.55 | dark/picture |
| 387 | press.button.glassProminent | radius | 11.62 | 14.13 | -2.51 | 2.51 | dark/picture/press.button.glassProminent |
| 388 | button.glassProminent.extraLarge | ink.width | 39 | 44 | -5 | 2.5 | light/flat |
| 389 | button.borderedProminent.extraLarge | ink.width | 39 | 44 | -5 | 2.5 | light/flat |
| 390 | picker.menu.disabled | shadow.depth | -5 | 0 | -5 | 2.5 | light/flat |
| 391 | glass.regular.rect | shadow.depth | -5 | 0 | -5 | 2.5 | light/flat |
| 392 | button.glass.destructive.extraLarge | ink.stroke | 1.319 | 1.686 | -0.367 | 2.45 | dark/flat |
| 393 | disclosure.open | ink.stroke | 1.576 | 1.942 | -0.366 | 2.44 | dark/picture |
| 394 | glass.clear.capsule | radius | 20.36 | 22.79 | -2.43 | 2.43 | light/flat |
| 395 | button.glass.extraLarge | edge.top.rim | 17.7 | 8 | 9.7 | 2.42 | light/flat |
| 396 | button.borderedProminent.extraLarge | ink.stroke | 1.51 | 1.86 | -0.35 | 2.33 | dark/picture |
| 397 | glass.clear.capsule | ink.stroke | 1.333 | 0.993 | 0.34 | 2.27 | light/flat |
| 398 | button.glass.extraLarge | edge.bottom.rim | 16.9 | 8 | 8.9 | 2.23 | light/flat |
| 399 | button.glass.disabled.extraLarge | edge.bottom.rim | 16.9 | 8 | 8.9 | 2.23 | light/flat |
| 400 | searchfield | radius | 14.68 | 12.49 | 2.19 | 2.19 | dark/picture |
| 401 | button.glass.cjk | ink.colour | (18, 0, 0) | (5, 4, 2) | 6.55 | 2.18 | light/picture |
| 402 | press.segmented | body.deltaE | (112, 112, 112) | (122, 123, 125) | 4.3 | 2.15 | light/flat/press.segmented |
| 403 | menu | body.deltaE | (151, 151, 151) | (164, 164, 164) | 4.03 | 2.02 | dark/flat/menu |
| 404 | button.glass.regular | height | 26 | 24 | 2 | 2 | light/flat |
| 405 | button.glass.regular | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 406 | button.glass.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 407 | button.glass.regular | ink.left | 14 | 12 | 2 | 2 | light/picture |
| 408 | button.glass.large | height | 30 | 28 | 2 | 2 | light/flat |
| 409 | button.glass.large | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 410 | button.glass.large | width | 71 | 69 | 2 | 2 | light/flat |
| 411 | button.glass.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 412 | button.glass.extraLarge | height | 38 | 36 | 2 | 2 | light/flat |
| 413 | button.glass.extraLarge | ink.width | 39 | 43 | -4 | 2 | dark/flat |
| 414 | button.glass.extraLarge | ink.height | 9 | 10 | -1 | 2 | dark/picture |
| 415 | button.glassProminent.regular | height | 26 | 24 | 2 | 2 | light/flat |
| 416 | button.glassProminent.regular | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 417 | button.glassProminent.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 418 | button.glassProminent.large | height | 30 | 28 | 2 | 2 | light/flat |
| 419 | button.glassProminent.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 420 | button.glassProminent.large | ink.left | 16 | 14 | 2 | 2 | dark/flat |
| 421 | button.glassProminent.extraLarge | height | 38 | 36 | 2 | 2 | light/flat |
| 422 | button.bordered.regular | ink.height | 10 | 9 | 1 | 2 | light/picture |
| 423 | button.bordered.regular | width | 65 | 63 | 2 | 2 | light/flat |
| 424 | button.bordered.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 425 | button.bordered.large | ink.height | 9 | 10 | -1 | 2 | dark/picture |
| 426 | button.bordered.large | width | 67 | 69 | -2 | 2 | dark/picture |
| 427 | button.bordered.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 428 | button.bordered.extraLarge | ink.height | 9 | 10 | -1 | 2 | light/flat |
| 429 | button.borderedProminent.regular | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 430 | button.borderedProminent.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 431 | button.borderedProminent.large | width | 69 | 71 | -2 | 2 | light/flat |
| 432 | button.borderedProminent.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 433 | button.plain.regular | ink.height | 10 | 9 | 1 | 2 | light/picture |
| 434 | button.glass.destructive.regular | height | 26 | 24 | 2 | 2 | light/flat |
| 435 | button.glass.destructive.regular | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 436 | button.glass.destructive.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 437 | button.glass.destructive.regular | ink.left | 14 | 12 | 2 | 2 | light/picture |
| 438 | button.glass.destructive.large | height | 30 | 28 | 2 | 2 | light/flat |
| 439 | button.glass.destructive.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 440 | button.glass.destructive.extraLarge | height | 38 | 36 | 2 | 2 | light/flat |
| 441 | button.glass.destructive.extraLarge | ink.width | 39 | 43 | -4 | 2 | dark/flat |
| 442 | button.glass.destructive.extraLarge | ink.height | 9 | 10 | -1 | 2 | dark/picture |
| 443 | button.glass.disabled.regular | height | 26 | 24 | 2 | 2 | light/flat |
| 444 | button.glass.disabled.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 445 | button.glass.disabled.regular | ink.left | 15 | 13 | 2 | 2 | dark/flat |
| 446 | button.glass.disabled.large | height | 30 | 28 | 2 | 2 | light/flat |
| 447 | button.glass.disabled.large | width | 71 | 69 | 2 | 2 | light/flat |
| 448 | button.glass.disabled.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 449 | button.glass.disabled.large | ink.left | 17 | 15 | 2 | 2 | dark/flat |
| 450 | button.glass.disabled.extraLarge | height | 38 | 36 | 2 | 2 | light/flat |
| 451 | button.glass.disabled.extraLarge | ink.height | 9 | 10 | -1 | 2 | light/flat |
| 452 | button.glass.disabled.extraLarge | ink.left | 21 | 19 | 2 | 2 | dark/flat |
| 453 | button.glassProminent.disabled.regular | height | 26 | 24 | 2 | 2 | light/flat |
| 454 | button.glassProminent.disabled.regular | ink.width | 34 | 38 | -4 | 2 | dark/flat |
| 455 | button.glassProminent.disabled.regular | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 456 | button.glassProminent.disabled.regular | ink.left | 15 | 13 | 2 | 2 | dark/flat |
| 457 | button.glassProminent.disabled.large | height | 30 | 28 | 2 | 2 | light/flat |
| 458 | button.glassProminent.disabled.large | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 459 | button.glassProminent.disabled.large | ink.left | 17 | 15 | 2 | 2 | dark/flat |
| 460 | button.glassProminent.disabled.extraLarge | height | 38 | 36 | 2 | 2 | light/flat |
| 461 | button.glassProminent.disabled.extraLarge | ink.left | 21 | 19 | 2 | 2 | dark/flat |
| 462 | toggle.checkbox.off | height | 16 | 14 | 2 | 2 | light/flat |
| 463 | toggle.checkbox.off | width | 60 | 58 | 2 | 2 | light/picture |
| 464 | toggle.checkbox.on | height | 16 | 14 | 2 | 2 | light/flat |
| 465 | toggle.checkbox.on | width | 60 | 58 | 2 | 2 | light/picture |
| 466 | picker.menu | ink.baseline | 8 | 7 | 1 | 2 | light/picture |
| 467 | picker.menu.disabled | shadow.reach | 4 | 0 | 4 | 2 | light/flat |
| 468 | textfield.automatic | height | 26 | 28 | -2 | 2 | light/flat |
| 469 | searchfield | height | 26 | 28 | -2 | 2 | light/flat |
| 470 | searchfield | ink.baseline | 7 | 6 | 1 | 2 | light/flat |
| 471 | disclosure.closed | ink.width | 50 | 54 | -4 | 2 | dark/picture |
| 472 | disclosure.closed | ink.height | 9 | 10 | -1 | 2 | dark/picture |
| 473 | button.glass.cjk | height | 30 | 28 | 2 | 2 | light/flat |
| 474 | textfield.cjk | height | 26 | 28 | -2 | 2 | light/flat |
| 475 | label.cjk | ink.height | 13 | 14 | -1 | 2 | light/flat |
| 476 | label.cjk | ink.baseline | 6 | 7 | -1 | 2 | light/flat |
| 477 | glass.clear.rect | width | 242 | 240 | 2 | 2 | light/flat |
| 478 | glass.clear.rect | ink.left | 106 | 104 | 2 | 2 | dark/flat |
| 479 | glass.regular.capsule | height | 46 | 44 | 2 | 2 | light/flat |
| 480 | glass.regular.capsule | ink.height | 13 | 12 | 1 | 2 | light/flat |
| 481 | glass.regular.capsule | width | 162 | 160 | 2 | 2 | light/flat |
| 482 | glass.regular.capsule | ink.baseline | 8 | 7 | 1 | 2 | light/flat |
| 483 | glass.regular.capsule | ink.left | 58 | 56 | 2 | 2 | dark/picture |
| 484 | glass.clear.capsule | ink.height | 13 | 12 | 1 | 2 | light/flat |
| 485 | glass.clear.capsule | width | 162 | 160 | 2 | 2 | light/flat |
| 486 | glass.clear.capsule | ink.baseline | 8 | 7 | 1 | 2 | light/flat |
| 487 | glass.clear.capsule | ink.left | 58 | 56 | 2 | 2 | dark/flat |
| 488 | glass.container.fusion | height | 66 | 64 | 2 | 2 | light/flat |
| 489 | glass.container.fusion | width | 136 | 134 | 2 | 2 | light/flat |
| 490 | glass.regular.circle | height | 66 | 64 | 2 | 2 | light/flat |
| 491 | glass.regular.circle | width | 66 | 64 | 2 | 2 | light/flat |
| 492 | press.button.glass | height | 30 | 28 | 2 | 2 | light/flat |
| 493 | press.button.glass | ink.height | 10 | 9 | 1 | 2 | light/flat |
| 494 | press.button.glass | width | 71 | 69 | 2 | 2 | light/flat |
| 495 | press.button.glass | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 496 | press.button.glassProminent | height | 30 | 28 | 2 | 2 | light/flat |
| 497 | press.button.glassProminent | ink.width | 39 | 43 | -4 | 2 | light/flat/press.button.glassProminent |
| 498 | press.button.glassProminent | ink.baseline | 5 | 4 | 1 | 2 | light/flat |
| 499 | press.button.glassProminent | ink.left | 16 | 14 | 2 | 2 | dark/flat |
| 500 | textfield.roundedBorder | body.deltaE | (40, 40, 40) | (38, 40, 46) | 3.96 | 1.98 | dark/flat |
| 501 | textfield.roundedBorder.placeholder | body.deltaE | (40, 40, 40) | (38, 40, 46) | 3.96 | 1.98 | dark/flat |
| 502 | textfield.automatic | body.deltaE | (40, 40, 40) | (38, 40, 46) | 3.96 | 1.98 | dark/flat |
| 503 | searchfield | body.deltaE | (40, 40, 40) | (38, 40, 46) | 3.96 | 1.98 | dark/flat |
| 504 | textfield.cjk | body.deltaE | (40, 40, 40) | (38, 40, 46) | 3.96 | 1.98 | dark/flat |
| 505 | picker.segmented.disabled | opacity | 0.622 | 0.72 | -0.098 | 1.96 | light/picture |
| 506 | glass.clear.rect | radius | 15.11 | 17.07 | -1.96 | 1.96 | light/flat |
| 507 | button.glass.cjk | ink.stroke | 1.368 | 1.656 | -0.288 | 1.92 | dark/flat |
| 508 | glass.clear.rect | ink.stroke | 1.293 | 1.018 | 0.275 | 1.83 | light/flat |
| 509 | glass.regular.circle | radius | 30.37 | 32.18 | -1.81 | 1.81 | dark/flat |
| 510 | button.glass.disabled.regular | ink.stroke | 1.124 | 1.39 | -0.266 | 1.77 | dark/flat |
| 511 | button.glass.large | ink.stroke | 1.314 | 1.568 | -0.254 | 1.69 | dark/picture |
| 512 | picker.menu | ink.stroke | 1.035 | 1.272 | -0.237 | 1.58 | dark/picture |
| 513 | button.borderedProminent.large | ink.stroke | 1.51 | 1.745 | -0.235 | 1.57 | dark/picture |
| 514 | button.glass.destructive.large | radius | 14.16 | 12.59 | 1.57 | 1.57 | light/flat |
| 515 | glass.container.fusion | radius | 30.34 | 31.87 | -1.53 | 1.53 | dark/flat |
| 516 | button.glass.destructive.large | ink.stroke | 1.316 | 1.544 | -0.228 | 1.52 | dark/picture |
| 517 | button.glassProminent.large | ink.width | 39 | 42 | -3 | 1.5 | dark/flat |
| 518 | button.borderedProminent.large | ink.width | 39 | 42 | -3 | 1.5 | light/picture |
| 519 | label.cjk | ink.width | 104 | 107 | -3 | 1.5 | dark/picture |
| 520 | button.glass.destructive.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 521 | button.glass.disabled.extraLarge | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | light/picture |
| 522 | button.glassProminent.disabled.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 523 | button.glass.destructive.extraLarge | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | light/picture |
| 524 | press.button.glass | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | light/picture |
| 525 | button.borderedProminent.large | radius | 12.02 | 13.41 | -1.39 | 1.39 | light/flat |
| 526 | button.glass.extraLarge | radius | 16.3 | 17.67 | -1.37 | 1.37 | dark/flat |
| 527 | button.glass.disabled.extraLarge | radius | 16.3 | 17.67 | -1.37 | 1.37 | dark/flat |
| 528 | button.glassProminent.large | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | dark/picture |
| 529 | button.glassProminent.extraLarge | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | light/picture |
| 530 | button.glass.disabled.regular | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | light/picture |
| 531 | button.glass.disabled.large | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | light/picture |
| 532 | button.glassProminent.disabled.regular | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | light/picture |
| 533 | sheet | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | light/picture/sheet |
| 534 | press.button.glassProminent | shadow.depth | -2.7 | 0 | -2.7 | 1.35 | dark/picture |
| 535 | button.borderedProminent.extraLarge | edge.top.rim | -0 | 5.3 | -5.3 | 1.32 | light/picture |
| 536 | button.glass.destructive.extraLarge | radius | 17.9 | 16.58 | 1.32 | 1.32 | light/picture |
| 537 | label.cjk | ink.stroke | 1.584 | 1.78 | -0.196 | 1.31 | dark/picture |
| 538 | button.glass.regular | shadow.depth | -2.6 | 0 | -2.6 | 1.3 | light/picture |
| 539 | glass.regular.capsule | ink.stroke | 1.188 | 0.993 | 0.195 | 1.3 | light/flat |
| 540 | button.glassProminent.disabled.large | radius | 13.86 | 12.59 | 1.27 | 1.27 | light/picture |
| 541 | button.glass.extraLarge | shadow.depth | -2.5 | 0 | -2.5 | 1.25 | light/picture |
| 542 | button.borderedProminent.extraLarge | edge.bottom.rim | -0 | 5 | -5 | 1.25 | light/flat |
| 543 | glass.regular.rect | ink.stroke | 1.223 | 1.036 | 0.187 | 1.25 | light/flat |
| 544 | button.borderedProminent.regular | ink.stroke | 1.51 | 1.325 | 0.185 | 1.23 | light/flat |
| 545 | button.borderedProminent.large | edge.top.rim | -0 | 4.9 | -4.9 | 1.23 | light/picture |
| 546 | button.glass.large | shadow.depth | -2.4 | 0 | -2.4 | 1.2 | dark/picture |
| 547 | button.plain.extraLarge | edge.bottom.rim | -3.2 | 1.6 | -4.8 | 1.2 | dark/picture |
| 548 | button.glass.cjk | shadow.depth | -2.4 | 0 | -2.4 | 1.2 | dark/picture |
| 549 | picker.menu | edge.top.rim | 0 | 4.7 | -4.7 | 1.18 | light/flat |
| 550 | button.glassProminent.disabled.extraLarge | shadow.depth | -2.3 | 0 | -2.3 | 1.15 | light/picture |
| 551 | picker.menu | edge.bottom.rim | 0 | 4.6 | -4.6 | 1.15 | light/flat |
| 552 | glass.regular.capsule | shadow.depth | -2.3 | 0 | -2.3 | 1.15 | light/picture |
| 553 | alert | shadow.depth | -2.3 | 0 | -2.3 | 1.15 | light/picture/alert |
| 554 | button.bordered.large | radius | 14.48 | 13.35 | 1.13 | 1.13 | dark/flat |
| 555 | button.glassProminent.extraLarge | radius | 15.64 | 16.75 | -1.11 | 1.11 | dark/picture |
| 556 | button.glassProminent.disabled.extraLarge | radius | 15.64 | 16.75 | -1.11 | 1.11 | dark/picture |
| 557 | button.glassProminent.regular | shadow.depth | -2.2 | 0 | -2.2 | 1.1 | light/picture |
| 558 | glass.regular.capsule | radius | 20.81 | 21.88 | -1.07 | 1.07 | dark/flat |
| 559 | button.borderedProminent.extraLarge | radius | 16.01 | 17.07 | -1.06 | 1.06 | light/flat |
| 560 | button.borderedProminent.regular | edge.top.rim | -0 | 4.2 | -4.2 | 1.05 | light/picture |
| 561 | button.glass.destructive.regular | shadow.depth | -2.1 | 0 | -2.1 | 1.05 | light/picture |
| 562 | button.glass.cjk | radius | 11.72 | 12.77 | -1.05 | 1.05 | dark/picture |
| 563 | button.glass.disabled.large | radius | 11.57 | 12.59 | -1.02 | 1.02 | dark/picture |
| 564 | button.glass.regular | ink.width | 39 | 37 | 2 | 1 | light/flat |
| 565 | button.glass.large | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 566 | button.glass.extraLarge | width | 79 | 80 | -1 | 1 | light/flat |
| 567 | button.glass.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 568 | button.glassProminent.regular | ink.left | 14 | 13 | 1 | 1 | light/flat |
| 569 | button.glassProminent.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 570 | button.borderedProminent.regular | width | 65 | 64 | 1 | 1 | light/flat |
| 571 | button.borderedProminent.large | ink.left | 15 | 14 | 1 | 1 | light/picture |
| 572 | button.plain.regular | ink.baseline | 4.5 | 4 | 0.5 | 1 | light/flat |
| 573 | button.glass.destructive.regular | ink.width | 39 | 37 | 2 | 1 | light/flat |
| 574 | button.glass.destructive.large | width | 71 | 70 | 1 | 1 | light/flat |
| 575 | button.glass.destructive.large | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 576 | button.glass.destructive.extraLarge | width | 79 | 80 | -1 | 1 | light/flat |
| 577 | button.glass.destructive.extraLarge | ink.left | 20 | 19 | 1 | 1 | light/flat |
| 578 | button.glass.disabled.extraLarge | width | 79 | 80 | -1 | 1 | light/flat |
| 579 | searchfield | ink.width | 58 | 60 | -2 | 1 | light/flat |
| 580 | disclosure.closed | height | 10 | 11 | -1 | 1 | dark/picture |
| 581 | disclosure.closed | ink.baseline | 5 | 4.5 | 0.5 | 1 | dark/picture |
| 582 | button.glass.cjk | ink.width | 50 | 48 | 2 | 1 | light/flat |
| 583 | button.glass.cjk | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 584 | label.cjk | ink.left | 1 | 0 | 1 | 1 | light/flat |
| 585 | glass.container.fusion | shadow.reach | 2 | 0 | 2 | 1 | dark/picture |
| 586 | press.button.glass | ink.width | 39 | 41 | -2 | 1 | light/flat/press.button.glass |
| 587 | press.button.glass | ink.left | 16 | 15 | 1 | 1 | light/flat |
| 588 | button.glassProminent.large | radius | 13.65 | 12.68 | 0.97 | 0.97 | light/picture |
| 589 | button.glass.large | radius | 13.82 | 12.86 | 0.96 | 0.96 | light/picture |
| 590 | picker.segmented.disabled | body.deltaE | (117, 117, 117) | (119, 120, 123) | 1.84 | 0.92 | light/flat |
| 591 | button.glass.regular | ink.stroke | 1.272 | 1.144 | 0.128 | 0.85 | light/flat |
| 592 | glass.regular.circle | shadow.depth | -1.7 | 0 | -1.7 | 0.85 | dark/picture |
| 593 | button.glass.destructive.regular | ink.stroke | 1.272 | 1.146 | 0.126 | 0.84 | light/flat |
| 594 | picker.segmented | body.deltaE | (120, 120, 120) | (122, 123, 125) | 1.63 | 0.81 | light/flat |
| 595 | button.borderedProminent.regular | edge.bottom.rim | -0 | -3.1 | 3.1 | 0.78 | light/picture |
| 596 | button.glass.destructive.regular | ink.colour | (7, 0, 0) | (2, 1, 1) | 2.29 | 0.76 | light/picture |
| 597 | button.borderedProminent.large | edge.bottom.rim | -0 | 2.6 | -2.6 | 0.65 | light/flat |
| 598 | glass.container.fusion | shadow.depth | -1.3 | 0 | -1.3 | 0.65 | dark/picture |
| 599 | textfield.roundedBorder.placeholder | ink.stroke | 1.384 | 1.29 | 0.094 | 0.63 | dark/picture |
| 600 | textfield.automatic | ink.stroke | 1.291 | 1.206 | 0.085 | 0.57 | dark/picture |
| 601 | textfield.cjk | ink.stroke | 1.376 | 1.29 | 0.086 | 0.57 | dark/flat |
| 602 | button.bordered.extraLarge | radius | 18.19 | 17.67 | 0.52 | 0.52 | dark/flat |
| 603 | button.glass.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 604 | button.glassProminent.regular | ink.width | 39 | 38 | 1 | 0.5 | light/flat |
| 605 | button.borderedProminent.regular | ink.width | 39 | 38 | 1 | 0.5 | light/flat |
| 606 | button.plain.regular | ink.width | 38 | 37 | 1 | 0.5 | light/flat |
| 607 | button.glass.destructive.large | ink.width | 39 | 40 | -1 | 0.5 | light/flat |
| 608 | textfield.roundedBorder.placeholder | ink.width | 70 | 71 | -1 | 0.5 | light/flat |
| 609 | glass.clear.rect | ink.width | 32 | 31 | 1 | 0.5 | light/flat |
| 610 | glass.regular.capsule | ink.width | 47 | 48 | -1 | 0.5 | dark/picture |
| 611 | glass.clear.capsule | ink.width | 47 | 48 | -1 | 0.5 | dark/flat |
| 612 | glass.clear.rect | ink.colour | (6, 3, 0) | (4, 4, 3) | 1.37 | 0.46 | light/picture |
| 613 | glass.regular.rect | ink.colour | (4, 1, 0) | (8, 8, 7) | 1.32 | 0.44 | light/picture |
| 614 | searchfield | ink.stroke | 1.216 | 1.153 | 0.063 | 0.42 | dark/picture |
| 615 | textfield.roundedBorder | ink.stroke | 1.264 | 1.206 | 0.058 | 0.39 | dark/flat |
| 616 | picker.menu.disabled | ink.stroke | 1 | 1.057 | -0.057 | 0.38 | light/picture |
| 617 | textfield.roundedBorder.placeholder | edge.top.rim | 1 | -0.1 | 1.1 | 0.28 | dark/picture |
| 618 | glass.clear.capsule | ink.colour | (0, 1, 3) | (2, 2, 2) | 0.77 | 0.26 | light/picture |
| 619 | textfield.automatic | edge.top.rim | 1 | -0 | 1 | 0.25 | dark/picture |
| 620 | textfield.roundedBorder.placeholder | edge.bottom.rim | 0.8 | -0.1 | 0.9 | 0.23 | dark/picture |
| 621 | button.glass.destructive.large | ink.colour | (0, 0, 0) | (3, 2, 2) | 0.65 | 0.22 | light/flat |
| 622 | textfield.roundedBorder | edge.top.rim | 0.8 | 0 | 0.8 | 0.2 | light/picture |
| 623 | button.glass.large | ink.colour | (1, 1, 1) | (4, 4, 4) | 0.51 | 0.17 | light/picture |
| 624 | button.plain.large | edge.bottom.rim | -3.6 | -2.9 | -0.7 | 0.17 | dark/picture |
| 625 | textfield.roundedBorder | edge.bottom.rim | 0.7 | -0 | 0.7 | 0.17 | dark/picture |
| 626 | textfield.cjk | edge.top.rim | 0.5 | -0.1 | 0.6 | 0.15 | dark/picture |
| 627 | textfield.cjk | edge.bottom.rim | 0.5 | -0.1 | 0.6 | 0.15 | dark/picture |
| 628 | glass.clear.rect | shadow.depth | -0.3 | 0 | -0.3 | 0.15 | light/picture |
| 629 | searchfield | edge.top.rim | 0.6 | 0.1 | 0.5 | 0.12 | light/picture |
| 630 | glass.regular.capsule | ink.colour | (0, 0, 0) | (2, 2, 2) | 0.37 | 0.12 | light/picture |
| 631 | button.glass.regular | ink.colour | (1, 1, 0) | (2, 2, 2) | 0.33 | 0.11 | light/picture |
| 632 | textfield.automatic | edge.bottom.rim | 0.4 | -0 | 0.4 | 0.1 | dark/picture |
| 633 | searchfield | edge.bottom.rim | -0.4 | -0.1 | -0.3 | 0.07 | dark/picture |
| 634 | button.glass.extraLarge | ink.colour | (0, 1, 1) | (0, 0, 0) | 0.16 | 0.05 | light/picture |
| 635 | button.bordered.regular | shadow.depth | -0.1 | 0 | -0.1 | 0.05 | light/picture |
| 636 | button.borderedProminent.large | shadow.depth | -0.1 | 0 | -0.1 | 0.05 | light/picture |
| 637 | button.glass.destructive.extraLarge | ink.colour | (254, 254, 254) | (255, 255, 255) | 0.08 | 0.03 | dark/flat |
| 638 | button.glass.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 639 | button.glassProminent.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 640 | button.glassProminent.large | width | 71 | 71 | 0 | 0 | light/flat |
| 641 | button.glassProminent.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 642 | button.glassProminent.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 643 | button.bordered.regular | height | 24 | 24 | 0 | 0 | light/flat |
| 644 | button.bordered.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 645 | button.bordered.large | height | 28 | 28 | 0 | 0 | light/flat |
| 646 | button.bordered.large | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 647 | button.bordered.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 648 | button.bordered.extraLarge | height | 36 | 36 | 0 | 0 | light/flat |
| 649 | button.bordered.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 650 | button.bordered.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 651 | button.bordered.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 652 | button.borderedProminent.regular | height | 24 | 24 | 0 | 0 | light/flat |
| 653 | button.borderedProminent.regular | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 654 | button.borderedProminent.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 655 | button.borderedProminent.regular | ink.left | 13 | 13 | 0 | 0 | light/flat |
| 656 | button.borderedProminent.large | height | 28 | 28 | 0 | 0 | light/flat |
| 657 | button.borderedProminent.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 658 | button.borderedProminent.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 659 | button.borderedProminent.extraLarge | height | 36 | 36 | 0 | 0 | light/flat |
| 660 | button.borderedProminent.extraLarge | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 661 | button.borderedProminent.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 662 | button.borderedProminent.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 663 | button.borderedProminent.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 664 | button.borderedProminent.extraLarge | ink.left | 19 | 19 | 0 | 0 | light/flat |
| 665 | button.plain.regular | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 666 | button.plain.regular | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 667 | button.plain.large | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 668 | button.plain.large | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 669 | button.plain.extraLarge | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 670 | button.plain.extraLarge | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 671 | button.glass.destructive.large | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 672 | button.glass.destructive.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 673 | button.glass.disabled.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 674 | button.glass.disabled.large | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 675 | button.glass.disabled.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 676 | button.glassProminent.disabled.regular | ink.height | 9 | 9 | 0 | 0 | light/flat |
| 677 | button.glassProminent.disabled.large | width | 71 | 71 | 0 | 0 | light/flat |
| 678 | button.glassProminent.disabled.extraLarge | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 679 | picker.menu | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 680 | picker.menu | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 681 | textfield.roundedBorder | ink.width | 25 | 25 | 0 | 0 | light/flat |
| 682 | textfield.roundedBorder | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 683 | textfield.roundedBorder | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 684 | textfield.roundedBorder | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 685 | textfield.roundedBorder | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 686 | textfield.roundedBorder.placeholder | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 687 | textfield.roundedBorder.placeholder | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 688 | textfield.roundedBorder.placeholder | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 689 | textfield.roundedBorder.placeholder | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 690 | textfield.automatic | ink.width | 25 | 25 | 0 | 0 | light/flat |
| 691 | textfield.automatic | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 692 | textfield.automatic | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 693 | textfield.automatic | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 694 | textfield.automatic | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 695 | searchfield | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 696 | searchfield | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 697 | disclosure.closed | ink.left | 0 | 0 | 0 | 0 | light/flat |
| 698 | textfield.cjk | ink.width | 64 | 64 | 0 | 0 | light/flat |
| 699 | textfield.cjk | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 700 | textfield.cjk | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 701 | textfield.cjk | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 702 | textfield.cjk | ink.baseline | 7 | 7 | 0 | 0 | light/flat |
| 703 | picker.menu.disabled | ink.baseline | 7 | 7 | 0 | 0 | light/picture |
| 704 | glass.regular.rect | ink.width | 45 | 45 | 0 | 0 | light/flat |
| 705 | glass.regular.rect | ink.height | 13 | 13 | 0 | 0 | light/flat |
| 706 | glass.clear.rect | height | 100 | 100 | 0 | 0 | light/flat |
| 707 | glass.clear.rect | ink.height | 10 | 10 | 0 | 0 | light/flat |
| 708 | glass.clear.rect | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 709 | glass.clear.rect | ink.baseline | 5 | 5 | 0 | 0 | light/flat |
| 710 | glass.clear.capsule | height | 44 | 44 | 0 | 0 | light/flat |
| 711 | glass.clear.capsule | shadow.depth | 0 | 0 | 0 | 0 | light/flat |
| 712 | glass.clear.capsule | shadow.reach | 0 | 0 | 0 | 0 | light/flat |
| 713 | sidebar | height | 720 | 720 | 0 | 0 | light/flat |
| 714 | sidebar | width | 220 | 220 | 0 | 0 | light/flat |
| 715 | toolbar.group | width | 460 | 460 | 0 | 0 | light/flat |
| 716 | sheet | width | 360 | 360 | 0 | 0 | light/flat/sheet |
| 717 | alert | width | 260 | 260 | 0 | 0 | light/flat/alert |
| 718 | menu | scrim | 0 | 0 | 0 | 0 | light/flat/menu |
| 719 | press.button.glassProminent | ink.height | 10 | 10 | 0 | 0 | light/flat |

## Per slot (flat backdrop)

| slot | theme | box N / W | radius N / W | ink h N / W | stroke N / W | body N / W (ΔE) | edge top rows 0–3 N / W | shadow N / W | opacity N / W |
|---|---|---|---|---|---|---|---|---|---|
| button.glass.mini | light | 48×15 / – | 4.51 / – | 7 / – | 0.977 / – | – | (-88, 22, 4, 1) / – | -1 / – | – / – |
| button.glass.small | light | 57×22 / – | 4.83 / – | 8 / – | 1.095 / – | – | (-87, 22, 5, 2) / – | -1 / – | – / – |
| button.glass.regular | light | 67×26 / 63×24 | 5.39 / 12.86 | 10 / 9 | 1.272 / 1.144 | (196, 196, 196) / (137, 137, 137) (17.43) | (-87, 23, 5, 2) / (59, 4, 0, 0) | -1 / 0 | – / – |
| button.glass.large | light | 71×30 / 69×28 | 14.16 / 14.96 | 10 / 9 | 1.27 / 1.199 | (196, 196, 196) / (137, 137, 137) (17.43) | (-86, 21, 5, 2) / (59, 4, 0, 0) | -1 / 0 | – / – |
| button.glass.extraLarge | light | 79×38 / 80×36 | 17.8 / 19.06 | 10 / 10 | 1.266 / 1.359 | (196, 196, 196) / (137, 137, 137) (17.39) | (-86, 18, 6, 2) / (59, 8, 0, 0) | -1 / 0 | – / – |
| button.glassProminent.mini | light | 48×15 / – | 3.74 / – | 7 / – | 0.886 / – | – | (-20, 25, 4, 1) / – | -1 / – | – / – |
| button.glassProminent.small | light | 57×22 / – | 4.83 / – | 8 / – | 0.876 / – | – | (-19, 26, 5, 2) / – | -1 / – | – / – |
| button.glassProminent.regular | light | 67×26 / 64×24 | 5.29 / 11.01 | 10 / 9 | 1.011 / 1.325 | (0, 119, 240) / (107, 126, 166) (11.88) | (-19, 27, 6, 3) / (36, 2, 0, 0) | -1 / 0 | – / – |
| button.glassProminent.large | light | 71×30 / 71×28 | 13.69 / 13.41 | 10 / 10 | 1.013 / 1.406 | (0, 118, 240) / (107, 126, 166) (11.88) | (-18, 26, 6, 4) / (36, 2, 0, 0) | -1 / 0 | – / – |
| button.glassProminent.extraLarge | light | 79×38 / 82×36 | 17.67 / 17.07 | 10 / 10 | 1.011 / 1.541 | (0, 118, 239) / (107, 126, 166) (11.88) | (-18, 25, 6, 4) / (36, 5, 0, 0) | -1 / 0 | – / – |
| button.bordered.mini | light | 46×13 / – | 4.57 / – | 7 / – | 0.882 / – | – | (0, 0, 0, -3) / – | 0 / – | – / – |
| button.bordered.small | light | 55×20 / – | 5.29 / – | 8 / – | 0.887 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.bordered.regular | light | 65×24 / 63×24 | 6.11 / 12.86 | 9 / 9 | 1.051 / 1.144 | (120, 120, 120) / (137, 137, 137) (6.42) | (0, 0, 0, 0) / (59, 4, 0, 0) | 0 / 0 | – / – |
| button.bordered.large | light | 69×28 / 69×28 | 14.48 / 14.96 | 9 / 9 | 1.051 / 1.199 | (120, 120, 120) / (137, 137, 137) (6.42) | (0, 0, 0, 0) / (59, 4, 0, 0) | 0 / 0 | – / – |
| button.bordered.extraLarge | light | 77×36 / 80×36 | 18.69 / 19.06 | 9 / 10 | 1.051 / 1.359 | (120, 120, 120) / (137, 137, 137) (6.43) | (0, 0, 0, 0) / (59, 8, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.mini | light | 46×13 / – | 2.16 / – | 7 / – | 1.1 / – | – | (-0, -0, -0, 11) / – | 0 / – | – / – |
| button.borderedProminent.small | light | 55×20 / – | 3.4 / – | 8 / – | 1.266 / – | – | (-0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.regular | light | 65×24 / 64×24 | 3.74 / 11.01 | 10 / 9 | 1.51 / 1.325 | (0, 122, 255) / (107, 126, 166) (12.32) | (-0, -0, -0, -0) / (36, 2, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.large | light | 69×28 / 71×28 | 12.02 / 13.41 | 10 / 10 | 1.51 / 1.406 | (0, 122, 255) / (107, 126, 166) (12.31) | (0, -0, -0, -0) / (36, 2, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | light | 77×36 / 82×36 | 16.01 / 17.07 | 10 / 10 | 1.51 / 1.541 | (0, 122, 255) / (107, 126, 166) (12.32) | (1, -0, -0, -0) / (36, 5, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | light | 29×7 / – | – / – | 7 / – | 1.293 / – | – | (nan, nan, nan, nan) / – | -0.6 / – | – / – |
| button.plain.small | light | 34×8 / – | – / – | 8 / – | 1.93 / – | – | (nan, nan, nan, nan) / – | -0.9 / – | – / – |
| button.plain.regular | light | 39×11 / 63×24 | – / 12.86 | 9 / 9 | 1.49 / 1.214 | – | (nan, nan, nan, nan) / (59, 4, 0, 0) | 0 / 0 | – / – |
| button.plain.large | light | 39×11 / 69×28 | – / 14.96 | 9 / 9 | 1.49 / 1.308 | – | (nan, nan, nan, nan) / (59, 4, 0, 0) | 0 / 0 | – / – |
| button.plain.extraLarge | light | 39×11 / 80×36 | – / 19.06 | 9 / 10 | 1.49 / 1.46 | – | (nan, nan, nan, nan) / (59, 8, 0, 0) | 0 / 0 | – / – |
| button.glass.destructive.mini | light | 48×15 / – | 4.51 / – | 7 / – | 0.977 / – | – | (-88, 22, 4, 1) / – | -1 / – | – / – |
| button.glass.destructive.small | light | 57×22 / – | 4.83 / – | 8 / – | 1.095 / – | – | (-87, 22, 5, 2) / – | -1 / – | – / – |
| button.glass.destructive.regular | light | 67×26 / 63×24 | 5.39 / 11.5 | 10 / 9 | 1.272 / 1.146 | (196, 196, 196) / (170, 106, 109) (30.43) | (-87, 23, 5, 2) / (36, 2, 0, 0) | -1 / 0 | – / – |
| button.glass.destructive.large | light | 71×30 / 70×28 | 14.16 / 12.59 | 10 / 10 | 1.27 / 1.2 | (196, 196, 196) / (170, 106, 109) (30.45) | (-86, 21, 5, 2) / (36, 3, 0, 0) | -1 / 0 | – / – |
| button.glass.destructive.extraLarge | light | 79×38 / 80×36 | 17.8 / 16.93 | 10 / 10 | 1.266 / 1.361 | (196, 196, 196) / (170, 106, 109) (30.44) | (-86, 18, 6, 2) / (36, 5, 0, 0) | -1 / 0 | – / – |
| button.glass.disabled.mini | light | 48×15 / – | 4.51 / – | 6 / – | 0.891 / – | – | (-88, 22, 4, 1) / – | -1 / – | 0.876 / – |
| button.glass.disabled.small | light | 57×22 / – | 4.83 / – | 8 / – | 0.96 / – | – | (-86, 23, 6, 3) / – | -1 / – | 0.887 / – |
| button.glass.disabled.regular | light | 67×26 / 63×24 | 5.39 / 12.86 | 9 / 9 | 1.086 / 1.13 | (196, 196, 196) / (137, 137, 137) (17.43) | (-87, 23, 5, 2) / (60, 6, 1, 1) | -1 / 0 | 0.896 / 0.67 |
| button.glass.disabled.large | light | 71×30 / 69×28 | 14.16 / 14.96 | 9 / 9 | 1.088 / 1.155 | (196, 196, 196) / (137, 137, 137) (17.42) | (-86, 21, 5, 2) / (59, 5, 0, 0) | -1 / 0 | 0.908 / 0.688 |
| button.glass.disabled.extraLarge | light | 79×38 / 80×36 | 17.8 / 19.06 | 9 / 10 | 1.071 / 1.304 | (196, 196, 196) / (137, 137, 137) (17.39) | (-86, 18, 6, 2) / (59, 8, 0, 0) | -1 / 0 | 0.935 / 0.713 |
| button.glassProminent.disabled.mini | light | 48×15 / – | 4.51 / – | 6 / – | 0.891 / – | – | (-88, 22, 4, 1) / – | -1 / – | 0.442 / – |
| button.glassProminent.disabled.small | light | 57×22 / – | 4.83 / – | 8 / – | 0.96 / – | – | (-86, 23, 6, 3) / – | -1 / – | 0.462 / – |
| button.glassProminent.disabled.regular | light | 67×26 / 64×24 | 5.39 / 11.01 | 9 / 9 | 1.086 / 1.321 | (196, 196, 196) / (107, 126, 166) (26.55) | (-87, 23, 5, 2) / (36, 2, 0, 0) | -1 / 0 | 0.466 / 0.864 |
| button.glassProminent.disabled.large | light | 71×30 / 71×28 | 14.16 / 13.41 | 9 / 9 | 1.088 / 1.402 | (196, 196, 196) / (107, 126, 166) (26.55) | (-86, 21, 5, 2) / (36, 2, 0, 0) | -1 / 0 | 0.465 / 0.88 |
| button.glassProminent.disabled.extraLarge | light | 79×38 / 82×36 | 17.8 / 17.07 | 9 / 10 | 1.071 / 1.537 | (196, 196, 196) / (107, 126, 166) (26.57) | (-86, 18, 6, 2) / (36, 5, 0, 0) | -1 / 0 | 0.48 / 0.898 |
| button.glass.mini | dark | 48×15 / – | 5.06 / – | 7 / – | 1.003 / – | – | (0, 28, 5, 2) / – | -1 / – | – / – |
| button.glass.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.148 / – | – | (0, 30, 6, 4) / – | -1 / – | – / – |
| button.glass.regular | dark | 67×26 / 63×24 | 7.93 / 11.77 | 10 / 9 | 1.318 / 1.393 | (138, 138, 138) / (112, 112, 112) (9.92) | (0, 30, 7, 4) / (39, 1, 0, 0) | -1 / 0 | – / – |
| button.glass.large | dark | 71×28 / 69×28 | 12.49 / 13.35 | 10 / 10 | 1.319 / 1.53 | (137, 137, 137) / (112, 112, 112) (9.9) | (30, 8, 5, 2) / (39, 1, 0, 0) | -1 / 0 | – / – |
| button.glass.extraLarge | dark | 79×36 / 80×36 | 16.3 / 17.67 | 10 / 10 | 1.319 / 1.688 | (137, 137, 137) / (112, 112, 112) (9.73) | (28, 8, 5, 2) / (39, 4, -0, -0) | -1 / 0 | – / – |
| button.glassProminent.mini | dark | 48×15 / – | 5.06 / – | 7 / – | 0.92 / – | – | (0, 23, 3, 1) / – | -1 / – | – / – |
| button.glassProminent.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.064 / – | – | (0, 24, 4, 2) / – | -1 / – | – / – |
| button.glassProminent.regular | dark | 67×26 / 64×24 | 7.93 / 11.01 | 10 / 9 | 1.242 / 1.632 | (0, 142, 255) / (117, 131, 166) (15.73) | (0, 24, 5, 2) / (25, 1, -0, -0) | -1 / 0 | – / – |
| button.glassProminent.large | dark | 71×28 / 71×28 | 12.21 / 12.95 | 10 / 10 | 1.241 / 1.73 | (0, 142, 254) / (117, 131, 166) (15.72) | (24, 5, 3, 2) / (25, 1, 0, 0) | -1 / 0 | – / – |
| button.glassProminent.extraLarge | dark | 79×36 / 82×36 | 16.23 / 16.96 | 10 / 10 | 1.241 / 1.84 | (0, 141, 255) / (117, 131, 166) (15.65) | (23, 6, 3, 2) / (25, 3, 0, 0) | -1 / 0 | – / – |
| button.bordered.mini | dark | 46×13 / – | 3.74 / – | 7 / – | 0.996 / – | – | (0, 0, 0, 6) / – | 0 / – | – / – |
| button.bordered.small | dark | 55×20 / – | 5.29 / – | 8 / – | 1.157 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.bordered.regular | dark | 65×24 / 63×24 | 6.11 / 11.77 | 10 / 9 | 1.311 / 1.393 | (139, 139, 139) / (112, 112, 112) (10.43) | (0, 0, 0, 0) / (39, 1, 0, 0) | 0 / 0 | – / – |
| button.bordered.large | dark | 69×28 / 69×28 | 14.48 / 13.35 | 10 / 10 | 1.311 / 1.53 | (139, 139, 139) / (112, 112, 112) (10.44) | (-0, 0, 0, 0) / (39, 1, 0, 0) | 0 / 0 | – / – |
| button.bordered.extraLarge | dark | 77×36 / 80×36 | 18.19 / 17.67 | 10 / 10 | 1.311 / 1.688 | (139, 139, 139) / (112, 112, 112) (10.43) | (-1, 0, 0, 0) / (39, 4, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.mini | dark | 46×13 / – | 2.16 / – | 7 / – | 1.1 / – | – | (-0, -0, -0, 11) / – | 0 / – | – / – |
| button.borderedProminent.small | dark | 55×20 / – | 3.4 / – | 8 / – | 1.266 / – | – | (-0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.regular | dark | 65×24 / 64×24 | 3.74 / 11.01 | 10 / 9 | 1.51 / 1.632 | (0, 122, 255) / (117, 131, 166) (14.55) | (-0, -0, -0, -0) / (25, 1, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.large | dark | 69×28 / 71×28 | 12.02 / 12.95 | 10 / 10 | 1.51 / 1.73 | (0, 122, 255) / (117, 131, 166) (14.55) | (0, -0, -0, -0) / (25, 1, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | dark | 77×36 / 82×36 | 16.01 / 16.96 | 10 / 10 | 1.51 / 1.84 | (0, 122, 255) / (117, 131, 166) (14.55) | (1, -0, -0, -0) / (25, 3, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | dark | 29×7 / – | – / – | 7 / – | 1.392 / – | – | (nan, nan, nan, nan) / – | 0 / – | – / – |
| button.plain.small | dark | 34×8 / – | 2.61 / – | 4 / – | 1.353 / – | – | (-14, 10, 38, 16) / – | 0 / – | – / – |
| button.plain.regular | dark | 39×11 / 63×24 | – / 11.77 | 10 / 9 | 1.822 / 1.289 | – | (nan, nan, nan, nan) / (39, 1, 0, 0) | 0 / 0 | – / – |
| button.plain.large | dark | 39×11 / 69×28 | – / 13.35 | 10 / 10 | 1.822 / 1.421 | – | (nan, nan, nan, nan) / (39, 1, 0, 0) | 0 / 0 | – / – |
| button.plain.extraLarge | dark | 39×11 / 80×36 | – / 17.67 | 10 / 10 | 1.822 / 1.571 | – | (nan, nan, nan, nan) / (39, 4, 0, 0) | 0 / 0 | – / – |
| button.glass.destructive.mini | dark | 48×15 / – | 5.06 / – | 7 / – | 1.002 / – | – | (0, 28, 5, 2) / – | -1 / – | – / – |
| button.glass.destructive.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.148 / – | – | (0, 30, 6, 4) / – | -1 / – | – / – |
| button.glass.destructive.regular | dark | 67×26 / 63×24 | 7.93 / 11.11 | 10 / 9 | 1.318 / 1.391 | (138, 138, 138) / (166, 106, 108) (20.83) | (0, 30, 7, 4) / (25, 1, 0, 0) | -1 / 0 | – / – |
| button.glass.destructive.large | dark | 71×28 / 70×28 | 12.49 / 12.59 | 10 / 10 | 1.319 / 1.528 | (137, 137, 137) / (166, 106, 108) (20.81) | (30, 8, 5, 2) / (25, 1, 0, 0) | -1 / 0 | – / – |
| button.glass.destructive.extraLarge | dark | 79×36 / 80×36 | 16.3 / 16.96 | 10 / 10 | 1.319 / 1.686 | (137, 137, 137) / (166, 106, 108) (20.76) | (28, 8, 5, 2) / (25, 3, 0, 0) | -1 / 0 | – / – |
| button.glass.disabled.mini | dark | 48×15 / – | 5.06 / – | 6 / – | 0.915 / – | – | (0, 23, -0, -3) / – | -1 / – | 0.715 / – |
| button.glass.disabled.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.002 / – | – | (0, 28, 5, 2) / – | -1 / – | 0.726 / – |
| button.glass.disabled.regular | dark | 67×26 / 63×24 | 7.93 / 11.77 | 9 / 9 | 1.124 / 1.39 | (138, 138, 138) / (112, 112, 112) (9.92) | (0, 29, 6, 3) / (39, 1, 0, 0) | -1 / 0 | 0.72 / 0.657 |
| button.glass.disabled.large | dark | 71×28 / 69×28 | 12.49 / 13.35 | 9 / 9 | 1.118 / 1.528 | (137, 137, 137) / (112, 112, 112) (9.9) | (29, 7, 4, 1) / (39, 1, 0, 0) | -1 / 0 | 0.731 / 0.689 |
| button.glass.disabled.extraLarge | dark | 79×36 / 80×36 | 16.3 / 17.67 | 9 / 10 | 1.159 / 1.684 | (137, 137, 137) / (112, 112, 112) (9.73) | (28, 7, 4, 2) / (39, 4, 0, 0) | -1 / 0 | 0.776 / 0.724 |
| button.glassProminent.disabled.mini | dark | 48×15 / – | 5.06 / – | 6 / – | 0.918 / – | – | (0, 23, -0, -3) / – | -1 / – | 0.178 / – |
| button.glassProminent.disabled.small | dark | 57×22 / – | 6.99 / – | 8 / – | 1.002 / – | – | (0, 28, 5, 2) / – | -1 / – | 0.151 / – |
| button.glassProminent.disabled.regular | dark | 67×26 / 64×24 | 7.93 / 11.01 | 9 / 9 | 1.124 / 1.625 | (138, 138, 138) / (117, 131, 166) (14.4) | (0, 29, 6, 3) / (25, 1, 0, 0) | -1 / 0 | 0.145 / 0.868 |
| button.glassProminent.disabled.large | dark | 71×28 / 71×28 | 12.49 / 12.95 | 9 / 9 | 1.118 / 1.722 | (137, 137, 137) / (117, 131, 166) (14.36) | (29, 7, 4, 1) / (25, 1, 0, 0) | -1 / 0 | 0.132 / 0.883 |
| button.glassProminent.disabled.extraLarge | dark | 79×36 / 82×36 | 16.3 / 16.96 | 9 / 10 | 1.159 / 1.835 | (137, 137, 137) / (117, 131, 166) (14.36) | (28, 7, 4, 2) / (25, 3, 0, 0) | -1 / 0 | 0.118 / 0.902 |
| toggle.switch.off | light | 54×25 / 40×22 | 12.15 / 10.35 | 17 / 16 | 6.212 / 6.832 | (255, 255, 255) / (110, 112, 117) (39.39) | (-140, -141, -75, -59) / (0, -0, 22, 39) | -3.4 / -0.7 | – / – |
| toggle.switch.on | light | 54×25 / 40×22 | 11.52 / 9.28 | 17 / 16 | 5.978 / 6.869 | (255, 255, 255) / (58, 107, 212) (47.11) | (-153, -154, -81, -64) / (0, -0, 23, 42) | -3.5 / -0.7 | – / – |
| toggle.switch.disabled | light | 54×25 / 40×22 | 11.47 / 10.24 | 17 / 16 | 6.192 / 6.858 | (255, 255, 255) / (100, 120, 162) (39.71) | (-143, -144, -76, -60) / (-0, -0, 9, 16) | -3.5 / -0.2 | 0.812 / 0.404 |
| toggle.checkbox.off | light | 59×16 / 58×14 | – / – | 10 / 14 | 1.018 / 2.223 | – | (0, 0, -0, -18) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.on | light | 59×16 / 58×14 | – / – | 16 / 14 | 2.086 / 1.833 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.disabled | light | 59×16 / 58×14 | – / – | – / 9 | – / 1.178 | (116, 116, 116) / (99, 112, 140) (12.5) | (0, 0, 8, 4) / (0, 0, -2, -22) | 0 / 0 | 0.153 / 0.4 |
| stepper | light | 20×24 / 73×28 | 6.11 / 14.96 | 18 / 8 | 1.128 / 1.209 | (116, 116, 116) / (136, 136, 136) (7.89) | (4, 4, 4, -4) / (59, 5, 0, 0) | 0 / 0 | – / – |
| stepper.labelled | light | 82×24 / – | – / – | 19 / – | 1.044 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| slider | light | 220×19 / 84×21 | – / – | 16 / 20 | 6.946 / 6.771 | – | (104, 116, 121, 132) / (nan, nan, nan, nan) | -0.8 / -0.2 | – / – |
| slider.disabled | light | 220×18 / 83×20 | – / – | 16 / 20 | 8.591 / 8.076 | (111, 111, 111) / (100, 120, 163) (16.74) | (106, 118, 123, 134) / (0, 0, 26, 43) | -0.8 / -0.1 | 0.593 / 0.427 |
| picker.segmented | light | 180×24 / 200×28 | 6.11 / 13.09 | 16 / 9 | 4.853 / 0.979 | (120, 120, 120) / (122, 123, 125) (1.63) | (-10, -10, -10, -11) / (-20, -11, 9, 11) | 0 / 0 | – / – |
| picker.segmented.disabled | light | 180×24 / 200×28 | 6.11 / 13.09 | 16 / – | 12.578 / – | (117, 117, 117) / (119, 120, 123) (1.84) | (-1, -2, -2, -2) / (-13, -3, 6, 6) | 0 / 0 | 0.672 / 0.587 |
| picker.menu | light | 100×24 / 95×28 | 6.11 / 14.96 | 12 / 12 | 0.993 / 1.044 | (120, 120, 120) / (137, 137, 137) (6.34) | (0, 0, 0, 0) / (59, 5, 0, 0) | 0 / 0 | – / – |
| picker.menu.disabled | light | 79×13 / 95×28 | – / 14.96 | – / 9 | – / 0.995 | (108, 108, 108) / (128, 128, 128) (7.56) | (10, -2, -4, -3) / (61, 6, 2, 2) | -5 / 0 | 0.658 / 0.725 |
| textfield.roundedBorder | light | 202×26 / 228×28 | 7.78 / 12.59 | 10 / 10 | 1.023 / 1.016 | (237, 237, 237) / (255, 255, 255) (3.68) | (-118, 0, 0, 0) / (-38, 0, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | light | 202×26 / 228×28 | 7.78 / 12.59 | 10 / 10 | 1.044 / 1.028 | (237, 237, 237) / (255, 255, 255) (3.68) | (-118, 0, 0, 0) / (-38, 0, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | light | 202×26 / 228×28 | 7.78 / 12.59 | 10 / 10 | 1.023 / 1.016 | (237, 237, 237) / (255, 255, 255) (3.68) | (-118, 0, 0, 0) / (-38, 0, 0, 0) | 0 / 0 | – / – |
| searchfield | light | 202×26 / 228×28 | 13.48 / 12.59 | 13 / 11 | 0.999 / 0.978 | (237, 237, 237) / (255, 255, 255) (3.7) | (-118, 0, 0, 0) / (-38, 0, 0, 0) | 0 / 0 | – / – |
| disclosure.closed | light | 51×11 / 55×11 | – / – | 10 / 10 | 1.457 / 1.705 | – | (-24, -76, -48, -62) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| disclosure.open | light | 127×31 / 92×34 | – / – | 30 / 33 | 1.307 / 1.347 | – | (-45, -59, -68, -72) / (-61, -68, -78, -83) | 0 / 0 | – / – |
| button.glass.cjk | light | 82×30 / 78×28 | 14.16 / 14.96 | 13 / 11 | 1.282 / 1.202 | (196, 196, 196) / (137, 137, 137) (17.48) | (-87, 22, 5, 2) / (59, 4, 0, 0) | -1 / 0 | – / – |
| textfield.cjk | light | 202×26 / 228×28 | 7.78 / 12.59 | 13 / 13 | 1.061 / 1.037 | (237, 237, 237) / (255, 255, 255) (3.68) | (-118, 0, 0, 0) / (-38, 0, 0, 0) | 0 / 0 | – / – |
| label.cjk | light | 108×14 / 108×14 | – / – | 13 / 14 | 1.316 / 1.242 | – | (0, -3, -30, -26) / (0, -8, -35, -37) | 0 / 0 | – / – |
| toggle.switch.off | dark | 53×25 / 40×22 | 13.32 / 10.35 | 17 / 16 | 7.851 / 6.816 | (238, 238, 238) / (150, 150, 150) (22.47) | (-101, -102, -53, -43) / (-0, -0, 16, 28) | -3.9 / -0.7 | – / – |
| toggle.switch.on | dark | 54×25 / 40×22 | 11.52 / 9.28 | 17 / 16 | 6.145 / 6.879 | (226, 237, 255) / (126, 163, 253) (22.33) | (-126, -126, -64, -52) / (-0, -0, 14, 25) | -3.9 / -0.7 | – / – |
| toggle.switch.disabled | dark | 54×25 / 40×22 | 11.52 / 10.07 | 17 / 16 | 6.206 / 6.835 | (230, 238, 250) / (128, 142, 178) (26.71) | (-117, -118, -60, -49) / (-0, -0, 6, 10) | -3.9 / -0.2 | 0.832 / 0.401 |
| toggle.checkbox.off | dark | 60×16 / 58×14 | – / – | 10 / 14 | 1.29 / 2.172 | – | (0, 0, 0, 38) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.on | dark | 60×16 / 58×14 | – / – | 16 / 14 | 2.964 / 3.007 | – | (0, 0, -3, 48) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| toggle.checkbox.disabled | dark | 59×16 / 58×14 | – / – | – / 14 | – / 2.291 | – | (0, 0, -9, -0) / (0, 0, 10, 24) | 0 / 0 | 0.179 / 0.401 |
| stepper | dark | 20×24 / 73×28 | 6.11 / 13.35 | 18 / 9 | 1.181 / 1.384 | (143, 143, 143) / (113, 113, 113) (11.32) | (-5, -4, -4, 5) / (39, 1, -0, -0) | 0 / 0 | – / – |
| stepper.labelled | dark | 82×24 / – | – / – | 19 / – | 1.277 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| slider | dark | 220×19 / 220×23 | – / – | 16 / 20 | 6.456 / 6.827 | (141, 141, 141) / (152, 152, 152) (3.71) | (71, 90, 93, 92) / (-30, 56, 66, 72) | -1 / -0.1 | – / – |
| slider.disabled | dark | 220×19 / 220×21 | – / – | 16 / 20 | 8.659 / 6.993 | (141, 141, 141) / (137, 137, 137) (1.33) | (69, 89, 91, 90) / (23, 31, 29, 30) | -1 / -0.2 | 0.551 / 0.433 |
| picker.segmented | dark | 180×24 / 200×28 | 6.11 / 13.43 | 16 / 9 | 5.169 / 1.083 | (139, 139, 139) / (137, 137, 137) (0.75) | (-15, -16, -17, -17) / (13, 0, -0, -0) | 0 / 0 | – / – |
| picker.segmented.disabled | dark | 180×24 / 200×28 | 6.11 / 13.43 | 16 / 9 | 12.851 / 1.173 | (143, 143, 143) / (140, 140, 141) (0.87) | (-11, -12, -12, -12) / (11, -2, -2, -2) | 0 / 0 | 0.744 / 0.808 |
| picker.menu | dark | 100×24 / 95×28 | 6.11 / 13.35 | 12 / 13 | 1.248 / 1.254 | (139, 139, 139) / (112, 112, 112) (10.43) | (0, 0, 0, 0) / (39, 1, 0, 0) | 0 / 0 | – / – |
| picker.menu.disabled | dark | 79×14 / 95×28 | – / 13.35 | – / 11 | – / 1.265 | (150, 150, 150) / (114, 114, 114) (13.23) | (-16, -6, 6, -3) / (38, 0, -1, -1) | 0 / 0 | 0.571 / 0.721 |
| textfield.roundedBorder | dark | 202×26 / 228×28 | 9.16 / 12.59 | 10 / 10 | 1.264 / 1.206 | (40, 40, 40) / (38, 40, 46) (3.96) | (95, 0, 0, 0) / (38, -0, -0, -0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | dark | 202×26 / 228×28 | 9.16 / 12.59 | 10 / 10 | 1.358 / 1.29 | (40, 40, 40) / (38, 40, 46) (3.96) | (95, 0, 0, 0) / (38, -0, -0, -0) | 0 / 0 | – / – |
| textfield.automatic | dark | 202×26 / 228×28 | 9.16 / 12.59 | 10 / 10 | 1.264 / 1.206 | (40, 40, 40) / (38, 40, 46) (3.96) | (95, 0, 0, 0) / (38, -0, -0, -0) | 0 / 0 | – / – |
| searchfield | dark | 202×26 / 228×28 | 14.64 / 12.59 | 13 / 11 | 1.215 / 1.153 | (40, 40, 40) / (38, 40, 46) (3.96) | (95, -0, -0, -0) / (38, -0, -0, -0) | 0 / 0 | – / – |
| disclosure.closed | dark | 51×11 / 55×11 | – / – | 10 / 10 | 1.862 / 1.599 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| disclosure.open | dark | 127×31 / 92×34 | – / – | 30 / 33 | 1.806 / 1.797 | – | (nan, nan, nan, nan) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| button.glass.cjk | dark | 82×28 / 78×28 | 12.58 / 13.35 | 12 / 13 | 1.368 / 1.656 | (138, 138, 138) / (112, 112, 112) (9.98) | (30, 8, 5, 2) / (39, 1, 0, 0) | -1 / 0 | – / – |
| textfield.cjk | dark | 202×26 / 228×28 | 9.16 / 12.59 | 13 / 13 | 1.376 / 1.29 | (40, 40, 40) / (38, 40, 46) (3.96) | (95, 0, 0, 0) / (38, -0, -0, -0) | 0 / 0 | – / – |
| label.cjk | dark | 108×14 / 108×14 | – / – | 14 / 14 | 1.641 / 1.779 | – | (8, 61, 67, 46) / (nan, nan, nan, nan) | 0 / 0 | – / – |
| glass.regular.rect | light | 242×102 / 240×100 | 15.93 / 17.07 | 13 / 13 | 1.223 / 1.036 | (200, 200, 199) / (137, 137, 137) (18.39) | (-92, 20, 4, 1) / (59, 12, 1, 0) | -5 / 0 | – / – |
| glass.clear.rect | light | 242×100 / 240×100 | 15.11 / 17.07 | 10 / 10 | 1.293 / 1.018 | (155, 155, 155) / (137, 137, 137) (6.01) | (95, 21, 13, 8) / (59, 12, 1, 0) | 0 / 0 | – / – |
| glass.regular.capsule | light | 162×46 / 160×44 | 21.8 / 22.79 | 13 / 12 | 1.188 / 0.993 | (196, 196, 196) / (137, 137, 137) (17.57) | (-87, 22, 5, 2) / (59, 10, 1, 0) | -1 / 0 | – / – |
| glass.clear.capsule | light | 162×44 / 160×44 | 20.36 / 22.79 | 13 / 12 | 1.333 / 0.993 | (155, 155, 155) / (137, 137, 137) (6.05) | (95, 21, 13, 8) / (59, 10, 1, 0) | 0 / 0 | – / – |
| glass.container.fusion | light | 136×66 / 134×64 | 31.58 / 33.02 | 44 / – | 1.647 / – | (197, 197, 196) / (137, 137, 137) (17.59) | (-82, -34, -17, -12) / (21, 15, 4, 2) | -0.6 / 0 | – / – |
| glass.regular.circle | light | 66×66 / 64×64 | 31.54 / 33.27 | – / – | – / – | (197, 197, 197) / (137, 137, 137) (17.68) | (-83, -29, -15, -12) / (24, 14, 5, 2) | -1.1 / 0 | – / – |
| form.grouped | light | 323×123 / 380×190 | – / 52.15 | 122 / 120 | 1.583 / 1.779 | (118, 118, 118) / (253, 253, 253) (36.44) | (0, 0, 0, 0) / (0, 0, 0, 0) | -4 / 0 | – / – |
| glass.regular.rect | dark | 242×106 / 240×100 | 19.49 / 15.86 | 13 / 13 | 1.315 / 1.301 | (125, 125, 125) / (112, 112, 112) (5.16) | (0, 30, 6, 4) / (39, 6, 1, 0) | -5 / 0 | – / – |
| glass.clear.rect | dark | 242×100 / 240×100 | 15.11 / 15.86 | 10 / 10 | 1.287 / 1.201 | (155, 155, 155) / (112, 112, 112) (15.71) | (95, 21, 13, 8) / (39, 6, 1, 0) | 0 / 0 | – / – |
| glass.regular.capsule | dark | 162×44 / 160×44 | 20.81 / 21.88 | 12 / 13 | 1.312 / 1.228 | (137, 137, 137) / (112, 112, 112) (9.84) | (31, 8, 5, 2) / (39, 6, 0, 0) | -1 / 0 | – / – |
| glass.clear.capsule | dark | 162×44 / 160×44 | 20.36 / 21.88 | 12 / 13 | 1.303 / 1.228 | (155, 155, 155) / (112, 112, 112) (15.74) | (95, 21, 13, 8) / (39, 6, 0, 0) | 0 / 0 | – / – |
| glass.container.fusion | dark | 136×64 / 134×64 | 30.34 / 31.87 | – / – | – / – | (137, 137, 137) / (112, 112, 112) (9.85) | (14, 10, 5, 3) / (30, 9, 4, 2) | -0.6 / 0 | – / – |
| glass.regular.circle | dark | 66×64 / 64×64 | 30.37 / 32.18 | – / – | – / – | (138, 138, 138) / (112, 112, 112) (9.93) | (16, 10, 5, 3) / (30, 8, 4, 2) | -1 / 0 | – / – |
| form.grouped | dark | 320×124 / 380×190 | – / 52.11 | 122 / 120 | 1.801 / 2.254 | (139, 139, 139) / (42, 43, 48) (34.35) | (0, 0, 0, 0) / (0, 0, 0, 0) | 4 / 0 | – / – |
| sidebar | light | 220×720 / 220×720 | 0 / 57.73 | 151 / 100 | 6.71 / 1.016 | (198, 198, 198) / (137, 137, 137) (17.95) | (-0, -0, -0, -0) / (0, 0, 0, 0) | – / – | – / – |
| toolbar.group | light | 460×52 / 460×32 | 0 / 9.48 | 19 / 16 | 1.074 / 1.115 | (241, 241, 241) / (137, 137, 137) (27.51) | (-7, -7, -7, -7) / (0, 0, 58, 5) | – / 0 | – / – |
| sheet (sheet) | light | 360×120 / 360×133 | 15.79 / – | 77 / 115 | 1.578 / 1.558 | (247, 247, 247) / (123, 129, 141) (31.99) | (-22, 1, 1, 1) / (69, 22, 0, 0) | 0 / 0 | – / – |
| alert (alert) | light | 260×122 / 260×126 | 27.6 / – | 79 / 126 | 3.886 / 1.887 | (208, 208, 208) / (124, 125, 127) (24.68) | (19, 5, 2, 2) / (72, 26, 0, 0) | 0 / 0 | – / – |
| menu (menu) | light | 173×141 / 113×131 | 12.77 / 9.51 | 85 / 95 | 2.535 / 3.134 | (203, 203, 203) / (204, 204, 204) (0.13) | (20, 4, 2, 0) / (24, 0, 0, 0) | 0 / -34 | – / – |
| sidebar | dark | 220×720 / 220×720 | 0 / 57.7 | 164 / 100 | 8.07 / 1.253 | (82, 82, 83) / (112, 112, 112) (11.03) | (-0, -0, -0, -0) / (0, 0, 0, 0) | – / – | – / – |
| toolbar.group | dark | 460×52 / 460×32 | 0 / 9.71 | 28 / 16 | 1.706 / 1.041 | (89, 89, 90) / (112, 112, 112) (8.66) | (-32, -32, -32, -32) / (0, 0, 39, 1) | – / 0 | – / – |
| sheet (sheet) | dark | 360×120 / 360×133 | 17.13 / 25.56 | 77 / 88 | 2.051 / 1.753 | (32, 30, 30) / (112, 112, 112) (27.77) | (19, -1, -1, -1) / (38, 0, 0, -1) | 0 / 0 | – / – |
| alert (alert) | dark | 260×122 / 260×126 | 28.31 / 22.92 | 79 / 82 | 4.586 / 1.966 | (90, 90, 90) / (112, 112, 112) (8.33) | (32, 5, 1, -0) / (38, 0, 0, -1) | 0 / 0 | – / – |
| menu (menu) | dark | 173×141 / 113×131 | – / – | 124 / 131 | 1.799 / 2.492 | (151, 151, 151) / (164, 164, 164) (4.03) | (4, 0, 0, 0) / (0, 0, 0, 0) | 0 / -113 | – / – |
| press.button.glass | light | 71×30 / 69×28 | 14.16 / 14.96 | 10 / 9 | 1.27 / 1.199 | (196, 196, 196) / (137, 137, 137) (17.43) | (-86, 21, 5, 2) / (59, 4, 0, 0) | -1 / 0 | – / – |
| press.button.glassProminent | light | 71×30 / 71×28 | 13.69 / 13.41 | 10 / 10 | 1.013 / 1.406 | (0, 118, 240) / (107, 126, 166) (11.88) | (-18, 26, 6, 4) / (36, 2, 0, 0) | -1 / 0 | – / – |
| press.toggle.switch | light | 54×25 / 40×22 | 11.42 / 9.35 | 17 / 16 | 5.977 / 6.869 | (255, 255, 255) / (58, 107, 212) (47.11) | (-153, -154, -82, -64) / (0, -0, 23, 42) | -3.6 / -0.7 | – / – |
| press.slider | light | 220×18 / 84×21 | – / – | 16 / 20 | 6.945 / 6.771 | – | (104, 117, 121, 132) / (nan, nan, nan, nan) | -0.8 / -0.2 | – / – |
| press.segmented | light | 180×24 / 200×28 | 6.11 / 13.09 | 16 / 9 | 4.853 / 0.979 | (120, 120, 120) / (122, 123, 125) (1.63) | (-10, -10, -10, -11) / (-20, -11, 9, 11) | 0 / 0 | – / – |
| press.button.glass (press.button.glass) | light | 71×30 / 72×29 | 14.8 / 16.03 | 10 / 10 | 1.319 / 1.078 | (177, 177, 177) / (146, 146, 146) (9.48) | (-67, 24, 7, 3) / (52, 15, 5, 6) | -1 / 0 | – / – |
| press.button.glassProminent (press.button.glassProminent) | light | 71×30 / 74×30 | 13.69 / 14.9 | 10 / 10 | 1.044 / 1.392 | (0, 96, 222) / (108, 132, 184) (14.5) | (-1, 30, 7, 4) / (57, 14, 5, 6) | -1 / 0 | – / – |
| press.toggle.switch (press.toggle.switch) | light | 54×25 / 40×22 | 11.42 / 9.35 | 17 / 16 | 5.977 / 4.621 | (255, 255, 255) / (157, 181, 235) (24.65) | (-153, -154, -82, -64) / (-76, -77, -33, -30) | -3.6 / -1.7 | – / – |
| press.slider (drag.slider) | light | 220×31 / 144×39 | – / – | 12 / 33 | 5.525 / 4.623 | (117, 117, 117) / (120, 120, 120) (1.31) | (-19, -1, 22, 17) / (83, 30, 15, 9) | -0.8 / -0.6 | – / – |
| press.segmented (press.segmented) | light | 180×24 / 200×28 | 5.47 / 13.09 | 16 / 13 | 5.028 / 1.001 | (112, 112, 112) / (122, 123, 125) (4.3) | (-4, -5, -5, -6) / (-13, 29, 9, 4) | 0 / 0 | – / – |
| press.button.glass | dark | 71×28 / 69×28 | 12.49 / 13.35 | 10 / 10 | 1.319 / 1.53 | (137, 137, 137) / (112, 112, 112) (9.9) | (30, 8, 5, 2) / (39, 1, 0, 0) | -1 / 0 | – / – |
| press.button.glassProminent | dark | 71×28 / 71×28 | 12.21 / 12.95 | 10 / 10 | 1.241 / 1.73 | (0, 142, 254) / (117, 131, 166) (15.72) | (24, 5, 3, 2) / (25, 1, 0, 0) | -1 / 0 | – / – |
| press.toggle.switch | dark | 54×25 / 40×22 | 11.52 / 9.34 | 17 / 16 | 6.145 / 6.879 | (226, 237, 255) / (126, 163, 253) (22.33) | (-126, -126, -64, -52) / (-0, -0, 14, 25) | -3.9 / -0.7 | – / – |
| press.slider | dark | 220×19 / 220×23 | – / – | 16 / 20 | 6.456 / 6.827 | (141, 141, 141) / (152, 152, 152) (3.71) | (71, 90, 93, 92) / (-30, 56, 66, 72) | -1 / -0.1 | – / – |
| press.segmented | dark | 180×24 / 200×28 | 6.11 / 13.43 | 16 / 9 | 5.169 / 1.083 | (139, 139, 139) / (137, 137, 137) (0.75) | (-15, -16, -17, -17) / (13, 0, -0, -0) | 0 / 0 | – / – |
| press.button.glass (press.button.glass) | dark | 71×28 / 72×29 | 13.13 / 15.76 | 10 / 10 | 1.309 / 1.637 | (157, 157, 157) / (118, 118, 118) (14.09) | (27, 6, 4, 1) / (35, 15, 4, 4) | -1 / 0 | – / – |
| press.button.glassProminent (press.button.glassProminent) | dark | 71×28 / 74×30 | 12.21 / 14.51 | 10 / 10 | 1.271 / 1.771 | (0, 162, 255) / (125, 144, 189) (15.54) | (22, 5, 3, 2) / (10, 11, 3, 3) | -1 / 0 | – / – |
| press.toggle.switch (press.toggle.switch) | dark | 54×25 / 40×22 | 11.52 / 9.34 | 17 / 16 | 6.145 / 4.598 | (226, 237, 255) / (191, 210, 254) (9.92) | (-126, -126, -64, -52) / (-47, -48, -23, -20) | -3.9 / -1.7 | – / – |
| press.slider (drag.slider) | dark | 220×33 / 220×46 | – / – | 16 / 33 | 4.728 / 4.739 | (141, 141, 141) / (152, 152, 152) (3.6) | (-30, -12, 10, 6) / (-12, -14, -15, 28) | -0.8 / -1 | – / – |
| press.segmented (press.segmented) | dark | 180×24 / 200×28 | 5.47 / 13.43 | 16 / 9 | 5.243 / 1.111 | (148, 148, 148) / (136, 136, 136) (3.89) | (-22, -22, -23, -23) / (10, 15, 4, 2) | 0 / 0 | – / – |
