# iOS native A/B

iOS 27.2, meniscus-native-ab, scale 3 (lengths in pixels, tolerances a point's worth); system accent sRGB dark (0, 145, 255), light (0, 136, 255). Native − web; severity is |delta| over the tolerance below. Colour (body ΔE2000) is read over the flat backdrop only.

Noise floor: native capture vs backdrop where no control lies, after converting from the display profile to sRGB: max 0, p99 0 levels; web max 0.

Tolerances: width 3, height 3, radius 3, ink.height 1.5, ink.width 6, ink.left 3, ink.baseline 1.5, ink.stroke 0.45, ink.colour 3, body.deltaE 2, edge.top.outline 6, edge.top.rim 4, edge.bottom.outline 6, edge.bottom.rim 4, shadow.depth 2, shadow.reach 6, opacity 0.05, scrim 3.

## Ranked (worst theme and backdrop per slot and metric)

| # | slot | metric | native | web | native − web | severity | where |
|---|---|---|---|---|---|---|---|
| 1 | searchbar | width | 239 | 1206 | -967 | 322.33 | dark/flat |
| 2 | slider.disabled | width | 900 | 322 | 578 | 192.67 | light/flat |
| 3 | slider | width | 900 | 324 | 576 | 192 | light/flat |
| 4 | press.slider | width | 900 | 324 | 576 | 192 | light/flat |
| 5 | menu | width | 750 | 526 | 224 | 74.67 | dark/flat/menu |
| 6 | picker.menu | width | 240 | 423 | -183 | 61 | dark/flat |
| 7 | picker.menu.disabled | width | 240 | 423 | -183 | 61 | dark/flat |
| 8 | button.plain.large | width | 145 | 312 | -167 | 55.67 | dark/flat |
| 9 | button.bordered.large | width | 146 | 312 | -166 | 55.33 | dark/flat |
| 10 | form.grouped | height | 549 | 714 | -165 | 55 | dark/flat |
| 11 | button.plain.large | edge.bottom.rim | -182.4 | 9.2 | -191.6 | 47.9 | light/picture |
| 12 | button.plain.regular | edge.bottom.rim | -163.6 | 12.9 | -176.5 | 44.12 | light/picture |
| 13 | alert | height | 456 | 588 | -132 | 44 | dark/flat/alert |
| 14 | button.plain.large | edge.top.rim | -153.5 | 10.4 | -163.9 | 40.98 | light/picture |
| 15 | button.bordered.large | height | 37 | 156 | -119 | 39.67 | dark/flat |
| 16 | button.plain.large | height | 37 | 156 | -119 | 39.67 | dark/flat |
| 17 | button.plain.regular | edge.top.rim | -137.5 | 13 | -150.5 | 37.62 | light/picture |
| 18 | button.glassProminent.regular | ink.colour | (255, 255, 255) | (0, 0, 0) | 100 | 33.33 | light/flat |
| 19 | button.borderedProminent.regular | ink.colour | (255, 255, 255) | (0, 0, 0) | 100 | 33.33 | light/flat |
| 20 | button.glassProminent.large | ink.colour | (255, 255, 255) | (0, 0, 0) | 100 | 33.33 | light/flat |
| 21 | button.borderedProminent.large | ink.colour | (255, 255, 255) | (0, 0, 0) | 100 | 33.33 | light/flat |
| 22 | press.button.glassProminent | ink.colour | (255, 255, 255) | (0, 0, 0) | 100 | 33.33 | light/flat |
| 23 | button.plain.regular | width | 145 | 243 | -98 | 32.67 | dark/flat |
| 24 | button.bordered.regular | width | 146 | 243 | -97 | 32.33 | dark/flat |
| 25 | textfield.roundedBorder | width | 900 | 996 | -96 | 32 | dark/flat |
| 26 | textfield.roundedBorder.placeholder | width | 900 | 996 | -96 | 32 | dark/flat |
| 27 | menu | radius | 177.21 | 81.76 | 95.45 | 31.82 | light/picture/menu |
| 28 | label.cjk | ink.left | 0 | 95 | -95 | 31.67 | light/picture |
| 29 | searchbar | height | 50 | 144 | -94 | 31.33 | dark/flat |
| 30 | alert | scrim | -93.3 | 0 | -93.3 | 31.1 | dark/picture/alert |
| 31 | glass.regular.rect | edge.bottom.rim | -99.3 | 25 | -124.3 | 31.07 | light/flat |
| 32 | picker.menu | ink.left | 0 | 93 | -93 | 31 | dark/flat |
| 33 | textfield.cjk | width | 510 | 603 | -93 | 31 | dark/flat |
| 34 | picker.menu.disabled | ink.left | 0 | 93 | -93 | 31 | light/picture |
| 35 | glass.regular.rect | edge.top.rim | -95.2 | 26 | -121.2 | 30.3 | light/flat |
| 36 | sheet | scrim | -87.1 | 0 | -87.1 | 29.03 | dark/picture/sheet |
| 37 | picker.menu | height | 47 | 132 | -85 | 28.33 | dark/flat |
| 38 | picker.menu.disabled | height | 47 | 132 | -85 | 28.33 | dark/flat |
| 39 | press.button.glass | edge.bottom.rim | -103.5 | 8.6 | -112.1 | 28.02 | light/flat/press.button.glass |
| 40 | press.button.glass | edge.top.rim | -102.4 | 8.4 | -110.8 | 27.7 | light/flat/press.button.glass |
| 41 | button.bordered.large | ink.left | 0 | 83 | -83 | 27.67 | dark/flat |
| 42 | button.plain.large | ink.left | 0 | 83 | -83 | 27.67 | dark/flat |
| 43 | glass.regular.capsule | edge.bottom.rim | -90.8 | 12 | -102.8 | 25.7 | light/flat |
| 44 | toolbar.trailing | edge.bottom.rim | -90.8 | 12 | -102.8 | 25.7 | light/flat |
| 45 | button.glass.large | edge.top.rim | -90.1 | 12.4 | -102.5 | 25.62 | light/picture |
| 46 | button.glass.cjk | edge.bottom.rim | -90.5 | 12 | -102.5 | 25.62 | light/flat |
| 47 | button.glass.regular | edge.bottom.rim | -90.4 | 12 | -102.4 | 25.6 | light/flat |
| 48 | button.glass.disabled.regular | edge.bottom.rim | -90.4 | 12 | -102.4 | 25.6 | light/flat |
| 49 | glass.regular.capsule | edge.top.rim | -89.8 | 12 | -101.8 | 25.45 | light/flat |
| 50 | toolbar.trailing | edge.top.rim | -89.8 | 12 | -101.8 | 25.45 | light/flat |
| 51 | button.glass.cjk | edge.top.rim | -89.5 | 12 | -101.5 | 25.38 | light/flat |
| 52 | button.glass.regular | edge.top.rim | -89.4 | 12 | -101.4 | 25.35 | light/flat |
| 53 | button.glass.disabled.regular | edge.top.rim | -89.4 | 12 | -101.4 | 25.35 | light/flat |
| 54 | button.glass.large | edge.bottom.rim | -88.9 | 12 | -100.9 | 25.23 | light/flat |
| 55 | button.glass.disabled.large | edge.bottom.rim | -88.9 | 12 | -100.9 | 25.23 | light/flat |
| 56 | button.glass.disabled.large | edge.top.rim | -88.1 | 12 | -100.1 | 25.02 | light/flat |
| 57 | sheet | shadow.depth | -49.5 | 0 | -49.5 | 24.75 | light/picture/sheet |
| 58 | tabbar | edge.bottom.rim | -84.7 | 13.8 | -98.5 | 24.62 | light/flat |
| 59 | toolbar.leading | edge.bottom.rim | -87.4 | 10.7 | -98.1 | 24.52 | light/flat |
| 60 | glass.regular.circle | edge.bottom.rim | -87.6 | 10.1 | -97.7 | 24.43 | light/flat |
| 61 | tabbar | edge.top.rim | -83.7 | 13.8 | -97.5 | 24.38 | light/flat |
| 62 | button.glass.destructive.regular | edge.bottom.rim | -90.4 | 7 | -97.4 | 24.35 | light/flat |
| 63 | glass.regular.circle | edge.top.rim | -87.3 | 10 | -97.3 | 24.32 | light/flat |
| 64 | toolbar.leading | edge.top.rim | -85.9 | 10.7 | -96.6 | 24.15 | light/flat |
| 65 | button.glass.destructive.regular | edge.top.rim | -89.4 | 7 | -96.4 | 24.1 | light/flat |
| 66 | button.glass.destructive.large | edge.bottom.rim | -88.9 | 7 | -95.9 | 23.98 | light/flat |
| 67 | glass.container.fusion | edge.bottom.rim | -86.5 | 9.2 | -95.7 | 23.93 | light/flat |
| 68 | glass.container.fusion | edge.top.rim | -86.5 | 9.2 | -95.7 | 23.93 | light/flat |
| 69 | button.glass.destructive.large | edge.top.rim | -88.1 | 7 | -95.1 | 23.77 | light/flat |
| 70 | press.toggle.switch | height | 155 | 86 | 69 | 23 | dark/picture/press.toggle.switch |
| 71 | glass.clear.capsule | edge.top.rim | 101 | 12 | 89 | 22.25 | dark/flat |
| 72 | glass.clear.capsule | edge.bottom.rim | 101 | 12 | 89 | 22.25 | dark/flat |
| 73 | button.bordered.regular | height | 37 | 102 | -65 | 21.67 | dark/flat |
| 74 | button.plain.regular | height | 37 | 102 | -65 | 21.67 | dark/flat |
| 75 | dialog | shadow.depth | -42.9 | 0 | -42.9 | 21.45 | light/picture/dialog |
| 76 | picker.segmented | width | 416 | 480 | -64 | 21.33 | dark/flat |
| 77 | picker.segmented.disabled | width | 416 | 480 | -64 | 21.33 | dark/flat |
| 78 | press.segmented | width | 416 | 480 | -64 | 21.33 | dark/flat |
| 79 | picker.menu | edge.top.rim | -68.2 | 11.8 | -80 | 20 | light/picture |
| 80 | press.segmented | height | 164 | 104 | 60 | 20 | dark/picture/press.segmented |
| 81 | alert | shadow.depth | -38.8 | 0 | -38.8 | 19.4 | light/picture/alert |
| 82 | glass.clear.rect | edge.bottom.rim | 101 | 25 | 76 | 19 | dark/flat |
| 83 | button.glassProminent.disabled.regular | edge.bottom.rim | -68.3 | 7 | -75.3 | 18.82 | light/flat |
| 84 | glass.clear.rect | edge.top.rim | 101 | 26 | 75 | 18.75 | dark/flat |
| 85 | press.button.glass | edge.top.outline | -111.9 | 0.3 | -112.2 | 18.7 | light/flat/press.button.glass |
| 86 | button.glassProminent.disabled.large | edge.bottom.rim | -67.7 | 7 | -74.7 | 18.68 | light/flat |
| 87 | button.glassProminent.disabled.regular | edge.top.rim | -67.3 | 7 | -74.3 | 18.57 | light/flat |
| 88 | button.glassProminent.disabled.large | edge.top.rim | -67 | 7 | -74 | 18.5 | light/flat |
| 89 | press.button.glass | edge.bottom.outline | -112.8 | -1.9 | -110.9 | 18.48 | light/flat/press.button.glass |
| 90 | glass.clear.circle | edge.top.rim | 81.2 | 10 | 71.2 | 17.8 | dark/flat |
| 91 | press.button.glassProminent | edge.bottom.rim | -68.3 | 2.9 | -71.2 | 17.8 | light/flat/press.button.glassProminent |
| 92 | glass.clear.circle | edge.bottom.rim | 81.2 | 10.1 | 71.1 | 17.77 | dark/flat |
| 93 | button.bordered.regular | ink.left | 0 | 53 | -53 | 17.67 | dark/flat |
| 94 | button.plain.regular | ink.left | 0 | 53 | -53 | 17.67 | dark/flat |
| 95 | press.button.glassProminent | edge.top.rim | -67.8 | 2.8 | -70.6 | 17.65 | light/flat/press.button.glassProminent |
| 96 | textfield.roundedBorder.placeholder | ink.colour | (197, 197, 199) | (61, 63, 69) | 51.59 | 17.2 | light/flat |
| 97 | glass.regular.rect | edge.bottom.outline | -89 | 14 | -103 | 17.17 | light/flat |
| 98 | picker.menu | ink.colour | (35, 145, 238) | (0, 0, 0) | 51.38 | 17.13 | light/picture |
| 99 | textfield.roundedBorder | radius | 13.31 | 64.67 | -51.36 | 17.12 | dark/flat |
| 100 | textfield.roundedBorder.placeholder | radius | 13.31 | 64.67 | -51.36 | 17.12 | dark/flat |
| 101 | button.bordered.regular | ink.colour | (0, 136, 255) | (0, 0, 0) | 50.97 | 16.99 | light/picture |
| 102 | button.bordered.large | ink.colour | (0, 136, 255) | (0, 0, 0) | 50.97 | 16.99 | light/picture |
| 103 | button.glassProminent.disabled.large | opacity | 0.111 | 0.953 | -0.842 | 16.84 | dark/flat |
| 104 | glass.regular.rect | edge.top.outline | -84.9 | 15 | -99.9 | 16.65 | light/flat |
| 105 | textfield.cjk | radius | 13.31 | 61.81 | -48.5 | 16.17 | dark/flat |
| 106 | label.cjk | ink.width | 395 | 492 | -97 | 16.17 | dark/picture |
| 107 | button.glassProminent.disabled.regular | opacity | 0.131 | 0.932 | -0.801 | 16.02 | dark/flat |
| 108 | sheet | width | 1158 | 1110 | 48 | 16 | dark/flat/sheet |
| 109 | button.bordered.large | edge.bottom.rim | -52.3 | 10.3 | -62.6 | 15.65 | light/picture |
| 110 | glass.regular.capsule | edge.bottom.outline | -80.8 | 12 | -92.8 | 15.47 | light/flat |
| 111 | button.glass.cjk | edge.bottom.outline | -80.3 | 12 | -92.3 | 15.38 | light/flat |
| 112 | button.plain.regular | ink.colour | (118, 89, 46) | (58, 107, 214) | 46.08 | 15.36 | light/picture |
| 113 | glass.regular.capsule | edge.top.outline | -79.8 | 12 | -91.8 | 15.3 | light/flat |
| 114 | toolbar.trailing | edge.bottom.outline | -79.7 | 12 | -91.7 | 15.28 | light/flat |
| 115 | press.toggle.switch | radius | 86.73 | 40.89 | 45.84 | 15.28 | dark/flat/press.toggle.switch |
| 116 | button.glass.cjk | edge.top.outline | -79.2 | 12 | -91.2 | 15.2 | light/flat |
| 117 | button.glass.large | edge.top.outline | -80 | 11.1 | -91.1 | 15.18 | light/picture |
| 118 | button.glass.disabled.regular | edge.bottom.outline | -79 | 12 | -91 | 15.17 | light/flat |
| 119 | button.glass.regular | edge.bottom.outline | -78.9 | 12 | -90.9 | 15.15 | light/flat |
| 120 | button.glass.large | edge.bottom.outline | -78.8 | 12 | -90.8 | 15.13 | light/flat |
| 121 | button.glass.disabled.large | edge.bottom.outline | -78.8 | 12 | -90.8 | 15.13 | light/flat |
| 122 | toolbar.trailing | edge.top.outline | -78.8 | 12 | -90.8 | 15.13 | light/flat |
| 123 | button.glass.regular | edge.top.outline | -78.2 | 12 | -90.2 | 15.03 | light/flat |
| 124 | button.glass.disabled.regular | edge.top.outline | -78.2 | 12 | -90.2 | 15.03 | light/flat |
| 125 | button.glass.disabled.large | edge.top.outline | -78.1 | 12 | -90.1 | 15.02 | light/flat |
| 126 | button.glass.destructive.large | body.deltaE | (194, 194, 194) | (170, 106, 109) | 30.02 | 15.01 | light/flat |
| 127 | button.borderedProminent.large | width | 273 | 318 | -45 | 15 | dark/flat |
| 128 | button.glass.destructive.regular | body.deltaE | (193, 193, 193) | (170, 106, 109) | 29.89 | 14.95 | light/flat |
| 129 | glass.clear.capsule | edge.top.outline | 101 | 12 | 89 | 14.83 | dark/flat |
| 130 | glass.clear.capsule | edge.bottom.outline | 101 | 12 | 89 | 14.83 | dark/flat |
| 131 | tabbar | edge.bottom.outline | -74.7 | 13.8 | -88.5 | 14.75 | light/flat |
| 132 | tabbar | edge.top.outline | -73.7 | 13.8 | -87.5 | 14.58 | light/flat |
| 133 | glass.clear.rect | edge.bottom.outline | 101 | 14 | 87 | 14.5 | dark/flat |
| 134 | glass.clear.rect | edge.top.outline | 101 | 15 | 86 | 14.33 | dark/flat |
| 135 | button.glass.destructive.regular | edge.bottom.outline | -78.9 | 7 | -85.9 | 14.32 | light/flat |
| 136 | button.glass.destructive.large | edge.bottom.outline | -78.8 | 7 | -85.8 | 14.3 | light/flat |
| 137 | button.glass.destructive.regular | edge.top.outline | -78.2 | 7 | -85.2 | 14.2 | light/flat |
| 138 | button.glass.destructive.large | edge.top.outline | -78.1 | 7 | -85.1 | 14.18 | light/flat |
| 139 | glass.regular.circle | edge.bottom.outline | -78.4 | 6.4 | -84.8 | 14.13 | light/flat |
| 140 | button.plain.large | ink.colour | (12, 12, 12) | (58, 107, 214) | 41.58 | 13.86 | light/flat |
| 141 | toolbar.leading | edge.bottom.outline | -77.2 | 5.8 | -83 | 13.83 | light/flat |
| 142 | toolbar.leading | edge.top.outline | -76.7 | 5.8 | -82.5 | 13.75 | light/flat |
| 143 | button.glassProminent.large | width | 277 | 318 | -41 | 13.67 | dark/flat |
| 144 | button.glassProminent.disabled.large | width | 277 | 318 | -41 | 13.67 | dark/flat |
| 145 | glass.regular.circle | edge.top.outline | -76.9 | 5.1 | -82 | 13.67 | light/flat |
| 146 | press.button.glassProminent | edge.top.outline | -22.6 | 59.4 | -82 | 13.67 | light/picture/press.button.glassProminent |
| 147 | press.button.glassProminent | width | 277 | 318 | -41 | 13.67 | dark/flat |
| 148 | glass.container.fusion | edge.bottom.outline | -76.8 | 3.2 | -80 | 13.33 | light/flat |
| 149 | press.toggle.switch | width | 229 | 189 | 40 | 13.33 | dark/picture/press.toggle.switch |
| 150 | picker.menu.disabled | opacity | 0.228 | 0.88 | -0.652 | 13.04 | dark/picture |
| 151 | sheet | body.deltaE | (87, 87, 87) | (153, 153, 153) | 26.07 | 13.04 | dark/flat/sheet |
| 152 | glass.container.fusion | edge.top.outline | -75.1 | 3 | -78.1 | 13.02 | light/flat |
| 153 | glass.regular.rect | height | 339 | 300 | 39 | 13 | dark/picture |
| 154 | button.glass.destructive.large | width | 277 | 315 | -38 | 12.67 | dark/flat |
| 155 | dialog | height | 625 | 588 | 37 | 12.33 | dark/flat/dialog |
| 156 | alert | body.deltaE | (94, 94, 94) | (156, 156, 156) | 24.14 | 12.07 | dark/flat/alert |
| 157 | button.bordered.large | ink.width | 223 | 151 | 72 | 12 | dark/picture |
| 158 | toolbar.trailing | width | 312 | 276 | 36 | 12 | dark/flat |
| 159 | press.slider | height | 104 | 68 | 36 | 12 | light/picture |
| 160 | button.glassProminent.disabled.large | body.deltaE | (181, 181, 181) | (107, 126, 166) | 23.47 | 11.73 | light/flat |
| 161 | button.glassProminent.disabled.regular | body.deltaE | (180, 180, 180) | (107, 126, 166) | 23.34 | 11.67 | light/flat |
| 162 | button.glass.large | width | 277 | 312 | -35 | 11.67 | dark/flat |
| 163 | button.glass.disabled.large | width | 277 | 312 | -35 | 11.67 | dark/flat |
| 164 | slider | height | 104 | 69 | 35 | 11.67 | dark/picture |
| 165 | press.button.glass | width | 277 | 312 | -35 | 11.67 | dark/flat |
| 166 | button.glassProminent.disabled.regular | edge.bottom.outline | -62.6 | 7 | -69.6 | 11.6 | light/flat |
| 167 | button.glassProminent.disabled.large | edge.top.outline | -62.6 | 7 | -69.6 | 11.6 | light/flat |
| 168 | button.glassProminent.disabled.large | edge.bottom.outline | -62.6 | 7 | -69.6 | 11.6 | light/flat |
| 169 | button.glassProminent.disabled.regular | edge.top.outline | -62.3 | 7 | -69.3 | 11.55 | light/flat |
| 170 | press.button.glassProminent | edge.bottom.outline | -26.5 | 42.2 | -68.7 | 11.45 | light/picture/press.button.glassProminent |
| 171 | picker.menu | ink.width | 240 | 308 | -68 | 11.33 | dark/picture |
| 172 | textfield.roundedBorder | height | 102 | 132 | -30 | 10 | dark/flat |
| 173 | textfield.roundedBorder.placeholder | height | 102 | 132 | -30 | 10 | dark/flat |
| 174 | textfield.cjk | height | 102 | 132 | -30 | 10 | dark/flat |
| 175 | button.bordered.large | edge.bottom.outline | -50.4 | 9.1 | -59.5 | 9.92 | light/picture |
| 176 | press.button.glass | body.deltaE | (223, 223, 223) | (149, 149, 149) | 19.72 | 9.86 | light/flat/press.button.glass |
| 177 | picker.menu | edge.top.outline | -46.8 | 11.1 | -57.9 | 9.65 | light/picture |
| 178 | button.bordered.regular | ink.width | 191 | 135 | 56 | 9.33 | dark/picture |
| 179 | picker.menu.disabled | ink.width | 239 | 295 | -56 | 9.33 | dark/picture |
| 180 | glass.clear.circle | edge.top.outline | 61.1 | 5.1 | 56 | 9.33 | dark/flat |
| 181 | press.slider [drag.slider] | height | 142 | 114 | 28 | 9.33 | light/flat/drag.slider |
| 182 | glass.regular.rect | radius | 76.05 | 48.16 | 27.89 | 9.3 | dark/picture |
| 183 | glass.clear.circle | edge.bottom.outline | 61.1 | 6.4 | 54.7 | 9.12 | dark/flat |
| 184 | textfield.roundedBorder | ink.left | 23 | 50 | -27 | 9 | dark/flat |
| 185 | press.button.glassProminent | body.deltaE | (91, 197, 255) | (139, 158, 202) | 17.8 | 8.9 | dark/flat/press.button.glassProminent |
| 186 | textfield.roundedBorder.placeholder | ink.left | 26 | 52 | -26 | 8.67 | dark/flat |
| 187 | textfield.cjk | ink.left | 22 | 48 | -26 | 8.67 | dark/flat |
| 188 | glass.regular.rect | width | 506 | 480 | 26 | 8.67 | dark/picture |
| 189 | glass.regular.circle | body.deltaE | (194, 194, 194) | (137, 137, 137) | 17.03 | 8.52 | light/flat |
| 190 | button.bordered.large | ink.stroke | 1.326 | 5.14 | -3.814 | 8.48 | dark/flat |
| 191 | glass.container.fusion | body.deltaE | (194, 194, 194) | (137, 137, 137) | 16.94 | 8.47 | light/flat |
| 192 | toolbar.trailing | body.deltaE | (194, 194, 194) | (137, 137, 137) | 16.94 | 8.47 | light/flat |
| 193 | button.glass.large | body.deltaE | (194, 194, 194) | (137, 137, 137) | 16.91 | 8.46 | light/flat |
| 194 | button.glass.disabled.large | body.deltaE | (194, 194, 194) | (137, 137, 137) | 16.91 | 8.46 | light/flat |
| 195 | glass.regular.capsule | body.deltaE | (194, 194, 194) | (137, 137, 137) | 16.92 | 8.46 | light/flat |
| 196 | button.glass.cjk | body.deltaE | (193, 193, 193) | (137, 137, 137) | 16.77 | 8.38 | light/flat |
| 197 | toolbar.leading | body.deltaE | (193, 193, 193) | (137, 137, 137) | 16.77 | 8.38 | light/flat |
| 198 | button.glass.regular | body.deltaE | (193, 193, 193) | (137, 137, 137) | 16.73 | 8.37 | light/flat |
| 199 | button.glass.disabled.regular | body.deltaE | (193, 193, 193) | (137, 137, 137) | 16.74 | 8.37 | light/flat |
| 200 | button.plain.large | ink.stroke | 1.317 | 5.052 | -3.735 | 8.3 | dark/flat |
| 201 | button.plain.large | edge.bottom.outline | -40.8 | 8.1 | -48.9 | 8.15 | light/picture |
| 202 | button.glassProminent.large | edge.top.outline | 55.6 | 6.8 | 48.8 | 8.13 | light/picture |
| 203 | tabbar | body.deltaE | (188, 188, 188) | (135, 135, 136) | 16.01 | 8.01 | light/flat |
| 204 | glass.regular.rect | ink.baseline | 16 | 28 | -12 | 8 | light/picture |
| 205 | tabbar | height | 186 | 210 | -24 | 8 | dark/flat |
| 206 | button.glassProminent.regular | body.deltaE | (19, 151, 251) | (133, 147, 182) | 15.9 | 7.95 | dark/flat |
| 207 | button.glassProminent.large | body.deltaE | (20, 151, 251) | (133, 147, 182) | 15.88 | 7.94 | dark/flat |
| 208 | button.borderedProminent.regular | body.deltaE | (0, 145, 255) | (133, 147, 182) | 15.67 | 7.83 | dark/flat |
| 209 | button.borderedProminent.large | body.deltaE | (0, 145, 255) | (133, 147, 182) | 15.67 | 7.83 | dark/flat |
| 210 | button.plain.regular | edge.bottom.outline | -34.2 | 12.5 | -46.7 | 7.78 | light/picture |
| 211 | button.glassProminent.large | edge.bottom.outline | 50.8 | 5.1 | 45.7 | 7.62 | light/picture |
| 212 | button.plain.regular | ink.stroke | 1.303 | 4.611 | -3.308 | 7.35 | dark/picture |
| 213 | slider.disabled | height | 87 | 65 | 22 | 7.33 | dark/picture |
| 214 | glass.regular.rect | body.deltaE | (198, 198, 198) | (147, 147, 147) | 14.57 | 7.29 | light/flat |
| 215 | dialog | body.deltaE | (187, 187, 187) | (155, 141, 142) | 14.56 | 7.28 | light/flat/dialog |
| 216 | button.bordered.regular | ink.stroke | 1.326 | 4.595 | -3.269 | 7.26 | dark/flat |
| 217 | button.glassProminent.regular | edge.top.rim | 35.5 | 7 | 28.5 | 7.12 | light/flat |
| 218 | press.button.glass | ink.colour | (99, 99, 99) | (35, 35, 35) | 21.37 | 7.12 | light/picture/press.button.glass |
| 219 | menu | body.deltaE | (116, 116, 116) | (155, 155, 155) | 14.22 | 7.11 | dark/flat/menu |
| 220 | button.glassProminent.regular | edge.bottom.rim | 35.4 | 7 | 28.4 | 7.1 | light/flat |
| 221 | button.borderedProminent.regular | width | 225 | 246 | -21 | 7 | dark/flat |
| 222 | stepper | radius | 68.8 | 48.53 | 20.27 | 6.76 | dark/picture |
| 223 | press.button.glass | height | 181 | 161 | 20 | 6.67 | light/flat/press.button.glass |
| 224 | button.glassProminent.large | edge.bottom.rim | 30.6 | 5.2 | 25.4 | 6.35 | dark/picture |
| 225 | picker.menu.disabled | ink.stroke | 1.037 | 3.896 | -2.859 | 6.35 | light/picture |
| 226 | press.button.glassProminent | height | 181 | 162 | 19 | 6.33 | light/flat/press.button.glassProminent |
| 227 | button.glassProminent.regular | edge.top.outline | 46.3 | 8.5 | 37.8 | 6.3 | light/picture |
| 228 | picker.menu | ink.stroke | 1.533 | 4.34 | -2.807 | 6.24 | dark/picture |
| 229 | button.glassProminent.large | edge.top.rim | 30.9 | 6.7 | 24.2 | 6.05 | dark/picture |
| 230 | picker.menu.disabled | edge.top.rim | -13.9 | 10 | -23.9 | 5.97 | light/picture |
| 231 | label.cjk | ink.colour | (253, 253, 252) | (177, 177, 177) | 17.64 | 5.88 | dark/picture |
| 232 | button.glassProminent.disabled.large | ink.colour | (144, 141, 135) | (102, 112, 133) | 17.6 | 5.87 | light/picture |
| 233 | button.glassProminent.disabled.regular | ink.colour | (142, 139, 132) | (102, 112, 132) | 17.33 | 5.78 | light/picture |
| 234 | button.glassProminent.regular | width | 229 | 246 | -17 | 5.67 | dark/flat |
| 235 | button.glassProminent.disabled.regular | width | 229 | 246 | -17 | 5.67 | dark/flat |
| 236 | button.glass.large | ink.left | 66 | 83 | -17 | 5.67 | dark/flat |
| 237 | button.borderedProminent.large | ink.left | 64 | 81 | -17 | 5.67 | dark/flat |
| 238 | button.glass.destructive.large | ink.left | 66 | 83 | -17 | 5.67 | dark/flat |
| 239 | button.glass.disabled.large | ink.left | 67 | 84 | -17 | 5.67 | dark/flat |
| 240 | press.button.glass | ink.left | 66 | 83 | -17 | 5.67 | dark/flat |
| 241 | button.bordered.regular | edge.bottom.rim | -10 | 12 | -22 | 5.5 | light/flat |
| 242 | button.glassProminent.regular | edge.bottom.outline | 40.7 | 8.6 | 32.1 | 5.35 | light/picture |
| 243 | textfield.roundedBorder | body.deltaE | (0, 0, 0) | (38, 40, 46) | 10.69 | 5.34 | dark/flat |
| 244 | textfield.roundedBorder.placeholder | body.deltaE | (0, 0, 0) | (38, 40, 46) | 10.69 | 5.34 | dark/flat |
| 245 | textfield.cjk | body.deltaE | (0, 0, 0) | (38, 40, 46) | 10.69 | 5.34 | dark/flat |
| 246 | button.bordered.regular | edge.top.rim | -8.5 | 12 | -20.5 | 5.12 | light/flat |
| 247 | button.bordered.large | edge.top.rim | -8.5 | 12 | -20.5 | 5.12 | light/flat |
| 248 | button.borderedProminent.large | ink.stroke | 3.657 | 5.946 | -2.289 | 5.09 | dark/picture |
| 249 | button.glassProminent.large | ink.stroke | 3.656 | 5.925 | -2.269 | 5.04 | dark/picture |
| 250 | button.glassProminent.large | ink.left | 66 | 81 | -15 | 5 | dark/flat |
| 251 | press.button.glassProminent | ink.left | 66 | 81 | -15 | 5 | dark/flat |
| 252 | press.button.glassProminent | ink.stroke | 3.662 | 5.896 | -2.234 | 4.96 | dark/picture |
| 253 | button.glassProminent.disabled.large | ink.stroke | 3.653 | 5.837 | -2.184 | 4.85 | dark/flat |
| 254 | button.glass.cjk | ink.width | 195 | 166 | 29 | 4.83 | light/flat |
| 255 | textfield.roundedBorder | edge.top.rim | 0 | -19.1 | 19.1 | 4.78 | light/flat |
| 256 | textfield.roundedBorder | edge.bottom.rim | 0 | -19.1 | 19.1 | 4.78 | light/flat |
| 257 | textfield.roundedBorder.placeholder | edge.top.rim | 0 | -19.1 | 19.1 | 4.78 | light/flat |
| 258 | textfield.roundedBorder.placeholder | edge.bottom.rim | 0 | -19.1 | 19.1 | 4.78 | light/flat |
| 259 | textfield.cjk | edge.top.rim | 0 | -19.1 | 19.1 | 4.78 | light/flat |
| 260 | textfield.cjk | edge.bottom.rim | 0 | -19.1 | 19.1 | 4.78 | light/flat |
| 261 | button.glass.regular | width | 229 | 243 | -14 | 4.67 | dark/flat |
| 262 | button.borderedProminent.regular | ink.left | 40 | 54 | -14 | 4.67 | dark/flat |
| 263 | button.glass.destructive.regular | width | 229 | 243 | -14 | 4.67 | dark/flat |
| 264 | button.glass.disabled.regular | width | 229 | 243 | -14 | 4.67 | dark/flat |
| 265 | button.glassProminent.disabled.large | ink.left | 67 | 81 | -14 | 4.67 | dark/flat |
| 266 | button.glass.disabled.large | ink.colour | (119, 119, 119) | (82, 82, 82) | 13.81 | 4.6 | light/flat |
| 267 | button.glass.disabled.regular | opacity | 0.882 | 0.655 | 0.227 | 4.54 | light/flat |
| 268 | picker.menu.disabled | ink.colour | (191, 140, 67) | (149, 106, 44) | 13.19 | 4.4 | light/picture |
| 269 | button.glass.disabled.regular | ink.colour | (117, 117, 117) | (82, 82, 82) | 13.13 | 4.38 | light/flat |
| 270 | tabbar | radius | 92.37 | 105.2 | -12.83 | 4.28 | dark/picture |
| 271 | button.glass.disabled.large | opacity | 0.93 | 0.722 | 0.208 | 4.16 | light/flat |
| 272 | picker.segmented.disabled | body.deltaE | (142, 142, 145) | (168, 168, 170) | 8.09 | 4.04 | dark/flat |
| 273 | button.glassProminent.regular | ink.left | 42 | 54 | -12 | 4 | dark/flat |
| 274 | button.glassProminent.disabled.regular | ink.left | 43 | 55 | -12 | 4 | dark/flat |
| 275 | picker.segmented | height | 84 | 96 | -12 | 4 | dark/flat |
| 276 | picker.segmented.disabled | height | 84 | 96 | -12 | 4 | dark/flat |
| 277 | button.glass.cjk | ink.height | 47 | 41 | 6 | 4 | dark/picture |
| 278 | menu | height | 753 | 741 | 12 | 4 | dark/flat/menu |
| 279 | slider.disabled | opacity | 0.611 | 0.42 | 0.191 | 3.82 | dark/flat |
| 280 | press.button.glass | radius | 91.12 | 80.05 | 11.07 | 3.69 | light/flat/press.button.glass |
| 281 | button.glass.regular | ink.left | 42 | 53 | -11 | 3.67 | dark/flat |
| 282 | button.glass.destructive.regular | ink.left | 42 | 53 | -11 | 3.67 | dark/flat |
| 283 | button.glass.cjk | ink.left | 43 | 54 | -11 | 3.67 | dark/flat |
| 284 | button.glassProminent.regular | ink.stroke | 3.66 | 5.242 | -1.582 | 3.52 | dark/picture |
| 285 | button.glassProminent.disabled.regular | ink.stroke | 3.615 | 5.191 | -1.576 | 3.5 | dark/flat |
| 286 | button.borderedProminent.regular | ink.stroke | 3.657 | 5.226 | -1.569 | 3.49 | dark/picture |
| 287 | picker.menu.disabled | body.deltaE | (119, 119, 120) | (137, 137, 137) | 6.94 | 3.47 | light/flat |
| 288 | button.glassProminent.regular | ink.height | 37 | 32 | 5 | 3.33 | dark/picture |
| 289 | button.plain.regular | ink.height | 37 | 32 | 5 | 3.33 | light/flat |
| 290 | button.glass.disabled.regular | ink.left | 43 | 53 | -10 | 3.33 | dark/flat |
| 291 | button.glass.destructive.large | ink.stroke | 3.684 | 5.182 | -1.498 | 3.33 | dark/picture |
| 292 | press.button.glass | ink.height | 43 | 38 | 5 | 3.33 | light/flat/press.button.glass |
| 293 | press.segmented | body.deltaE | (122, 122, 125) | (140, 140, 140) | 6.62 | 3.31 | dark/flat/press.segmented |
| 294 | button.glass.large | ink.stroke | 3.657 | 5.14 | -1.483 | 3.3 | dark/flat |
| 295 | press.button.glass | ink.stroke | 3.657 | 5.14 | -1.483 | 3.3 | dark/flat |
| 296 | button.glass.disabled.large | ink.stroke | 3.653 | 5.134 | -1.481 | 3.29 | dark/flat |
| 297 | press.button.glassProminent | radius | 90.66 | 80.84 | 9.82 | 3.27 | light/flat/press.button.glassProminent |
| 298 | searchbar | radius | 65.72 | 75.37 | -9.65 | 3.22 | dark/picture |
| 299 | picker.menu | edge.bottom.rim | 0 | 12 | -12 | 3 | dark/flat |
| 300 | picker.menu.disabled | edge.bottom.rim | 0 | 12 | -12 | 3 | dark/flat |
| 301 | button.borderedProminent.large | edge.top.outline | 22.9 | 5.4 | 17.5 | 2.92 | light/picture |
| 302 | stepper | body.deltaE | (122, 122, 123) | (137, 137, 137) | 5.7 | 2.85 | light/flat |
| 303 | glass.clear.capsule | body.deltaE | (154, 154, 154) | (137, 137, 137) | 5.71 | 2.85 | dark/flat |
| 304 | glass.clear.circle | body.deltaE | (154, 154, 154) | (137, 137, 137) | 5.71 | 2.85 | dark/flat |
| 305 | press.button.glass | ink.width | 172 | 155 | 17 | 2.83 | light/picture/press.button.glass |
| 306 | button.glass.regular | ink.height | 37 | 33 | 4 | 2.67 | light/flat |
| 307 | button.bordered.regular | ink.height | 37 | 33 | 4 | 2.67 | light/flat |
| 308 | button.borderedProminent.regular | ink.height | 37 | 33 | 4 | 2.67 | dark/picture |
| 309 | button.glass.destructive.regular | ink.height | 37 | 33 | 4 | 2.67 | dark/picture |
| 310 | button.glass.disabled.regular | ink.height | 36 | 32 | 4 | 2.67 | dark/flat |
| 311 | button.glassProminent.disabled.regular | ink.height | 36 | 32 | 4 | 2.67 | dark/flat |
| 312 | press.button.glassProminent | ink.height | 43 | 39 | 4 | 2.67 | dark/flat/press.button.glassProminent |
| 313 | form.grouped | body.deltaE | (29, 29, 31) | (43, 44, 49) | 5.29 | 2.65 | dark/flat |
| 314 | picker.menu.disabled | edge.top.outline | -5.6 | 9.4 | -15 | 2.5 | light/picture |
| 315 | glass.regular.rect | shadow.depth | -5 | 0 | -5 | 2.5 | dark/flat |
| 316 | picker.segmented | body.deltaE | (153, 153, 158) | (141, 141, 141) | 4.89 | 2.44 | dark/flat |
| 317 | button.borderedProminent.large | edge.bottom.outline | 22.3 | 7.9 | 14.4 | 2.4 | light/picture |
| 318 | button.bordered.regular | edge.bottom.outline | -2.3 | 12 | -14.3 | 2.38 | light/flat |
| 319 | button.glass.cjk | ink.stroke | 3.331 | 4.397 | -1.066 | 2.37 | dark/picture |
| 320 | button.bordered.regular | body.deltaE | (125, 125, 128) | (137, 137, 137) | 4.72 | 2.36 | dark/flat |
| 321 | button.bordered.large | body.deltaE | (125, 125, 128) | (137, 137, 137) | 4.72 | 2.36 | dark/flat |
| 322 | picker.menu | ink.baseline | 23.5 | 27 | -3.5 | 2.33 | dark/flat |
| 323 | picker.menu.disabled | ink.baseline | 23.5 | 27 | -3.5 | 2.33 | dark/picture |
| 324 | label.cjk | ink.stroke | 0.93 | 1.96 | -1.03 | 2.29 | dark/picture |
| 325 | searchbar | body.deltaE | (126, 126, 128) | (138, 138, 138) | 4.53 | 2.27 | dark/flat |
| 326 | button.glass.disabled.regular | ink.stroke | 3.615 | 4.591 | -0.976 | 2.17 | dark/flat |
| 327 | press.button.glassProminent | ink.width | 172 | 159 | 13 | 2.17 | dark/picture/press.button.glassProminent |
| 328 | textfield.roundedBorder | edge.top.outline | 51 | 38.1 | 12.9 | 2.15 | dark/flat |
| 329 | textfield.roundedBorder | edge.bottom.outline | 51 | 38.1 | 12.9 | 2.15 | dark/flat |
| 330 | textfield.roundedBorder.placeholder | edge.top.outline | 51 | 38.1 | 12.9 | 2.15 | dark/flat |
| 331 | textfield.roundedBorder.placeholder | edge.bottom.outline | 51 | 38.1 | 12.9 | 2.15 | dark/flat |
| 332 | textfield.cjk | edge.top.outline | 51 | 38.1 | 12.9 | 2.15 | dark/flat |
| 333 | textfield.cjk | edge.bottom.outline | 51 | 38.1 | 12.9 | 2.15 | dark/flat |
| 334 | button.plain.regular | edge.top.outline | 0 | 12.6 | -12.6 | 2.1 | dark/picture |
| 335 | button.glass.destructive.regular | ink.stroke | 3.691 | 4.634 | -0.943 | 2.1 | dark/picture |
| 336 | button.glass.regular | ink.stroke | 3.664 | 4.595 | -0.931 | 2.07 | dark/flat |
| 337 | toggle.switch.disabled | opacity | 0.505 | 0.402 | 0.103 | 2.06 | dark/flat |
| 338 | button.glass.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 339 | button.glassProminent.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 340 | button.bordered.regular | edge.top.outline | 0 | 12 | -12 | 2 | dark/flat |
| 341 | button.bordered.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/flat |
| 342 | button.glass.destructive.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 343 | button.glass.disabled.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 344 | button.glassProminent.disabled.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 345 | button.glass.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 346 | button.glassProminent.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 347 | button.bordered.large | edge.top.outline | 0 | 12 | -12 | 2 | dark/flat |
| 348 | button.bordered.large | shadow.reach | 12 | 0 | 12 | 2 | dark/flat |
| 349 | button.plain.large | edge.top.outline | 0 | 12 | -12 | 2 | dark/flat |
| 350 | button.glass.destructive.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 351 | button.glass.disabled.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 352 | button.glassProminent.disabled.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 353 | picker.menu | edge.bottom.outline | 0 | 12 | -12 | 2 | dark/flat |
| 354 | picker.menu.disabled | edge.bottom.outline | 0 | 12 | -12 | 2 | dark/flat |
| 355 | stepper | width | 279 | 285 | -6 | 2 | dark/flat |
| 356 | button.glass.cjk | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 357 | glass.regular.rect | ink.left | 161 | 155 | 6 | 2 | light/picture |
| 358 | glass.regular.rect | shadow.reach | 12 | 0 | 12 | 2 | dark/flat |
| 359 | glass.regular.capsule | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 360 | glass.regular.circle | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 361 | toolbar.leading | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 362 | toolbar.trailing | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 363 | tabbar | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 364 | sheet | shadow.reach | 12 | 0 | 12 | 2 | dark/flat/sheet |
| 365 | alert | shadow.reach | 12 | 0 | 12 | 2 | dark/flat/alert |
| 366 | dialog | shadow.reach | 12 | 0 | 12 | 2 | dark/flat/dialog |
| 367 | press.button.glass | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 368 | press.button.glass | ink.baseline | 22.5 | 19.5 | 3 | 2 | light/flat/press.button.glass |
| 369 | press.button.glassProminent | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 370 | picker.segmented.disabled | opacity | 0.503 | 0.408 | 0.095 | 1.9 | light/flat |
| 371 | glass.regular.capsule | ink.stroke | 3.42 | 4.27 | -0.85 | 1.89 | dark/picture |
| 372 | textfield.cjk | ink.stroke | 3.241 | 4.079 | -0.838 | 1.86 | dark/flat |
| 373 | glass.clear.capsule | ink.stroke | 3.386 | 4.212 | -0.826 | 1.84 | dark/flat |
| 374 | button.glass.regular | ink.width | 146 | 135 | 11 | 1.83 | dark/flat |
| 375 | button.glass.destructive.regular | ink.width | 146 | 135 | 11 | 1.83 | dark/picture |
| 376 | textfield.roundedBorder | ink.stroke | 3.354 | 4.167 | -0.813 | 1.81 | dark/flat |
| 377 | textfield.roundedBorder.placeholder | ink.stroke | 3.516 | 4.311 | -0.795 | 1.77 | dark/flat |
| 378 | button.borderedProminent.regular | edge.top.rim | 0 | 7 | -7 | 1.75 | dark/flat |
| 379 | button.borderedProminent.regular | edge.bottom.rim | 0 | 7 | -7 | 1.75 | dark/flat |
| 380 | glass.regular.rect | ink.stroke | 3.512 | 4.297 | -0.785 | 1.74 | dark/flat |
| 381 | button.borderedProminent.large | edge.top.rim | 0.2 | 7 | -6.8 | 1.7 | dark/flat |
| 382 | button.borderedProminent.large | edge.bottom.rim | 0.2 | 7 | -6.8 | 1.7 | dark/flat |
| 383 | glass.clear.rect | ink.stroke | 3.395 | 4.153 | -0.758 | 1.68 | dark/flat |
| 384 | button.glass.regular | height | 107 | 102 | 5 | 1.67 | light/flat |
| 385 | button.glassProminent.regular | height | 107 | 102 | 5 | 1.67 | light/flat |
| 386 | button.plain.regular | ink.width | 145 | 135 | 10 | 1.67 | dark/flat |
| 387 | button.glass.destructive.regular | height | 107 | 102 | 5 | 1.67 | light/flat |
| 388 | button.glass.disabled.regular | height | 107 | 102 | 5 | 1.67 | light/flat |
| 389 | button.glass.disabled.regular | ink.width | 145 | 135 | 10 | 1.67 | dark/flat |
| 390 | button.glassProminent.disabled.regular | height | 107 | 102 | 5 | 1.67 | light/flat |
| 391 | button.glass.large | height | 151 | 156 | -5 | 1.67 | dark/flat |
| 392 | button.glassProminent.large | height | 151 | 156 | -5 | 1.67 | dark/flat |
| 393 | button.borderedProminent.large | height | 151 | 156 | -5 | 1.67 | dark/flat |
| 394 | button.glass.destructive.large | height | 151 | 156 | -5 | 1.67 | dark/flat |
| 395 | button.glass.disabled.large | height | 151 | 156 | -5 | 1.67 | dark/flat |
| 396 | button.glassProminent.disabled.large | height | 151 | 156 | -5 | 1.67 | dark/flat |
| 397 | button.glassProminent.disabled.large | ink.width | 145 | 155 | -10 | 1.67 | dark/flat |
| 398 | glass.container.fusion | shadow.reach | 10 | 0 | 10 | 1.67 | dark/picture |
| 399 | menu | scrim | -5 | 0 | -5 | 1.67 | dark/picture/menu |
| 400 | press.button.glassProminent | ink.baseline | 22.5 | 20 | 2.5 | 1.67 | dark/flat/press.button.glassProminent |
| 401 | button.plain.regular | body.deltaE | (128, 128, 128) | (137, 137, 137) | 3.3 | 1.65 | dark/flat |
| 402 | button.plain.large | body.deltaE | (128, 128, 128) | (137, 137, 137) | 3.3 | 1.65 | dark/flat |
| 403 | picker.menu | body.deltaE | (128, 128, 128) | (137, 137, 137) | 3.3 | 1.65 | dark/flat |
| 404 | button.glassProminent.disabled.regular | shadow.depth | -3 | 0 | -3 | 1.5 | dark/picture |
| 405 | button.glassProminent.large | ink.width | 146 | 155 | -9 | 1.5 | dark/flat |
| 406 | button.borderedProminent.large | ink.width | 146 | 155 | -9 | 1.5 | dark/flat |
| 407 | button.glassProminent.disabled.large | shadow.depth | -3 | 0 | -3 | 1.5 | dark/picture |
| 408 | toolbar.leading | shadow.depth | -3 | 0 | -3 | 1.5 | dark/picture |
| 409 | tabbar | shadow.depth | -3 | 0 | -3 | 1.5 | dark/picture |
| 410 | button.glass.regular | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 411 | button.glassProminent.regular | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 412 | button.glass.destructive.regular | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 413 | button.glass.disabled.regular | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 414 | button.glass.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 415 | button.glassProminent.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 416 | button.glass.disabled.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 417 | toolbar.trailing | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 418 | press.button.glass | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 419 | press.button.glassProminent | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 420 | button.bordered.regular | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | dark/flat |
| 421 | button.bordered.large | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | dark/flat |
| 422 | button.glass.destructive.large | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | dark/picture |
| 423 | glass.regular.capsule | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | dark/picture |
| 424 | button.glassProminent.disabled.regular | radius | 54.17 | 50.07 | 4.1 | 1.37 | light/flat |
| 425 | button.glassProminent.disabled.large | ink.height | 36 | 38 | -2 | 1.33 | light/picture |
| 426 | toggle.switch.off | width | 183 | 187 | -4 | 1.33 | dark/picture |
| 427 | button.glass.cjk | height | 106 | 102 | 4 | 1.33 | light/flat |
| 428 | button.glass.cjk | ink.baseline | 25 | 23 | 2 | 1.33 | dark/picture |
| 429 | textfield.roundedBorder.placeholder | ink.height | 37 | 39 | -2 | 1.33 | dark/flat |
| 430 | glass.clear.rect | ink.left | 185 | 181 | 4 | 1.33 | dark/flat |
| 431 | glass.clear.rect | width | 484 | 480 | 4 | 1.33 | dark/flat |
| 432 | glass.regular.capsule | height | 136 | 132 | 4 | 1.33 | light/flat |
| 433 | glass.regular.capsule | width | 484 | 480 | 4 | 1.33 | dark/flat |
| 434 | glass.clear.capsule | width | 484 | 480 | 4 | 1.33 | dark/flat |
| 435 | glass.regular.circle | height | 196 | 192 | 4 | 1.33 | light/flat |
| 436 | glass.regular.circle | width | 196 | 192 | 4 | 1.33 | dark/flat |
| 437 | glass.clear.circle | width | 196 | 192 | 4 | 1.33 | dark/flat |
| 438 | glass.container.fusion | height | 196 | 192 | 4 | 1.33 | light/flat |
| 439 | glass.container.fusion | width | 406 | 402 | 4 | 1.33 | dark/flat |
| 440 | toolbar.leading | height | 136 | 132 | 4 | 1.33 | light/flat |
| 441 | toolbar.leading | width | 136 | 132 | 4 | 1.33 | dark/flat |
| 442 | toolbar.trailing | height | 136 | 132 | 4 | 1.33 | light/flat |
| 443 | tabbar | width | 1084 | 1080 | 4 | 1.33 | dark/flat |
| 444 | picker.segmented.disabled | radius | 51.7 | 47.84 | 3.86 | 1.29 | light/picture |
| 445 | button.glassProminent.regular | radius | 53.53 | 49.72 | 3.81 | 1.27 | light/picture |
| 446 | button.glass.destructive.regular | radius | 54.06 | 50.43 | 3.63 | 1.21 | light/flat |
| 447 | button.glass.large | radius | 74.62 | 78.17 | -3.55 | 1.18 | dark/picture |
| 448 | button.glassProminent.regular | ink.width | 146 | 139 | 7 | 1.17 | dark/picture |
| 449 | button.borderedProminent.regular | ink.width | 146 | 139 | 7 | 1.17 | dark/picture |
| 450 | button.glassProminent.disabled.regular | ink.width | 145 | 138 | 7 | 1.17 | dark/flat |
| 451 | button.glass.disabled.large | radius | 74.68 | 78.09 | -3.41 | 1.14 | dark/picture |
| 452 | glass.clear.rect | body.deltaE | (154, 154, 154) | (147, 147, 147) | 2.27 | 1.14 | dark/flat |
| 453 | glass.regular.circle | shadow.depth | -2.2 | 0 | -2.2 | 1.1 | dark/picture |
| 454 | button.borderedProminent.regular | edge.top.outline | 0.5 | 7 | -6.5 | 1.08 | dark/flat |
| 455 | button.borderedProminent.regular | edge.bottom.outline | 0.5 | 7 | -6.5 | 1.08 | dark/flat |
| 456 | button.glass.regular | radius | 54.06 | 50.87 | 3.19 | 1.06 | light/flat |
| 457 | button.glass.disabled.regular | radius | 54.06 | 50.87 | 3.19 | 1.06 | light/flat |
| 458 | button.glass.cjk | shadow.depth | -2.1 | 0 | -2.1 | 1.05 | dark/picture |
| 459 | button.glassProminent.disabled.large | radius | 74.53 | 77.61 | -3.08 | 1.03 | dark/picture |
| 460 | button.glassProminent.regular | ink.baseline | 19.5 | 18 | 1.5 | 1 | dark/picture |
| 461 | button.glassProminent.large | radius | 74.47 | 77.48 | -3.01 | 1 | dark/picture |
| 462 | button.glassProminent.large | ink.baseline | 19.5 | 18 | 1.5 | 1 | dark/picture |
| 463 | button.plain.large | ink.width | 145 | 151 | -6 | 1 | dark/flat |
| 464 | button.glass.disabled.large | ink.width | 145 | 151 | -6 | 1 | light/picture |
| 465 | button.bordered.large | radius | 75 | 78.01 | -3.01 | 1 | dark/picture |
| 466 | button.glass.cjk | width | 279 | 276 | 3 | 1 | dark/flat |
| 467 | glass.regular.capsule | ink.left | 152 | 149 | 3 | 1 | dark/flat |
| 468 | glass.clear.capsule | ink.left | 152 | 149 | 3 | 1 | dark/flat |
| 469 | dialog | scrim | -3 | 0 | -3 | 1 | dark/picture/dialog |
| 470 | button.borderedProminent.large | radius | 74.47 | 77.44 | -2.97 | 0.99 | dark/picture |
| 471 | glass.regular.capsule | radius | 68.62 | 65.7 | 2.92 | 0.97 | light/flat |
| 472 | toolbar.trailing | radius | 68.62 | 65.7 | 2.92 | 0.97 | light/flat |
| 473 | glass.clear.rect | radius | 50.84 | 47.95 | 2.89 | 0.96 | dark/picture |
| 474 | button.glass.cjk | radius | 49.77 | 52.58 | -2.81 | 0.94 | dark/picture |
| 475 | button.glass.large | ink.width | 146 | 151 | -5 | 0.83 | dark/flat |
| 476 | button.glass.destructive.large | ink.width | 146 | 151 | -5 | 0.83 | dark/flat |
| 477 | button.glass.destructive.large | radius | 74.65 | 76.98 | -2.33 | 0.78 | dark/picture |
| 478 | toggle.switch.off | radius | 40.79 | 43.05 | -2.26 | 0.75 | light/picture |
| 479 | toggle.switch.on | radius | 40.44 | 42.64 | -2.2 | 0.73 | dark/picture |
| 480 | glass.container.fusion | radius | 97.81 | 95.62 | 2.19 | 0.73 | light/flat |
| 481 | toolbar.leading | radius | 64.01 | 66.09 | -2.08 | 0.69 | dark/picture |
| 482 | button.glass.large | ink.height | 37 | 38 | -1 | 0.67 | dark/flat |
| 483 | button.glassProminent.large | ink.height | 37 | 38 | -1 | 0.67 | dark/flat |
| 484 | button.bordered.large | ink.height | 37 | 38 | -1 | 0.67 | dark/flat |
| 485 | button.borderedProminent.large | ink.height | 37 | 38 | -1 | 0.67 | dark/flat |
| 486 | button.plain.large | ink.height | 37 | 38 | -1 | 0.67 | dark/flat |
| 487 | button.glass.destructive.large | ink.height | 37 | 38 | -1 | 0.67 | dark/flat |
| 488 | button.glass.disabled.large | ink.height | 36 | 37 | -1 | 0.67 | light/picture |
| 489 | toggle.switch.off | height | 84 | 86 | -2 | 0.67 | dark/picture |
| 490 | toggle.switch.on | height | 84 | 86 | -2 | 0.67 | dark/picture |
| 491 | picker.menu | ink.height | 47 | 48 | -1 | 0.67 | dark/flat |
| 492 | textfield.roundedBorder | ink.height | 37 | 38 | -1 | 0.67 | dark/flat |
| 493 | textfield.roundedBorder | ink.baseline | 20 | 19 | 1 | 0.67 | dark/flat |
| 494 | textfield.cjk | ink.height | 49 | 50 | -1 | 0.67 | dark/flat |
| 495 | textfield.cjk | ink.baseline | 27 | 26 | 1 | 0.67 | dark/flat |
| 496 | label.cjk | ink.height | 51 | 52 | -1 | 0.67 | dark/flat |
| 497 | picker.menu.disabled | ink.height | 47 | 48 | -1 | 0.67 | dark/picture |
| 498 | glass.clear.rect | ink.baseline | 20 | 19 | 1 | 0.67 | dark/flat |
| 499 | glass.regular.capsule | ink.baseline | 28 | 27 | 1 | 0.67 | dark/flat |
| 500 | glass.clear.capsule | ink.baseline | 28 | 27 | 1 | 0.67 | dark/flat |
| 501 | glass.regular.circle | radius | 97.8 | 95.81 | 1.99 | 0.66 | light/flat |
| 502 | glass.container.fusion | shadow.depth | -1.3 | 0 | -1.3 | 0.65 | dark/picture |
| 503 | glass.clear.circle | radius | 94.52 | 96.24 | -1.72 | 0.57 | dark/picture |
| 504 | picker.segmented | radius | 49 | 47.89 | 1.11 | 0.37 | light/picture |
| 505 | press.segmented | radius | 48.93 | 47.82 | 1.11 | 0.37 | light/picture |
| 506 | button.glass.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 507 | button.bordered.regular | ink.baseline | 18.5 | 19 | -0.5 | 0.33 | dark/flat |
| 508 | button.borderedProminent.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 509 | button.borderedProminent.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 510 | button.plain.regular | ink.baseline | 18.5 | 19 | -0.5 | 0.33 | dark/flat |
| 511 | button.glass.destructive.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 512 | button.glass.disabled.regular | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 513 | button.glassProminent.disabled.regular | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 514 | button.glass.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 515 | button.bordered.large | ink.baseline | 18.5 | 19 | -0.5 | 0.33 | dark/flat |
| 516 | button.borderedProminent.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 517 | button.plain.large | ink.baseline | 18.5 | 19 | -0.5 | 0.33 | dark/flat |
| 518 | button.glass.destructive.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 519 | button.glass.disabled.large | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 520 | button.glassProminent.disabled.large | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 521 | textfield.roundedBorder.placeholder | ink.width | 264 | 266 | -2 | 0.33 | dark/flat |
| 522 | label.cjk | ink.baseline | 25.5 | 26 | -0.5 | 0.33 | dark/flat |
| 523 | glass.regular.rect | ink.width | 169 | 171 | -2 | 0.33 | light/picture |
| 524 | glass.clear.rect | height | 301 | 300 | 1 | 0.33 | dark/picture |
| 525 | glass.clear.rect | ink.width | 116 | 118 | -2 | 0.33 | dark/flat |
| 526 | glass.clear.capsule | radius | 65.29 | 66.01 | -0.72 | 0.24 | dark/picture |
| 527 | toggle.switch.disabled | radius | 40.49 | 41.16 | -0.67 | 0.22 | dark/picture |
| 528 | button.bordered.regular | radius | 50.59 | 51.15 | -0.56 | 0.19 | dark/picture |
| 529 | textfield.roundedBorder | ink.width | 92 | 93 | -1 | 0.17 | dark/flat |
| 530 | button.borderedProminent.regular | radius | 50.13 | 49.65 | 0.48 | 0.16 | light/picture |
| 531 | button.glass.regular | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 532 | button.borderedProminent.regular | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 533 | button.borderedProminent.regular | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 534 | button.plain.regular | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 535 | button.plain.regular | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 536 | button.glass.destructive.regular | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 537 | button.glass.large | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 538 | button.borderedProminent.large | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 539 | button.borderedProminent.large | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 540 | button.plain.large | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 541 | button.plain.large | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 542 | button.glass.destructive.large | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 543 | toggle.switch.on | width | 189 | 189 | 0 | 0 | dark/flat |
| 544 | toggle.switch.disabled | height | 84 | 84 | 0 | 0 | dark/flat |
| 545 | toggle.switch.disabled | width | 189 | 189 | 0 | 0 | dark/flat |
| 546 | picker.menu | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 547 | picker.menu | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 548 | picker.menu.disabled | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 549 | picker.menu.disabled | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 550 | stepper | height | 96 | 96 | 0 | 0 | dark/flat |
| 551 | button.glass.cjk | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 552 | textfield.roundedBorder | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 553 | textfield.roundedBorder | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 554 | textfield.roundedBorder | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 555 | textfield.roundedBorder.placeholder | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 556 | textfield.roundedBorder.placeholder | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 557 | textfield.roundedBorder.placeholder | ink.baseline | 19 | 19 | 0 | 0 | dark/flat |
| 558 | textfield.cjk | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 559 | textfield.cjk | ink.width | 249 | 249 | 0 | 0 | dark/flat |
| 560 | textfield.cjk | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 561 | textfield.cjk | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 562 | glass.regular.rect | ink.height | 48 | 48 | 0 | 0 | dark/flat |
| 563 | glass.regular.rect | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 564 | glass.clear.rect | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 565 | glass.clear.rect | ink.height | 39 | 39 | 0 | 0 | dark/flat |
| 566 | glass.clear.rect | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 567 | glass.clear.rect | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 568 | glass.regular.capsule | ink.width | 181 | 181 | 0 | 0 | dark/flat |
| 569 | glass.regular.capsule | ink.height | 47 | 47 | 0 | 0 | dark/flat |
| 570 | glass.regular.capsule | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 571 | glass.clear.capsule | height | 132 | 132 | 0 | 0 | dark/flat |
| 572 | glass.clear.capsule | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 573 | glass.clear.capsule | ink.width | 181 | 181 | 0 | 0 | dark/flat |
| 574 | glass.clear.capsule | ink.height | 47 | 47 | 0 | 0 | dark/flat |
| 575 | glass.clear.capsule | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 576 | glass.clear.capsule | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 577 | glass.clear.circle | height | 192 | 192 | 0 | 0 | dark/flat |
| 578 | glass.clear.circle | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 579 | glass.clear.circle | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 580 | form.grouped | width | 1110 | 1110 | 0 | 0 | dark/flat |
| 581 | sheet | height | 1353 | 1353 | 0 | 0 | dark/flat/sheet |
| 582 | alert | width | 960 | 960 | 0 | 0 | dark/flat/alert |
| 583 | dialog | width | 720 | 720 | 0 | 0 | dark/flat/dialog |
| 584 | press.slider [drag.slider] | width | 900 | 900 | 0 | 0 | dark/flat/drag.slider |

## Per slot (flat backdrop)

| slot | theme | box N / W | radius N / W | ink h N / W | stroke N / W | body N / W (ΔE) | edge top rows 0–3 N / W | shadow N / W | opacity N / W |
|---|---|---|---|---|---|---|---|---|---|
| button.glass.mini | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.small | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.regular | dark | 229×103 / 243×102 | 50.81 / 50.87 | 37 / 34 | 3.664 / 4.595 | (133, 133, 133) / (137, 137, 137) (1.52) | (37, 32, 22, 9) / (12, 12, 4, -0) | -2 / 0 | – / – |
| button.glassProminent.mini | dark | 201×84 / – | 40.79 / – | 33 / – | 3.228 / – | – | (34, 27, 18, 8) / – | -2 / – | – / – |
| button.glassProminent.small | dark | 201×84 / – | 40.79 / – | 33 / – | 3.228 / – | – | (34, 27, 18, 8) / – | -2 / – | – / – |
| button.glassProminent.regular | dark | 229×103 / 246×102 | 50.62 / 49.86 | 37 / 34 | 3.661 / 5.203 | (19, 151, 251) / (133, 147, 182) (15.9) | (33, 28, 18, 8) / (7, 7, 2, -0) | -2 / 0 | – / – |
| button.bordered.mini | dark | 130×33 / – | – / – | 33 / – | 1.354 / – | – | (0, 0, -3, -3) / – | -2.8 / – | – / – |
| button.bordered.small | dark | 130×33 / – | – / – | 33 / – | 1.354 / – | – | (0, 0, -3, -3) / – | -2.8 / – | – / – |
| button.bordered.regular | dark | 146×37 / 243×102 | – / 50.87 | 37 / 34 | 1.326 / 4.595 | (125, 125, 128) / (137, 137, 137) (4.72) | (0, 0, -2, -2) / (12, 12, 4, -0) | -2.8 / 0 | – / – |
| button.borderedProminent.mini | dark | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.small | dark | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.regular | dark | 225×103 / 246×102 | 50.21 / 49.86 | 37 / 34 | 3.657 / 5.203 | (0, 145, 255) / (133, 147, 182) (15.67) | (0, 0, 0, 0) / (7, 7, 2, -0) | 0 / 0 | – / – |
| button.plain.mini | dark | 145×37 / – | – / – | 37 / – | 1.317 / – | – | (0, 0, 75, 95) / – | 0 / – | – / – |
| button.plain.small | dark | 145×37 / – | – / – | 37 / – | 1.317 / – | – | (0, 0, 75, 95) / – | 0 / – | – / – |
| button.plain.regular | dark | 145×37 / 243×102 | – / 50.87 | 37 / 33 | 1.317 / 4.559 | (128, 128, 128) / (137, 137, 137) (3.3) | (0, 0, 75, 95) / (12, 12, 4, -0) | 0 / 0 | – / – |
| button.glass.destructive.mini | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.destructive.small | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.destructive.regular | dark | 229×103 / 243×102 | 50.81 / 50.33 | 37 / 34 | 3.664 / 4.592 | (133, 133, 133) / (182, 122, 124) (19.83) | (37, 32, 22, 9) / (7, 7, 2, -0) | -2 / 0 | – / – |
| button.glass.disabled.mini | dark | 201×84 / – | 40.97 / – | 31 / – | 3.112 / – | – | (40, 32, 22, 9) / – | -2 / – | 0.673 / – |
| button.glass.disabled.small | dark | 201×84 / – | 40.97 / – | 31 / – | 3.112 / – | – | (40, 32, 22, 9) / – | -2 / – | 0.673 / – |
| button.glass.disabled.regular | dark | 229×103 / 243×102 | 50.81 / 50.87 | 36 / 32 | 3.615 / 4.591 | (133, 133, 133) / (137, 137, 137) (1.51) | (37, 32, 22, 9) / (12, 12, 4, -0) | -2 / 0 | 0.677 / 0.693 |
| button.glassProminent.disabled.mini | dark | 201×84 / – | 40.94 / – | 31 / – | 3.112 / – | – | (39, 31, 21, 9) / – | -2 / – | 0.137 / – |
| button.glassProminent.disabled.small | dark | 201×84 / – | 40.94 / – | 31 / – | 3.112 / – | – | (39, 31, 21, 9) / – | -2 / – | 0.137 / – |
| button.glassProminent.disabled.regular | dark | 229×103 / 246×102 | 50.79 / 49.86 | 36 / 32 | 3.615 / 5.191 | (137, 137, 137) / (133, 147, 182) (14.42) | (36, 32, 22, 9) / (7, 7, 2, -0) | -2 / 0 | 0.131 / 0.932 |
| button.glass.large | dark | 277×151 / 312×156 | 75.04 / 77.87 | 37 / 38 | 3.657 / 5.14 | (133, 133, 133) / (137, 137, 137) (1.35) | (29, 32, 24, 12) / (12, 12, 4, 0) | -2 / 0 | – / – |
| button.glass.extraLarge | dark | 277×151 / – | 75.04 / – | 37 / – | 3.657 / – | – | (29, 32, 24, 12) / – | -2 / – | – / – |
| button.glassProminent.large | dark | 277×151 / 318×156 | 74.92 / 77.4 | 37 / 38 | 3.657 / 5.846 | (20, 151, 251) / (133, 147, 182) (15.88) | (26, 28, 21, 10) / (7, 7, 2, -0) | -2 / 0 | – / – |
| button.glassProminent.extraLarge | dark | 277×151 / – | 74.92 / – | 37 / – | 3.657 / – | – | (26, 28, 21, 10) / – | -2 / – | – / – |
| button.bordered.large | dark | 146×37 / 312×156 | – / 77.87 | 37 / 38 | 1.326 / 5.14 | (125, 125, 128) / (137, 137, 137) (4.72) | (0, 0, -2, -2) / (12, 12, 4, 0) | -2.8 / 0 | – / – |
| button.bordered.extraLarge | dark | 146×37 / – | – / – | 37 / – | 1.326 / – | – | (0, 0, -2, -2) / – | -2.8 / – | – / – |
| button.borderedProminent.large | dark | 273×151 / 318×156 | 74.5 / 77.4 | 37 / 38 | 3.657 / 5.846 | (0, 145, 255) / (133, 147, 182) (15.67) | (1, 0, 0, 0) / (7, 7, 2, -0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | dark | 273×151 / – | 74.5 / – | 37 / – | 3.657 / – | – | (1, 0, 0, 0) / – | 0 / – | – / – |
| button.plain.large | dark | 145×37 / 312×156 | – / 77.87 | 37 / 38 | 1.317 / 5.052 | (128, 128, 128) / (137, 137, 137) (3.3) | (0, 0, 75, 95) / (12, 12, 4, 0) | 0 / 0 | – / – |
| button.plain.extraLarge | dark | 145×37 / – | – / – | 37 / – | 1.317 / – | – | (0, 0, 75, 95) / – | 0 / – | – / – |
| button.glass.destructive.large | dark | 277×151 / 315×156 | 75.04 / 76.96 | 37 / 38 | 3.657 / 5.148 | (133, 133, 133) / (182, 122, 124) (19.82) | (29, 32, 24, 12) / (7, 7, 2, 0) | -2 / 0 | – / – |
| button.glass.destructive.extraLarge | dark | 277×151 / – | 75.04 / – | 37 / – | 3.657 / – | – | (29, 32, 24, 12) / – | -2 / – | – / – |
| button.glass.disabled.large | dark | 277×151 / 312×156 | 75.04 / 77.87 | 36 / 36 | 3.653 / 5.134 | (133, 133, 133) / (137, 137, 137) (1.35) | (29, 32, 24, 12) / (12, 12, 4, 0) | -2 / 0 | 0.747 / 0.751 |
| button.glass.disabled.extraLarge | dark | 277×151 / – | 75.04 / – | 36 / – | 3.653 / – | – | (29, 32, 24, 12) / – | -2 / – | 0.747 / – |
| button.glassProminent.disabled.large | dark | 277×151 / 318×156 | 75.03 / 77.4 | 36 / 36 | 3.653 / 5.837 | (137, 137, 137) / (133, 147, 182) (14.39) | (28, 31, 24, 12) / (7, 7, 2, 0) | -2 / 0 | 0.111 / 0.953 |
| button.glassProminent.disabled.extraLarge | dark | 277×151 / – | 75.03 / – | 36 / – | 3.653 / – | – | (28, 31, 24, 12) / – | -2 / – | 0.111 / – |
| toggle.switch.off | dark | 189×84 / 189×84 | 40.9 / 41.76 | 56 / 56 | 22.28 / 21.989 | (255, 255, 255) / (255, 255, 255) (0) | (-97, -95, -95, -95) / (-104, -104, -105, -105) | 0 / -2.4 | – / – |
| toggle.switch.on | dark | 189×84 / 189×84 | 40.44 / 40.9 | 56 / 56 | 22.28 / 22.194 | (255, 255, 255) / (255, 255, 255) (0) | (-90, -89, -89, -89) / (-92, -93, -93, -94) | 0 / -2.4 | – / – |
| toggle.switch.disabled | dark | 189×84 / 189×84 | 40.73 / 41.27 | 56 / 56 | 22.282 / 21.97 | (192, 192, 192) / (179, 179, 179) (3.46) | (-45, -45, -45, -45) / (-37, -37, -37, -38) | 0 / -0.9 | 0.505 / 0.402 |
| slider | dark | 900×88 / 900×67 | – / – | 72 / 60 | 23.469 / 19.584 | (140, 140, 140) / (152, 152, 152) (4.05) | (-16, -16, -16, -17) / (-30, -32, 45, 62) | -0.9 / -0.3 | – / – |
| slider.disabled | dark | 900×72 / 900×63 | – / – | 72 / 60 | 24.674 / 19.993 | (134, 134, 134) / (137, 137, 137) (1.08) | (39, 54, 54, 56) / (30, 34, 34, 33) | -1 / -0.3 | 0.611 / 0.42 |
| picker.segmented | dark | 416×84 / 480×96 | – / 48.12 | 30 / 64 | 3.329 / 11.502 | (153, 153, 158) / (141, 141, 141) (4.89) | (-5, -1, 0, 0) / (31, 36, 39, 37) | -2.8 / 0 | – / – |
| picker.segmented.disabled | dark | 416×84 / 480×96 | – / 48.12 | 29 / 64 | 3.182 / 3.481 | (142, 142, 145) / (168, 168, 170) (8.09) | (-2, -0, 0, 0) / (2, 4, 5, 4) | -1.9 / 0 | 0.523 / 0.555 |
| picker.menu | dark | 240×47 / 423×132 | – / 65.7 | 47 / 48 | 1.59 / 4.125 | (128, 128, 128) / (137, 137, 137) (3.3) | (-4, -5, -5, -5) / (12, 12, 4, 0) | 0 / 0 | – / – |
| picker.menu.disabled | dark | 240×47 / 423×132 | – / 65.7 | – / 47 | – / 4.123 | (142, 142, 144) / (137, 137, 137) (2.04) | (3, 8, 6, 7) / (12, 12, 4, 0) | 0 / 0 | 0.274 / 0.763 |
| stepper | dark | 279×96 / 285×96 | 49.18 / 48.05 | 39 / 32 | 4.666 / 4.923 | (136, 136, 137) / (137, 137, 137) (0.68) | (-0, -0, -0, -0) / (12, 12, 4, -0) | 0 / 0 | – / – |
| button.glass.cjk | dark | 279×102 / 276×102 | 50.14 / 50.87 | 46 / 41 | 3.33 / 4.367 | (133, 133, 133) / (137, 137, 137) (1.47) | (42, 31, 21, 9) / (12, 12, 4, -0) | -2 / 0 | – / – |
| textfield.roundedBorder | dark | 900×102 / 996×132 | 13.31 / 64.67 | 37 / 38 | 3.354 / 4.167 | (0, 0, 0) / (38, 40, 46) (10.69) | (51, 0, 0, 0) / (38, 19, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | dark | 900×102 / 996×132 | 13.31 / 64.67 | 37 / 39 | 3.516 / 4.311 | (0, 0, 0) / (38, 40, 46) (10.69) | (51, 0, 0, 0) / (38, 19, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | dark | 93×37 / – | – / – | 37 / – | 1.164 / – | – | (119, 127, 127, 127) / – | 0 / – | – / – |
| textfield.cjk | dark | 510×102 / 603×132 | 13.31 / 61.81 | 49 / 50 | 3.241 / 4.079 | (0, 0, 0) / (38, 40, 46) (10.69) | (51, 0, 0, 0) / (38, 19, 0, 0) | 0 / 0 | – / – |
| label.cjk | dark | 412×51 / 508×52 | – / – | 51 / 52 | 1.241 / 1.257 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 0, 75) / (0, 0, 59, 122) | 0 / 0 | – / – |
| glass.regular.rect | dark | 484×320 / 480×300 | 55.86 / 47.39 | 48 / 48 | 3.512 / 4.297 | (119, 119, 119) / (147, 147, 147) (10.27) | (0, 40, 28, 19) / (15, 26, 15, 4) | -5 / 0 | – / – |
| glass.clear.rect | dark | 484×300 / 480×300 | 47.39 / 47.39 | 39 / 39 | 3.395 / 4.153 | (154, 154, 154) / (147, 147, 147) (2.27) | (101, 101, 72, 30) / (15, 26, 15, 4) | 0 / 0 | – / – |
| glass.regular.capsule | dark | 484×132 / 480×132 | 65.35 / 65.7 | 47 / 47 | 3.392 / 4.212 | (133, 133, 133) / (137, 137, 137) (1.36) | (44, 31, 21, 9) / (12, 12, 4, 0) | -2 / 0 | – / – |
| glass.clear.capsule | dark | 484×132 / 480×132 | 65.37 / 65.7 | 47 / 47 | 3.386 / 4.212 | (154, 154, 154) / (137, 137, 137) (5.71) | (101, 101, 72, 30) / (12, 12, 4, 0) | 0 / 0 | – / – |
| glass.regular.circle | dark | 196×192 / 192×192 | 94.6 / 95.81 | – / – | – / – | (134, 134, 134) / (137, 137, 137) (1.24) | (22, 28, 24, 16) / (5, 10, 8, 4) | -1.7 / 0 | – / – |
| glass.clear.circle | dark | 196×192 / 192×192 | 94.54 / 95.81 | – / – | – / – | (154, 154, 154) / (137, 137, 137) (5.71) | (61, 81, 78, 54) / (5, 10, 8, 4) | 0 / 0 | – / – |
| glass.container.fusion | dark | 406×192 / 402×192 | 94.62 / 95.62 | – / – | – / – | (133, 133, 133) / (137, 137, 137) (1.37) | (18, 28, 25, 18) / (3, 9, 9, 5) | -0.9 / 0 | – / – |
| form.grouped | dark | 1110×549 / 1110×714 | 198.19 / 203.08 | 341 / 460 | 8.218 / 9.131 | (29, 29, 31) / (43, 44, 49) (5.29) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| toolbar.leading | dark | 136×132 / 132×132 | 64.42 / 65.7 | 60 / 44 | 5.064 / 6.09 | (133, 133, 133) / (137, 137, 137) (1.47) | (22, 28, 24, 14) / (6, 11, 8, 5) | -1.7 / 0 | – / – |
| toolbar.trailing | dark | 312×132 / 276×132 | 65.35 / 65.7 | 64 / 50 | 4.66 / 4.398 | (133, 133, 133) / (137, 137, 137) (1.33) | (38, 32, 21, 9) / (12, 12, 4, 0) | -2 / 0 | – / – |
| searchbar | dark | 239×50 / 1206×144 | – / 71.57 | 50 / 42 | 1.24 / 3.666 | (126, 126, 128) / (138, 138, 138) (4.53) | (0, 0, 0, 0) / (38, 38, 13, 0) | -1.9 / 0 | – / – |
| tabbar | dark | 1084×186 / 1080×210 | 92.76 / 104.79 | 111 / 97 | 6.797 / 3.897 | (125, 125, 125) / (140, 140, 140) (5.61) | (52, 39, 29, 17) / (9, 9, 1, -3) | -2 / 0 | – / – |
| sheet (sheet) | dark | 1158×1353 / 1110×1353 | 132.06 / 101.53 | 46 / 49 | 3.298 / 4.138 | (87, 87, 87) / (153, 153, 153) (26.07) | (36, 35, 23, 9) / (102, 102, 33, -1) | -7.5 / 0 | – / – |
| alert (alert) | dark | 960×456 / 960×588 | 99.46 / 101.59 | 280 / 392 | 5.648 / 3.412 | (94, 94, 94) / (156, 156, 156) (24.14) | (36, 23, 12, -1) / (98, 98, 29, -5) | -7.3 / 0 | – / – |
| dialog (dialog) | dark | 720×625 / 720×588 | – / 101.59 | 539 / 392 | 4.864 / 3.733 | (144, 144, 144) / (169, 151, 152) (9.05) | (20, 8, 0, 0) / (102, 102, 32, -2) | -14 / 0 | – / – |
| menu (menu) | dark | 750×753 / 526×741 | – / 81.33 | 721 / 567 | 3.385 / 4.073 | (116, 116, 116) / (155, 155, 155) (14.22) | (40, 28, 18, 6) / (98, 98, 29, -5) | -12.7 / 0 | – / – |
| press.button.glass | dark | 277×151 / 312×156 | 75.04 / 77.87 | 37 / 38 | 3.657 / 5.14 | (133, 133, 133) / (137, 137, 137) (1.35) | (29, 32, 24, 12) / (12, 12, 4, 0) | -2 / 0 | – / – |
| press.button.glassProminent | dark | 277×151 / 318×156 | 74.92 / 77.4 | 37 / 38 | 3.657 / 5.846 | (20, 151, 251) / (133, 147, 182) (15.88) | (26, 28, 21, 10) / (7, 7, 2, -0) | -2 / 0 | – / – |
| press.toggle.switch | dark | 189×84 / 189×84 | 40.44 / 40.9 | 56 / 56 | 22.28 / 22.194 | (255, 255, 255) / (255, 255, 255) (0) | (-90, -89, -89, -89) / (-92, -93, -93, -94) | 0 / -2.4 | – / – |
| press.slider | dark | 900×88 / 900×67 | – / – | 72 / 60 | 23.469 / 19.584 | (140, 140, 140) / (152, 152, 152) (4.05) | (-16, -16, -16, -17) / (-30, -32, 45, 62) | -0.9 / -0.3 | – / – |
| press.segmented | dark | 416×84 / 480×96 | – / 48.12 | 30 / 64 | 3.329 / 11.502 | (153, 153, 158) / (141, 141, 141) (4.89) | (-5, -1, 0, 0) / (31, 36, 39, 37) | -2.8 / 0 | – / – |
| press.button.glass (press.button.glass) | dark | 325×179 / 321×161 | 90.15 / 80.08 | 43 / 39 | 4.53 / 5.372 | (182, 182, 182) / (144, 144, 144) (11.59) | (-45, 16, 21, 16) / (5, 10, 3, -1) | -2 / 0 | – / – |
| press.button.glassProminent (press.button.glassProminent) | dark | 325×179 / 328×162 | 90.03 / 80.74 | 43 / 39 | 4.503 / 6.089 | (91, 197, 255) / (139, 158, 202) (17.8) | (-42, 13, 18, 14) / (-7, 4, 1, -1) | -2 / 0 | – / – |
| press.toggle.switch (press.toggle.switch) | dark | 226×152 / 189×84 | 86.73 / 40.89 | 102 / 56 | 12.04 / 7.638 | (50, 190, 84) / (190, 209, 254) (44.85) | (-57, -60, -18, 2) / (-46, -46, -47, -48) | -3.5 / -4.4 | – / – |
| press.slider (drag.slider) | dark | 900×149 / 900×140 | – / – | 114 / 99 | 10.808 / 3.643 | (129, 129, 129) / (131, 131, 130) (0.52) | (-12, -37, -30, 5) / (-7, -7, -8, -8) | -0.9 / -0.8 | – / – |
| press.segmented (press.segmented) | dark | 416×157 / 480×104 | – / 57.32 | 136 / 70 | 3.63 / 2.974 | (122, 122, 125) / (140, 140, 140) (6.62) | (-30, -30, 0, 15) / (-4, 96, 86, 53) | -3.8 / 0 | – / – |
| button.glass.mini | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.small | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.regular | light | 229×107 / 243×102 | 54.06 / 50.87 | 37 / 33 | 3.665 / 4.35 | (193, 193, 193) / (137, 137, 137) (16.73) | (-78, -89, 23, 26) / (12, 12, 4, -0) | -2 / 0 | – / – |
| button.glassProminent.mini | light | 201×88 / – | 43.92 / – | 33 / – | 3.23 / – | – | (-3, -18, 38, 31) / – | -2 / – | – / – |
| button.glassProminent.small | light | 201×88 / – | 43.92 / – | 33 / – | 3.23 / – | – | (-3, -18, 38, 31) / – | -2 / – | – / – |
| button.glassProminent.regular | light | 229×107 / 246×102 | 53.6 / 50.07 | 37 / 33 | 3.659 / 4.971 | (0, 121, 230) / (107, 126, 166) (11.79) | (-1, -18, 36, 32) / (7, 7, 2, -0) | -2 / 0 | – / – |
| button.bordered.mini | light | 130×33 / – | – / – | 33 / – | 1.358 / – | – | (0, 0, -9, -11) / – | -0.9 / – | – / – |
| button.bordered.small | light | 130×33 / – | – / – | 33 / – | 1.358 / – | – | (0, 0, -9, -11) / – | -0.9 / – | – / – |
| button.bordered.regular | light | 146×37 / 243×102 | – / 50.87 | 37 / 33 | 1.32 / 4.35 | (127, 127, 128) / (137, 137, 137) (3.71) | (0, 0, -7, -8) / (12, 12, 4, -0) | -0.9 / 0 | – / – |
| button.borderedProminent.mini | light | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.borderedProminent.small | light | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.borderedProminent.regular | light | 225×103 / 246×102 | 50.21 / 50.07 | 37 / 33 | 3.657 / 4.971 | (0, 136, 255) / (107, 126, 166) (13.46) | (1, 0, 0, 0) / (7, 7, 2, -0) | 0 / 0 | – / – |
| button.plain.mini | light | 145×37 / – | – / – | 37 / – | 1.325 / – | – | (0, 0, -76, -96) / – | 0 / – | – / – |
| button.plain.small | light | 145×37 / – | – / – | 37 / – | 1.325 / – | – | (0, 0, -76, -96) / – | 0 / – | – / – |
| button.plain.regular | light | 145×37 / 243×102 | – / 50.87 | 37 / 32 | 1.325 / 4.501 | (128, 128, 128) / (137, 137, 137) (3.3) | (0, 0, -76, -96) / (12, 12, 4, -0) | 0 / 0 | – / – |
| button.glass.destructive.mini | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.destructive.small | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.destructive.regular | light | 229×107 / 243×102 | 54.06 / 50.43 | 37 / 33 | 3.665 / 4.341 | (193, 193, 193) / (170, 106, 109) (29.89) | (-78, -89, 23, 26) / (7, 7, 2, -0) | -2 / 0 | – / – |
| button.glass.disabled.mini | light | 201×88 / – | 44.32 / – | 32 / – | 3.196 / – | – | (-78, -89, 29, 26) / – | -2 / – | 0.874 / – |
| button.glass.disabled.small | light | 201×88 / – | 44.32 / – | 32 / – | 3.196 / – | – | (-78, -89, 29, 26) / – | -2 / – | 0.874 / – |
| button.glass.disabled.regular | light | 229×107 / 243×102 | 54.06 / 50.87 | 36 / 32 | 3.618 / 4.341 | (193, 193, 193) / (137, 137, 137) (16.74) | (-78, -89, 23, 26) / (12, 12, 4, -0) | -2 / 0 | 0.882 / 0.655 |
| button.glassProminent.disabled.mini | light | 201×88 / – | 44.41 / – | 32 / – | 3.204 / – | – | (-62, -67, 31, 27) / – | -2 / – | 0.391 / – |
| button.glassProminent.disabled.small | light | 201×88 / – | 44.41 / – | 32 / – | 3.204 / – | – | (-62, -67, 31, 27) / – | -2 / – | 0.391 / – |
| button.glassProminent.disabled.regular | light | 229×107 / 246×102 | 54.17 / 50.07 | 36 / 32 | 3.581 / 4.969 | (180, 180, 180) / (107, 126, 166) (23.34) | (-62, -67, 26, 28) / (7, 7, 2, -0) | -2 / 0 | 0.392 / 0.876 |
| button.glass.large | light | 277×155 / 312×156 | 78.38 / 77.87 | 37 / 38 | 3.658 / 4.943 | (194, 194, 194) / (137, 137, 137) (16.91) | (-78, -88, -9, 22) / (12, 12, 4, 0) | -2 / 0 | – / – |
| button.glass.extraLarge | light | 277×155 / – | 78.38 / – | 37 / – | 3.658 / – | – | (-78, -88, -9, 22) / – | -2 / – | – / – |
| button.glassProminent.large | light | 277×155 / 318×156 | 77.92 / 77.45 | 37 / 38 | 3.657 / 5.589 | (0, 121, 231) / (107, 126, 166) (11.79) | (1, -14, 20, 31) / (7, 7, 2, 0) | -2 / 0 | – / – |
| button.glassProminent.extraLarge | light | 277×155 / – | 77.92 / – | 37 / – | 3.657 / – | – | (1, -14, 20, 31) / – | -2 / – | – / – |
| button.bordered.large | light | 146×37 / 312×156 | – / 77.87 | 37 / 38 | 1.32 / 4.943 | (127, 127, 128) / (137, 137, 137) (3.71) | (0, 0, -7, -8) / (12, 12, 4, 0) | -0.9 / 0 | – / – |
| button.bordered.extraLarge | light | 146×37 / – | – / – | 37 / – | 1.32 / – | – | (0, 0, -7, -8) / – | -0.9 / – | – / – |
| button.borderedProminent.large | light | 273×151 / 318×156 | 74.5 / 77.45 | 37 / 38 | 3.657 / 5.589 | (0, 136, 255) / (107, 126, 166) (13.46) | (3, 0, 0, 0) / (7, 7, 2, 0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | light | 273×151 / – | 74.5 / – | 37 / – | 3.657 / – | – | (3, 0, 0, 0) / – | 0 / – | – / – |
| button.plain.large | light | 145×37 / 312×156 | – / 77.87 | 37 / 37 | 1.325 / 5.019 | (128, 128, 128) / (137, 137, 137) (3.3) | (0, 0, -76, -96) / (12, 12, 4, 0) | 0 / 0 | – / – |
| button.plain.extraLarge | light | 145×37 / – | – / – | 37 / – | 1.325 / – | – | (0, 0, -76, -96) / – | 0 / – | – / – |
| button.glass.destructive.large | light | 277×155 / 315×156 | 78.38 / 77.04 | 37 / 38 | 3.658 / 4.934 | (194, 194, 194) / (170, 106, 109) (30.02) | (-78, -88, -9, 22) / (7, 7, 2, 0) | -2 / 0 | – / – |
| button.glass.destructive.extraLarge | light | 277×155 / – | 78.38 / – | 37 / – | 3.658 / – | – | (-78, -88, -9, 22) / – | -2 / – | – / – |
| button.glass.disabled.large | light | 277×155 / 312×156 | 78.38 / 77.87 | 36 / 36 | 3.66 / 4.931 | (194, 194, 194) / (137, 137, 137) (16.91) | (-78, -88, -9, 22) / (12, 12, 4, 0) | -2 / 0 | 0.93 / 0.722 |
| button.glass.disabled.extraLarge | light | 277×155 / – | 78.38 / – | 36 / – | 3.66 / – | – | (-78, -88, -9, 22) / – | -2 / – | 0.93 / – |
| button.glassProminent.disabled.large | light | 277×155 / 318×156 | 78.46 / 77.45 | 36 / 36 | 3.66 / 5.588 | (181, 181, 181) / (107, 126, 166) (23.47) | (-63, -67, -1, 24) / (7, 7, 2, -0) | -2 / 0 | 0.401 / 0.912 |
| button.glassProminent.disabled.extraLarge | light | 277×155 / – | 78.46 / – | 36 / – | 3.66 / – | – | (-63, -67, -1, 24) / – | -2 / – | 0.401 / – |
| toggle.switch.off | light | 189×84 / 189×84 | 41.63 / 41.56 | 56 / 56 | 22.28 / 22.21 | (255, 255, 255) / (255, 255, 255) (0) | (-146, -147, -147, -147) / (-143, -143, -144, -144) | 0 / -2.4 | – / – |
| toggle.switch.on | light | 189×84 / 189×84 | 40.44 / 40.94 | 56 / 56 | 22.28 / 22.232 | (255, 255, 255) / (255, 255, 255) (0) | (-98, -95, -95, -95) / (-151, -151, -151, -152) | 0 / -2.4 | – / – |
| toggle.switch.disabled | light | 189×84 / 189×84 | 40.76 / 41.41 | 56 / 56 | 22.281 / 22.084 | (192, 192, 192) / (179, 179, 179) (3.46) | (-49, -48, -48, -48) / (-60, -60, -61, -61) | 0 / -0.9 | 0.502 / 0.403 |
| slider | light | 900×88 / 324×67 | – / – | 72 / 60 | 24.491 / 25.296 | – | (6, 6, 6, 6) / (0, 0, 0, 0) | -0.9 / 0 | – / – |
| slider.disabled | light | 900×72 / 322×61 | – / – | 72 / 60 | 27.495 / 31.081 | – | (51, 66, 67, 68) / (0, 0, 0, 0) | -1 / 0 | 0.607 / 0.445 |
| picker.segmented | light | 416×84 / 403×96 | – / – | 84 / 96 | 3.215 / 3.313 | (126, 126, 127) / (126, 126, 128) (0.6) | (101, 121, 123, 124) / (122, 123, 125, 126) | -1.9 / 0 | – / – |
| picker.segmented.disabled | light | 416×84 / 403×96 | – / – | 84 / 96 | 3.485 / 2.556 | (127, 127, 128) / (126, 126, 128) (0.69) | (52, 61, 62, 62) / (60, 61, 62, 62) | -0.9 / 0 | 0.503 / 0.408 |
| picker.menu | light | 240×47 / 423×132 | – / 65.7 | 47 / 48 | 1.59 / 3.919 | (128, 128, 128) / (137, 137, 137) (3.3) | (-7, -10, -10, -10) / (12, 12, 4, 0) | 0 / 0 | – / – |
| picker.menu.disabled | light | 240×47 / 423×132 | – / 65.7 | – / 47 | – / 3.912 | (119, 119, 120) / (137, 137, 137) (6.94) | (-2, -7, -6, -5) / (12, 12, 4, 0) | 0 / 0 | 0.158 / 0.736 |
| stepper | light | 279×96 / 285×96 | 50.39 / 48.05 | 39 / 32 | 4.666 / 4.808 | (122, 122, 123) / (137, 137, 137) (5.7) | (0, 0, 0, 0) / (12, 12, 4, 0) | 0 / 0 | – / – |
| button.glass.cjk | light | 279×106 / 276×102 | 53.5 / 50.87 | 47 / 41 | 3.334 / 4.069 | (193, 193, 193) / (137, 137, 137) (16.77) | (-79, -90, 33, 26) / (12, 12, 4, -0) | -2 / 0 | – / – |
| textfield.roundedBorder | light | 900×102 / 996×132 | 13.31 / 64.62 | 37 / 38 | 3.354 / 3.908 | (255, 255, 255) / (255, 255, 255) (0) | (-51, 0, 0, 0) / (-38, -19, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | light | 900×102 / 996×132 | 13.31 / 64.62 | 37 / 39 | 3.515 / 4.069 | (255, 255, 255) / (255, 255, 255) (0) | (-51, 0, 0, 0) / (-38, -19, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | light | 93×37 / – | – / – | 37 / – | 1.17 / – | – | (-119, -128, -128, -128) / – | 0 / – | – / – |
| textfield.cjk | light | 510×102 / 603×132 | 13.31 / 61.77 | 49 / 50 | 3.241 / 3.802 | (255, 255, 255) / (255, 255, 255) (0) | (-51, 0, 0, 0) / (-38, -19, 0, 0) | 0 / 0 | – / – |
| label.cjk | light | 412×51 / 508×52 | – / – | 51 / 52 | 1.243 / 1.283 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 0, -75) / (0, 0, -35, -119) | 0 / 0 | – / – |
| glass.regular.rect | light | 484×304 / 480×300 | 51.17 / 47.39 | 48 / 48 | 3.512 / 4.123 | (198, 198, 198) / (147, 147, 147) (14.57) | (-85, -95, 30, 22) / (15, 26, 15, 4) | -5 / 0 | – / – |
| glass.clear.rect | light | 484×300 / 480×300 | 47.39 / 47.39 | 39 / 39 | 3.396 / 3.95 | (154, 154, 154) / (147, 147, 147) (2.27) | (101, 101, 72, 30) / (15, 26, 15, 4) | 0 / 0 | – / – |
| glass.regular.capsule | light | 484×136 / 480×132 | 68.62 / 65.7 | 47 / 47 | 3.388 / 3.943 | (194, 194, 194) / (137, 137, 137) (16.92) | (-80, -90, 35, 25) / (12, 12, 4, 0) | -2 / 0 | – / – |
| glass.clear.capsule | light | 484×132 / 480×132 | 65.37 / 65.7 | 47 / 47 | 3.387 / 3.943 | (154, 154, 154) / (137, 137, 137) (5.71) | (101, 101, 72, 30) / (12, 12, 4, 0) | 0 / 0 | – / – |
| glass.regular.circle | light | 196×196 / 192×192 | 97.8 / 95.81 | – / – | – / – | (194, 194, 194) / (137, 137, 137) (17.03) | (-77, -87, -38, -13) / (5, 10, 8, 4) | -1.6 / 0 | – / – |
| glass.clear.circle | light | 196×192 / 192×192 | 94.54 / 95.81 | – / – | – / – | (154, 154, 154) / (137, 137, 137) (5.71) | (61, 81, 78, 54) / (5, 10, 8, 4) | 0 / 0 | – / – |
| glass.container.fusion | light | 406×196 / 402×192 | 97.81 / 95.62 | 132 / – | 2.068 / – | (194, 194, 194) / (137, 137, 137) (16.94) | (-75, -86, -49, -18) / (3, 9, 9, 5) | -0.9 / 0 | – / – |
| form.grouped | light | 1110×549 / 1110×714 | 198.23 / 203.08 | 341 / 460 | 6.685 / 6.322 | (254, 254, 254) / (255, 255, 255) (0.05) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| toolbar.leading | light | 136×136 / 132×132 | 67.65 / 65.7 | 60 / 44 | 4.889 / 6.083 | (193, 193, 193) / (137, 137, 137) (16.77) | (-77, -86, -37, -12) / (6, 11, 8, 5) | -1.6 / 0 | – / – |
| toolbar.trailing | light | 312×136 / 276×132 | 68.62 / 65.7 | 64 / 50 | 4.567 / 4.39 | (194, 194, 194) / (137, 137, 137) (16.94) | (-79, -90, 26, 26) / (12, 12, 4, 0) | -2 / 0 | – / – |
| searchbar | light | 239×50 / 1206×144 | – / 71.57 | 50 / 42 | 5.796 / 3.248 | (127, 127, 128) / (138, 138, 138) (4.06) | (0, 0, 0, 0) / (38, 38, 13, 0) | -0.9 / 0 | – / – |
| tabbar | light | 1084×190 / 1080×210 | 96.07 / 104.79 | 112 / 97 | 6.59 / 3.339 | (188, 188, 188) / (135, 135, 136) (16.01) | (-74, -84, 41, 31) / (14, 14, 6, 2) | -2 / 0 | – / – |
| sheet (sheet) | light | 1158×1353 / 1110×1353 | 129.6 / 102.23 | 46 / 49 | 3.298 / 3.937 | (184, 184, 184) / (152, 152, 152) (9.16) | (18, 23, 14, 5) / (102, 102, 34, -0) | -27.5 / 0 | – / – |
| alert (alert) | light | 960×456 / 960×588 | 97.95 / 101.59 | 280 / 392 | 3.196 / 3.909 | (178, 178, 178) / (148, 148, 149) (8.89) | (42, 33, 26, 16) / (108, 108, 38, 4) | -27.4 / 0 | – / – |
| dialog (dialog) | light | 720×625 / 720×588 | 97.76 / 101.59 | 417 / 392 | 4.856 / 3.969 | (187, 187, 187) / (155, 141, 142) (14.56) | (48, 39, 31, 22) / (111, 111, 42, 8) | -32.2 / 0 | – / – |
| menu (menu) | light | 750×753 / 526×741 | 163.85 / 81.28 | 363 / 567 | 3.395 / 3.806 | (203, 203, 203) / (155, 155, 155) (13.32) | (30, 22, 14, 5) / (101, 101, 32, -2) | -31.3 / 0 | – / – |
| press.button.glass | light | 277×155 / 312×156 | 78.38 / 77.87 | 37 / 38 | 3.658 / 4.943 | (194, 194, 194) / (137, 137, 137) (16.91) | (-78, -88, -9, 22) / (12, 12, 4, 0) | -2 / 0 | – / – |
| press.button.glassProminent | light | 277×155 / 318×156 | 77.92 / 77.45 | 37 / 38 | 3.657 / 5.589 | (0, 121, 231) / (107, 126, 166) (11.79) | (1, -14, 20, 31) / (7, 7, 2, 0) | -2 / 0 | – / – |
| press.toggle.switch | light | 189×84 / 189×84 | 40.44 / 40.94 | 56 / 56 | 22.28 / 22.232 | (255, 255, 255) / (255, 255, 255) (0) | (-98, -95, -95, -95) / (-151, -151, -151, -152) | 0 / -2.4 | – / – |
| press.slider | light | 900×88 / 324×67 | – / – | 72 / 60 | 24.491 / 25.296 | – | (6, 6, 6, 6) / (0, 0, 0, 0) | -0.9 / 0 | – / – |
| press.segmented | light | 416×84 / 403×96 | – / – | 84 / 96 | 3.215 / 3.313 | (126, 126, 127) / (126, 126, 128) (0.6) | (101, 121, 123, 124) / (122, 123, 125, 126) | -1.9 / 0 | – / – |
| press.button.glass (press.button.glass) | light | 325×181 / 321×161 | 91.12 / 80.05 | 43 / 38 | 4.114 / 4.358 | (223, 223, 223) / (149, 149, 149) (19.72) | (-112, -102, -10, 15) / (0, 8, 2, -2) | -2 / 0 | – / – |
| press.button.glassProminent (press.button.glassProminent) | light | 325×181 / 328×162 | 90.66 / 80.84 | 43 / 39 | 4.438 / 5.217 | (84, 176, 255) / (112, 135, 186) (16.33) | (-66, -68, -0, 18) / (13, 3, -0, -2) | -2 / 0 | – / – |
| press.toggle.switch (press.toggle.switch) | light | 219×145 / 189×84 | 80.41 / 40.94 | 97 / 56 | 9.476 / 8.037 | (60, 203, 96) / (156, 180, 234) (45.71) | (-67, -71, -27, -6) / (-75, -75, -76, -76) | -4.1 / -4.4 | – / – |
| press.slider (drag.slider) | light | 900×142 / 900×114 | – / – | 114 / 97 | 13.629 / 3.19 | (127, 127, 127) / (121, 121, 122) (2.18) | (-11, -35, -28, 7) / (1, 108, 120, 82) | -1.2 / -0.9 | – / – |
| press.segmented (press.segmented) | light | 416×157 / 403×103 | – / – | 136 / 103 | 3.491 / 2.765 | (124, 124, 125) / (124, 124, 126) (0.62) | (-31, -30, -0, 14) / (100, 89, 55, 24) | -3.8 / 0 | – / – |
