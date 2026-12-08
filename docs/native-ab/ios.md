# iOS native A/B

iOS 27.2, meniscus-native-ab, scale 3 (lengths in pixels, tolerances a point's worth); system accent sRGB dark (0, 145, 255), light (0, 136, 255). Native − web; severity is |delta| over the tolerance below. Colour (body ΔE2000) is read over the flat backdrop only.

Noise floor: native capture vs backdrop where no control lies, after converting from the display profile to sRGB: max 0, p99 0 levels; web max 0.

Tolerances: width 3, height 3, radius 3, ink.height 1.5, ink.width 6, ink.left 3, ink.baseline 1.5, ink.stroke 0.45, ink.colour 3, body.deltaE 2, edge.top.outline 6, edge.top.rim 4, edge.bottom.outline 6, edge.bottom.rim 4, shadow.depth 2, shadow.reach 6, opacity 0.05, scrim 3.

## Ranked (worst theme and backdrop per slot and metric)

| # | slot | metric | native | web | native − web | severity | where |
|---|---|---|---|---|---|---|---|
| 1 | glass.clear.capsule | edge.bottom.rim | 101 | -90 | 191 | 47.75 | light/flat |
| 2 | glass.clear.capsule | edge.top.rim | 101 | -89 | 190 | 47.5 | light/flat |
| 3 | glass.clear.circle | edge.bottom.rim | 81.2 | -84.5 | 165.7 | 41.42 | light/flat |
| 4 | glass.clear.circle | edge.top.rim | 81.2 | -82.3 | 163.5 | 40.88 | light/flat |
| 5 | glass.regular.rect | edge.bottom.rim | -99.3 | 25 | -124.3 | 31.07 | light/flat |
| 6 | glass.regular.rect | edge.top.rim | -95.2 | 26 | -121.2 | 30.3 | light/flat |
| 7 | glass.clear.capsule | edge.bottom.outline | 101 | -80 | 181 | 30.17 | light/flat |
| 8 | glass.clear.capsule | edge.top.outline | 101 | -79 | 180 | 30 | light/flat |
| 9 | glass.container.fusion | edge.top.rim | -86.5 | 13.4 | -99.9 | 24.98 | light/flat |
| 10 | glass.container.fusion | edge.bottom.rim | -86.5 | 13.4 | -99.9 | 24.98 | light/flat |
| 11 | button.glass.disabled.large | ink.width | 145 | 4 | 141 | 23.5 | dark/picture |
| 12 | glass.clear.circle | edge.bottom.outline | 61.1 | -77.3 | 138.4 | 23.07 | light/flat |
| 13 | glass.clear.circle | edge.top.outline | 61.1 | -75.4 | 136.5 | 22.75 | light/flat |
| 14 | menu | radius | 163.85 | 97.21 | 66.64 | 22.21 | light/flat/menu |
| 15 | button.glass.disabled.large | ink.height | 36 | 3 | 33 | 22 | dark/picture |
| 16 | button.glassProminent.disabled.regular | edge.top.rim | 25.1 | -51.1 | 76.2 | 19.05 | light/picture |
| 17 | glass.clear.rect | edge.bottom.rim | 101 | 25 | 76 | 19 | dark/flat |
| 18 | glass.clear.rect | edge.top.rim | 101 | 26 | 75 | 18.75 | dark/flat |
| 19 | button.glassProminent.disabled.large | edge.top.rim | 21.3 | -51.4 | 72.7 | 18.18 | light/picture |
| 20 | button.glass.destructive.regular | ink.colour | (0, 0, 0) | (255, 56, 60) | 51.91 | 17.3 | light/flat |
| 21 | button.glass.destructive.large | ink.colour | (0, 0, 0) | (255, 56, 60) | 51.91 | 17.3 | light/flat |
| 22 | glass.regular.rect | edge.bottom.outline | -89 | 14 | -103 | 17.17 | light/flat |
| 23 | glass.regular.rect | edge.top.outline | -84.9 | 15 | -99.9 | 16.65 | light/flat |
| 24 | glass.clear.rect | edge.bottom.outline | 101 | 14 | 87 | 14.5 | dark/flat |
| 25 | glass.clear.rect | edge.top.outline | 101 | 15 | 86 | 14.33 | dark/flat |
| 26 | glass.regular.rect | height | 339 | 300 | 39 | 13 | dark/picture |
| 27 | button.glass.disabled.regular | ink.height | 36 | 19 | 17 | 11.33 | dark/picture |
| 28 | button.glass.disabled.large | ink.left | 67 | 101 | -34 | 11.33 | dark/picture |
| 29 | glass.container.fusion | edge.bottom.outline | -76.8 | -14.5 | -62.3 | 10.38 | light/flat |
| 30 | glass.container.fusion | edge.top.outline | -75.1 | -14.5 | -60.6 | 10.1 | light/flat |
| 31 | glass.regular.rect | radius | 76.05 | 48.16 | 27.89 | 9.3 | dark/picture |
| 32 | press.button.glassProminent | edge.bottom.outline | -43.5 | 8.6 | -52.1 | 8.68 | dark/flat/press.button.glassProminent |
| 33 | glass.regular.rect | width | 506 | 480 | 26 | 8.67 | dark/picture |
| 34 | press.button.glassProminent | edge.top.outline | -42.5 | 8.7 | -51.2 | 8.53 | dark/flat/press.button.glassProminent |
| 35 | press.button.glass | edge.bottom.outline | 12 | -38.3 | 50.3 | 8.38 | dark/picture/press.button.glass |
| 36 | glass.regular.rect | ink.baseline | 16 | 28 | -12 | 8 | light/picture |
| 37 | press.button.glassProminent | edge.top.rim | -47.7 | -78.5 | 30.8 | 7.7 | light/picture/press.button.glassProminent |
| 38 | button.plain.regular | edge.top.rim | -137.5 | -166.9 | 29.4 | 7.35 | light/picture |
| 39 | button.glassProminent.disabled.large | edge.bottom.rim | -21.6 | -51 | 29.4 | 7.35 | light/picture |
| 40 | slider | width | 874 | 896 | -22 | 7.33 | dark/picture |
| 41 | press.button.glassProminent | edge.bottom.rim | -49.3 | -78.6 | 29.3 | 7.33 | light/picture/press.button.glassProminent |
| 42 | glass.regular.rect | body.deltaE | (198, 198, 198) | (147, 147, 147) | 14.57 | 7.29 | light/flat |
| 43 | button.glass.disabled.regular | ink.left | 43 | 64 | -21 | 7 | dark/picture |
| 44 | picker.segmented.disabled | opacity | 0.603 | 0.944 | -0.341 | 6.82 | dark/picture |
| 45 | button.glassProminent.disabled.regular | edge.bottom.rim | -26.1 | -52 | 25.9 | 6.47 | light/picture |
| 46 | glass.regular.circle | edge.top.outline | 22.5 | -14.6 | 37.1 | 6.18 | dark/flat |
| 47 | toolbar.leading | edge.bottom.outline | 38.9 | 2.7 | 36.2 | 6.03 | dark/picture |
| 48 | press.button.glass | edge.top.outline | 15.8 | -19.1 | 34.9 | 5.82 | dark/picture/press.button.glass |
| 49 | button.glassProminent.large | edge.top.outline | 55.6 | 20.8 | 34.8 | 5.8 | light/picture |
| 50 | glass.clear.capsule | body.deltaE | (154, 154, 154) | (193, 193, 193) | 11.07 | 5.54 | light/flat |
| 51 | glass.clear.circle | body.deltaE | (154, 154, 154) | (193, 193, 193) | 11.07 | 5.54 | light/flat |
| 52 | press.button.glass | edge.bottom.rim | -41.3 | -63 | 21.7 | 5.42 | light/picture/press.button.glass |
| 53 | toolbar.leading | edge.top.outline | 39.2 | 7.3 | 31.9 | 5.32 | dark/picture |
| 54 | glass.regular.circle | edge.bottom.outline | 31.5 | 0.3 | 31.2 | 5.2 | dark/picture |
| 55 | button.glassProminent.large | edge.bottom.outline | 50.8 | 19.8 | 31 | 5.17 | light/picture |
| 56 | press.button.glass | edge.top.rim | -35.4 | -56.1 | 20.7 | 5.17 | light/picture/press.button.glass |
| 57 | button.glass.large | edge.bottom.rim | -34.4 | -53.8 | 19.4 | 4.85 | light/picture |
| 58 | dialog | shadow.depth | -42.9 | -52.6 | 9.7 | 4.85 | light/picture/dialog |
| 59 | button.glassProminent.regular | edge.top.outline | 46.3 | 18.1 | 28.2 | 4.7 | light/picture |
| 60 | button.glassProminent.disabled.large | edge.top.outline | -5 | -32.7 | 27.7 | 4.62 | light/picture |
| 61 | button.glass.disabled.large | edge.bottom.rim | -32.8 | -51.2 | 18.4 | 4.6 | light/picture |
| 62 | button.glassProminent.disabled.regular | edge.bottom.outline | -6.4 | -33.6 | 27.2 | 4.53 | light/picture |
| 63 | toolbar.trailing | edge.top.rim | -32.7 | -50.7 | 18 | 4.5 | light/picture |
| 64 | button.glassProminent.disabled.regular | edge.top.outline | -6.3 | -33.2 | 26.9 | 4.48 | light/picture |
| 65 | button.glassProminent.disabled.large | edge.bottom.outline | -5.3 | -32.2 | 26.9 | 4.48 | light/picture |
| 66 | button.glass.regular | edge.top.rim | -33.4 | -51.3 | 17.9 | 4.47 | light/picture |
| 67 | button.glass.disabled.large | edge.top.rim | -33.9 | -51.8 | 17.9 | 4.47 | light/picture |
| 68 | toolbar.leading | edge.top.rim | -24.9 | -42.8 | 17.9 | 4.47 | light/picture |
| 69 | button.glassProminent.regular | edge.bottom.outline | 40.7 | 15.1 | 25.6 | 4.27 | light/picture |
| 70 | tabbar | edge.top.rim | -29 | -45.8 | 16.8 | 4.2 | light/picture |
| 71 | button.glass.destructive.large | edge.bottom.rim | -38.4 | -55 | 16.6 | 4.15 | light/picture |
| 72 | toolbar.trailing | edge.bottom.rim | -37.6 | -54.2 | 16.6 | 4.15 | light/picture |
| 73 | button.glass.destructive.large | edge.top.rim | -41.9 | -58.2 | 16.3 | 4.08 | light/picture |
| 74 | button.glass.regular | edge.bottom.rim | -38.2 | -54.3 | 16.1 | 4.03 | light/picture |
| 75 | glass.regular.circle | edge.top.rim | 28.1 | 12.2 | 15.9 | 3.98 | dark/flat |
| 76 | button.glass.disabled.regular | edge.bottom.rim | -36.9 | -52.7 | 15.8 | 3.95 | light/picture |
| 77 | button.glass.disabled.regular | edge.top.rim | -39.4 | -55.1 | 15.7 | 3.92 | light/picture |
| 78 | tabbar | edge.bottom.rim | -30.7 | -46.4 | 15.7 | 3.92 | light/picture |
| 79 | sheet | shadow.depth | -49.5 | -57.1 | 7.6 | 3.8 | light/picture/sheet |
| 80 | button.glass.disabled.large | ink.stroke | 3.611 | 1.925 | 1.686 | 3.75 | dark/picture |
| 81 | glass.regular.capsule | edge.top.rim | -38.3 | -53.2 | 14.9 | 3.73 | light/picture |
| 82 | button.borderedProminent.large | edge.top.outline | 22.9 | 0.8 | 22.1 | 3.68 | light/picture |
| 83 | glass.regular.circle | edge.bottom.rim | 27.2 | 12.7 | 14.5 | 3.62 | dark/flat |
| 84 | toolbar.leading | edge.bottom.rim | 26.5 | 12.3 | 14.2 | 3.55 | dark/flat |
| 85 | button.plain.large | edge.top.rim | -153.5 | -167.5 | 14 | 3.5 | light/picture |
| 86 | button.borderedProminent.large | edge.bottom.outline | 22.3 | 1.4 | 20.9 | 3.48 | light/picture |
| 87 | button.glass.destructive.regular | edge.bottom.rim | -43.3 | -56.7 | 13.4 | 3.35 | light/picture |
| 88 | button.glass.disabled.regular | ink.width | 145 | 125 | 20 | 3.33 | dark/picture |
| 89 | button.glass.destructive.regular | edge.top.rim | -48 | -60.9 | 12.9 | 3.23 | light/picture |
| 90 | glass.regular.capsule | edge.bottom.rim | -47.1 | -59.8 | 12.7 | 3.17 | light/picture |
| 91 | button.glass.cjk | edge.bottom.rim | -51.8 | -62 | 10.2 | 2.55 | light/picture |
| 92 | glass.regular.rect | shadow.depth | -5 | 0 | -5 | 2.5 | dark/flat |
| 93 | button.glass.disabled.large | ink.colour | (173, 164, 150) | (148, 143, 136) | 7.44 | 2.48 | light/picture |
| 94 | button.glass.cjk | edge.top.rim | -55.7 | -65.4 | 9.7 | 2.42 | light/picture |
| 95 | button.glass.disabled.regular | ink.stroke | 3.608 | 2.542 | 1.066 | 2.37 | dark/picture |
| 96 | button.glass.disabled.regular | ink.colour | (173, 160, 140) | (149, 142, 131) | 7.03 | 2.34 | light/picture |
| 97 | button.plain.regular | edge.bottom.rim | -163.6 | -172.5 | 8.9 | 2.23 | light/picture |
| 98 | button.glass.large | edge.top.outline | 25.4 | 38.6 | -13.2 | 2.2 | dark/picture |
| 99 | button.glass.regular | edge.top.outline | -20.5 | -33.1 | 12.6 | 2.1 | light/picture |
| 100 | button.glass.destructive.large | edge.bottom.outline | -24.9 | -37.3 | 12.4 | 2.07 | light/picture |
| 101 | button.bordered.regular | shadow.reach | 0 | 12 | -12 | 2 | light/flat |
| 102 | button.bordered.large | shadow.reach | 0 | 12 | -12 | 2 | light/flat |
| 103 | toggle.switch.off | width | 183 | 189 | -6 | 2 | dark/picture |
| 104 | glass.regular.rect | shadow.reach | 12 | 0 | 12 | 2 | dark/flat |
| 105 | glass.clear.capsule | shadow.reach | 0 | 12 | -12 | 2 | dark/picture |
| 106 | glass.clear.circle | shadow.reach | 0 | 12 | -12 | 2 | dark/picture |
| 107 | glass.container.fusion | width | 406 | 400 | 6 | 2 | dark/flat |
| 108 | press.slider [drag.slider] | height | 152 | 146 | 6 | 2 | dark/picture/drag.slider |
| 109 | button.glass.destructive.large | edge.top.outline | -29.2 | -41 | 11.8 | 1.97 | light/picture |
| 110 | button.glass.disabled.large | edge.top.outline | 29.4 | 41.1 | -11.7 | 1.95 | dark/flat |
| 111 | button.glass.large | edge.top.rim | -90.1 | -97.8 | 7.7 | 1.93 | light/picture |
| 112 | button.glass.disabled.regular | edge.top.outline | -25.9 | -37.2 | 11.3 | 1.88 | light/picture |
| 113 | button.glass.large | edge.bottom.outline | -24.4 | -35.5 | 11.1 | 1.85 | light/picture |
| 114 | button.glassProminent.disabled.large | opacity | 0.401 | 0.493 | -0.092 | 1.84 | light/flat |
| 115 | toolbar.trailing | edge.bottom.outline | -25.2 | -36.1 | 10.9 | 1.82 | light/picture |
| 116 | toolbar.trailing | edge.top.outline | -21.3 | -32.1 | 10.8 | 1.8 | light/picture |
| 117 | button.glass.disabled.regular | opacity | 0.709 | 0.798 | -0.089 | 1.78 | light/picture |
| 118 | button.glass.disabled.large | edge.bottom.outline | 28.4 | 39 | -10.6 | 1.77 | dark/flat |
| 119 | button.glass.disabled.regular | edge.bottom.outline | -24.1 | -34.6 | 10.5 | 1.75 | light/picture |
| 120 | button.glassProminent.disabled.regular | opacity | 0.392 | 0.479 | -0.087 | 1.74 | light/flat |
| 121 | button.glassProminent.disabled.regular | body.deltaE | (180, 180, 180) | (193, 193, 193) | 3.4 | 1.7 | light/flat |
| 122 | glass.regular.rect | ink.left | 161 | 156 | 5 | 1.67 | light/picture |
| 123 | glass.container.fusion | shadow.reach | 10 | 0 | 10 | 1.67 | dark/picture |
| 124 | button.glassProminent.disabled.large | body.deltaE | (181, 181, 181) | (193, 193, 193) | 3.26 | 1.63 | light/flat |
| 125 | button.glassProminent.large | edge.bottom.rim | 28.9 | 35.4 | -6.5 | 1.62 | light/picture |
| 126 | button.plain.regular | ink.colour | (118, 89, 46) | (102, 76, 40) | 4.8 | 1.6 | light/picture |
| 127 | button.glassProminent.large | edge.top.rim | 29.2 | 35.6 | -6.4 | 1.6 | light/picture |
| 128 | button.glass.destructive.regular | edge.bottom.outline | -30.2 | -39.7 | 9.5 | 1.58 | light/picture |
| 129 | button.glassProminent.disabled.regular | ink.colour | (104, 104, 104) | (116, 116, 116) | 4.71 | 1.57 | light/flat |
| 130 | button.glass.destructive.regular | edge.top.outline | -35.8 | -44.8 | 9 | 1.5 | light/picture |
| 131 | tabbar | edge.top.outline | -18.7 | -27.2 | 8.5 | 1.42 | light/picture |
| 132 | glass.regular.capsule | edge.top.outline | -27.3 | -35.7 | 8.4 | 1.4 | light/picture |
| 133 | button.glass.regular | edge.bottom.outline | -28.3 | -36.4 | 8.1 | 1.35 | light/picture |
| 134 | button.glass.cjk | width | 279 | 283 | -4 | 1.33 | dark/flat |
| 135 | glass.clear.rect | width | 484 | 480 | 4 | 1.33 | dark/flat |
| 136 | glass.clear.capsule | height | 132 | 136 | -4 | 1.33 | light/flat |
| 137 | glass.clear.circle | height | 192 | 196 | -4 | 1.33 | light/flat |
| 138 | glass.container.fusion | height | 196 | 192 | 4 | 1.33 | light/flat |
| 139 | press.toggle.switch | height | 155 | 151 | 4 | 1.33 | dark/picture/press.toggle.switch |
| 140 | button.plain.large | edge.bottom.rim | -182.4 | -187.7 | 5.3 | 1.32 | light/picture |
| 141 | press.button.glassProminent | body.deltaE | (84, 176, 255) | (84, 180, 246) | 2.63 | 1.31 | light/flat/press.button.glassProminent |
| 142 | button.glassProminent.disabled.large | ink.colour | (106, 106, 106) | (116, 116, 116) | 3.91 | 1.3 | light/flat |
| 143 | picker.menu.disabled | edge.top.rim | -13.9 | -19.1 | 5.2 | 1.3 | light/picture |
| 144 | picker.segmented.disabled | radius | 51.7 | 47.81 | 3.89 | 1.3 | light/picture |
| 145 | tabbar | edge.bottom.outline | -20.3 | -27.8 | 7.5 | 1.25 | light/picture |
| 146 | alert | shadow.depth | -38.8 | -41.3 | 2.5 | 1.25 | light/picture/alert |
| 147 | glass.regular.capsule | edge.bottom.outline | 36.7 | 44 | -7.3 | 1.22 | dark/picture |
| 148 | press.button.glass | ink.colour | (99, 99, 99) | (109, 108, 105) | 3.65 | 1.22 | light/picture/press.button.glass |
| 149 | button.bordered.large | edge.top.outline | 9 | 2 | 7 | 1.17 | dark/picture |
| 150 | glass.clear.circle | radius | 94.54 | 98.03 | -3.49 | 1.16 | light/flat |
| 151 | glass.clear.rect | body.deltaE | (154, 154, 154) | (147, 147, 147) | 2.27 | 1.14 | dark/flat |
| 152 | glass.clear.capsule | shadow.depth | 0 | -2.2 | 2.2 | 1.1 | dark/picture |
| 153 | button.glass.cjk | edge.top.outline | 33.4 | 39.9 | -6.5 | 1.08 | dark/picture |
| 154 | button.glass.disabled.large | opacity | 0.736 | 0.789 | -0.053 | 1.06 | light/picture |
| 155 | glass.container.fusion | radius | 97.81 | 94.64 | 3.17 | 1.06 | light/flat |
| 156 | button.glassProminent.large | body.deltaE | (0, 121, 231) | (1, 126, 239) | 2.06 | 1.03 | light/flat |
| 157 | label.cjk | ink.colour | (253, 253, 252) | (239, 238, 236) | 3.08 | 1.03 | dark/picture |
| 158 | menu | body.deltaE | (126, 126, 126) | (131, 131, 131) | 2.07 | 1.03 | dark/flat/menu |
| 159 | button.glassProminent.regular | body.deltaE | (0, 121, 231) | (1, 126, 239) | 2.05 | 1.02 | light/flat |
| 160 | button.glass.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 161 | button.glassProminent.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 162 | button.bordered.regular | width | 225 | 228 | -3 | 1 | dark/picture |
| 163 | button.borderedProminent.regular | width | 225 | 228 | -3 | 1 | dark/flat |
| 164 | button.glass.destructive.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 165 | button.glass.disabled.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 166 | button.glassProminent.disabled.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 167 | button.glass.large | width | 277 | 280 | -3 | 1 | dark/flat |
| 168 | button.glassProminent.large | width | 277 | 280 | -3 | 1 | dark/flat |
| 169 | button.bordered.large | width | 273 | 276 | -3 | 1 | dark/picture |
| 170 | button.borderedProminent.large | width | 273 | 276 | -3 | 1 | dark/flat |
| 171 | button.glass.destructive.large | width | 277 | 280 | -3 | 1 | dark/flat |
| 172 | button.glass.disabled.large | width | 277 | 280 | -3 | 1 | dark/flat |
| 173 | button.glass.disabled.large | ink.baseline | 18.5 | 17 | 1.5 | 1 | dark/picture |
| 174 | button.glassProminent.disabled.large | width | 277 | 280 | -3 | 1 | dark/flat |
| 175 | slider.disabled | height | 87 | 84 | 3 | 1 | dark/picture |
| 176 | picker.segmented | width | 495 | 498 | -3 | 1 | dark/picture |
| 177 | picker.segmented.disabled | width | 495 | 498 | -3 | 1 | dark/picture |
| 178 | glass.clear.rect | ink.left | 185 | 182 | 3 | 1 | dark/flat |
| 179 | searchbar | width | 239 | 236 | 3 | 1 | dark/flat |
| 180 | press.button.glass | ink.left | 78 | 81 | -3 | 1 | dark/picture/press.button.glass |
| 181 | press.button.glass | width | 277 | 280 | -3 | 1 | dark/flat |
| 182 | press.button.glass | height | 179 | 176 | 3 | 1 | dark/flat/press.button.glass |
| 183 | press.button.glassProminent | ink.left | 77 | 80 | -3 | 1 | dark/flat/press.button.glassProminent |
| 184 | press.button.glassProminent | width | 277 | 280 | -3 | 1 | dark/flat |
| 185 | press.button.glassProminent | height | 179 | 176 | 3 | 1 | dark/flat/press.button.glassProminent |
| 186 | press.segmented | width | 495 | 498 | -3 | 1 | dark/picture |
| 187 | button.glass.cjk | edge.bottom.outline | -40.8 | -46.6 | 5.8 | 0.97 | light/picture |
| 188 | dialog | body.deltaE | (144, 144, 144) | (138, 138, 138) | 1.95 | 0.97 | dark/flat/dialog |
| 189 | glass.clear.rect | radius | 50.84 | 47.95 | 2.89 | 0.96 | dark/picture |
| 190 | picker.menu.disabled | edge.top.outline | -5.6 | -11.3 | 5.7 | 0.95 | light/picture |
| 191 | button.borderedProminent.large | edge.top.rim | 3.6 | -0 | 3.6 | 0.9 | light/picture |
| 192 | button.plain.large | ink.colour | (116, 99, 74) | (108, 92, 68) | 2.69 | 0.9 | light/picture |
| 193 | picker.segmented.disabled | body.deltaE | (143, 143, 146) | (138, 138, 142) | 1.76 | 0.88 | dark/flat |
| 194 | glass.clear.capsule | radius | 65.37 | 68.02 | -2.65 | 0.88 | light/flat |
| 195 | glass.clear.circle | shadow.depth | 0 | -1.7 | 1.7 | 0.85 | dark/picture |
| 196 | button.glassProminent.regular | edge.bottom.rim | 32.5 | 35.8 | -3.3 | 0.82 | light/picture |
| 197 | button.borderedProminent.regular | edge.top.outline | 4.9 | 0 | 4.9 | 0.82 | light/picture |
| 198 | button.borderedProminent.large | edge.bottom.rim | 3.2 | -0 | 3.2 | 0.8 | light/picture |
| 199 | press.button.glass | radius | 89.88 | 87.5 | 2.38 | 0.79 | dark/picture/press.button.glass |
| 200 | press.button.glassProminent | radius | 90.03 | 87.7 | 2.33 | 0.78 | dark/flat/press.button.glassProminent |
| 201 | picker.menu | edge.top.outline | -43.2 | -38.6 | -4.6 | 0.77 | dark/picture |
| 202 | picker.menu | edge.top.rim | -68.2 | -71 | 2.8 | 0.7 | light/picture |
| 203 | picker.menu | ink.stroke | 1.59 | 1.898 | -0.308 | 0.68 | dark/flat |
| 204 | button.glass.regular | ink.left | 42 | 44 | -2 | 0.67 | dark/flat |
| 205 | button.glass.regular | ink.height | 36 | 37 | -1 | 0.67 | dark/picture |
| 206 | button.glassProminent.regular | ink.left | 42 | 44 | -2 | 0.67 | dark/flat |
| 207 | button.borderedProminent.regular | ink.left | 40 | 42 | -2 | 0.67 | dark/flat |
| 208 | button.glass.destructive.regular | ink.left | 42 | 44 | -2 | 0.67 | dark/flat |
| 209 | button.glassProminent.disabled.regular | ink.left | 43 | 45 | -2 | 0.67 | dark/flat |
| 210 | button.glassProminent.disabled.regular | ink.height | 36 | 37 | -1 | 0.67 | light/picture |
| 211 | button.glassProminent.disabled.large | ink.height | 36 | 37 | -1 | 0.67 | light/picture |
| 212 | slider | height | 104 | 102 | 2 | 0.67 | dark/picture |
| 213 | button.glass.cjk | ink.left | 43 | 45 | -2 | 0.67 | dark/flat |
| 214 | button.glass.cjk | ink.baseline | 24 | 23 | 1 | 0.67 | dark/flat |
| 215 | textfield.roundedBorder | ink.baseline | 20 | 19 | 1 | 0.67 | dark/flat |
| 216 | textfield.roundedBorder.placeholder | ink.baseline | 19 | 18 | 1 | 0.67 | dark/flat |
| 217 | textfield.cjk | ink.baseline | 27 | 26 | 1 | 0.67 | dark/flat |
| 218 | glass.clear.rect | ink.baseline | 20 | 19 | 1 | 0.67 | dark/flat |
| 219 | glass.regular.capsule | ink.baseline | 28 | 27 | 1 | 0.67 | dark/flat |
| 220 | glass.clear.capsule | ink.baseline | 28 | 27 | 1 | 0.67 | dark/flat |
| 221 | toolbar.trailing | width | 312 | 310 | 2 | 0.67 | dark/flat |
| 222 | press.slider | height | 104 | 102 | 2 | 0.67 | dark/picture |
| 223 | press.segmented | height | 157 | 155 | 2 | 0.67 | dark/flat/press.segmented |
| 224 | glass.container.fusion | shadow.depth | -1.3 | 0 | -1.3 | 0.65 | dark/picture |
| 225 | button.plain.regular | edge.bottom.outline | -34.2 | -37.7 | 3.5 | 0.58 | light/picture |
| 226 | sheet | body.deltaE | (184, 184, 184) | (188, 188, 188) | 1.15 | 0.57 | light/flat/sheet |
| 227 | button.glassProminent.large | radius | 77.79 | 76.21 | 1.58 | 0.53 | light/picture |
| 228 | button.glass.destructive.large | radius | 78.29 | 76.72 | 1.57 | 0.52 | light/picture |
| 229 | button.glass.disabled.large | radius | 78.3 | 76.74 | 1.56 | 0.52 | light/picture |
| 230 | button.glass.large | radius | 78.3 | 76.78 | 1.52 | 0.51 | light/picture |
| 231 | button.glassProminent.regular | edge.top.rim | 27.8 | 25.8 | 2 | 0.5 | dark/flat |
| 232 | button.bordered.regular | ink.width | 191 | 194 | -3 | 0.5 | dark/picture |
| 233 | button.bordered.regular | shadow.depth | -0.9 | -1.9 | 1 | 0.5 | light/flat |
| 234 | button.bordered.large | ink.width | 223 | 226 | -3 | 0.5 | dark/picture |
| 235 | button.bordered.large | shadow.depth | -0.9 | -1.9 | 1 | 0.5 | light/flat |
| 236 | toolbar.leading | shadow.reach | 7 | 4 | 3 | 0.5 | dark/flat |
| 237 | press.button.glass | shadow.reach | 7 | 10 | -3 | 0.5 | dark/flat/press.button.glass |
| 238 | press.button.glass | body.deltaE | (182, 182, 182) | (179, 179, 179) | 1 | 0.5 | dark/flat/press.button.glass |
| 239 | press.button.glassProminent | shadow.reach | 7 | 10 | -3 | 0.5 | dark/flat/press.button.glassProminent |
| 240 | stepper | radius | 50.39 | 48.92 | 1.47 | 0.49 | light/flat |
| 241 | glass.container.fusion | body.deltaE | (132, 132, 132) | (135, 135, 135) | 0.96 | 0.48 | dark/flat |
| 242 | button.glassProminent.disabled.large | radius | 78.46 | 77.09 | 1.37 | 0.46 | light/flat |
| 243 | button.glass.regular | radius | 53.97 | 52.71 | 1.26 | 0.42 | light/picture |
| 244 | button.glassProminent.regular | radius | 53.53 | 52.27 | 1.26 | 0.42 | light/picture |
| 245 | button.glass.disabled.regular | radius | 53.96 | 52.69 | 1.27 | 0.42 | light/picture |
| 246 | button.glass.destructive.regular | radius | 53.96 | 52.72 | 1.24 | 0.41 | light/picture |
| 247 | tabbar | radius | 95.96 | 94.75 | 1.21 | 0.4 | light/picture |
| 248 | menu | scrim | -5 | -3.8 | -1.2 | 0.4 | dark/picture/menu |
| 249 | picker.segmented | radius | 48.23 | 47.1 | 1.13 | 0.38 | dark/picture |
| 250 | press.button.glass | ink.stroke | 4.53 | 4.358 | 0.172 | 0.38 | dark/flat/press.button.glass |
| 251 | alert | body.deltaE | (179, 179, 179) | (176, 176, 176) | 0.74 | 0.37 | light/flat/alert |
| 252 | press.toggle.switch | radius | 85.25 | 84.13 | 1.12 | 0.37 | light/picture/press.toggle.switch |
| 253 | button.glassProminent.disabled.regular | radius | 53.79 | 52.7 | 1.09 | 0.36 | light/picture |
| 254 | button.bordered.large | radius | 75.57 | 74.49 | 1.08 | 0.36 | light/picture |
| 255 | slider.disabled | opacity | 0.672 | 0.69 | -0.018 | 0.36 | dark/picture |
| 256 | press.segmented | radius | 48.15 | 47.06 | 1.09 | 0.36 | dark/picture |
| 257 | button.bordered.regular | edge.top.outline | 4.3 | 2.2 | 2.1 | 0.35 | dark/picture |
| 258 | button.bordered.large | edge.bottom.outline | -40.1 | -42.2 | 2.1 | 0.35 | dark/picture |
| 259 | button.borderedProminent.large | radius | 74.47 | 73.43 | 1.04 | 0.35 | dark/picture |
| 260 | toolbar.leading | shadow.depth | -2.9 | -2.2 | -0.7 | 0.35 | light/picture |
| 261 | button.bordered.regular | body.deltaE | (125, 125, 128) | (126, 126, 128) | 0.68 | 0.34 | dark/flat |
| 262 | button.bordered.large | body.deltaE | (125, 125, 128) | (126, 126, 128) | 0.68 | 0.34 | dark/flat |
| 263 | searchbar | body.deltaE | (126, 126, 128) | (125, 125, 128) | 0.68 | 0.34 | dark/flat |
| 264 | button.glass.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 265 | button.glass.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 266 | button.glass.regular | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 267 | button.glassProminent.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 268 | button.glassProminent.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 269 | button.glassProminent.regular | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 270 | button.bordered.regular | edge.top.rim | -2.4 | -3.7 | 1.3 | 0.33 | dark/flat |
| 271 | button.bordered.regular | edge.bottom.outline | -0.5 | -2.5 | 2 | 0.33 | dark/picture |
| 272 | button.bordered.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/picture |
| 273 | button.bordered.regular | height | 103 | 102 | 1 | 0.33 | dark/picture |
| 274 | button.borderedProminent.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 275 | button.borderedProminent.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 276 | button.plain.regular | width | 145 | 146 | -1 | 0.33 | dark/flat |
| 277 | button.glass.destructive.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 278 | button.glass.destructive.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 279 | button.glass.destructive.regular | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 280 | button.glass.disabled.regular | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 281 | button.glass.disabled.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 282 | button.glass.disabled.regular | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 283 | button.glassProminent.disabled.regular | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 284 | button.glassProminent.disabled.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 285 | button.glassProminent.disabled.regular | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 286 | button.glass.large | ink.left | 66 | 67 | -1 | 0.33 | dark/flat |
| 287 | button.glass.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 288 | button.glass.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 289 | button.glass.large | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 290 | button.glassProminent.large | ink.left | 66 | 67 | -1 | 0.33 | dark/flat |
| 291 | button.glassProminent.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 292 | button.glassProminent.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 293 | button.glassProminent.large | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 294 | button.bordered.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/picture |
| 295 | button.bordered.large | height | 151 | 150 | 1 | 0.33 | dark/picture |
| 296 | button.borderedProminent.large | ink.left | 64 | 65 | -1 | 0.33 | dark/flat |
| 297 | button.borderedProminent.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 298 | button.borderedProminent.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 299 | button.glass.destructive.large | ink.left | 66 | 67 | -1 | 0.33 | dark/flat |
| 300 | button.glass.destructive.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 301 | button.glass.destructive.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 302 | button.glass.destructive.large | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 303 | button.glass.disabled.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 304 | button.glass.disabled.large | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 305 | button.glassProminent.disabled.large | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 306 | button.glassProminent.disabled.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 307 | button.glassProminent.disabled.large | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 308 | slider.disabled | width | 886 | 887 | -1 | 0.33 | dark/picture |
| 309 | picker.menu | width | 240 | 241 | -1 | 0.33 | dark/flat |
| 310 | picker.menu.disabled | width | 240 | 241 | -1 | 0.33 | dark/flat |
| 311 | button.glass.cjk | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 312 | textfield.cjk | ink.left | 22 | 21 | 1 | 0.33 | dark/flat |
| 313 | glass.clear.rect | height | 301 | 300 | 1 | 0.33 | dark/picture |
| 314 | glass.regular.capsule | ink.left | 152 | 151 | 1 | 0.33 | dark/flat |
| 315 | glass.regular.capsule | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 316 | glass.clear.capsule | ink.left | 152 | 151 | 1 | 0.33 | dark/flat |
| 317 | form.grouped | height | 549 | 550 | -1 | 0.33 | dark/flat |
| 318 | toolbar.trailing | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 319 | searchbar | height | 50 | 51 | -1 | 0.33 | dark/flat |
| 320 | tabbar | shadow.reach | 7 | 9 | -2 | 0.33 | dark/flat |
| 321 | dialog | height | 625 | 624 | 1 | 0.33 | dark/flat/dialog |
| 322 | press.button.glass | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 323 | press.button.glass | ink.width | 171 | 169 | 2 | 0.33 | dark/picture/press.button.glass |
| 324 | press.button.glassProminent | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 325 | press.button.glassProminent | ink.width | 172 | 170 | 2 | 0.33 | dark/flat/press.button.glassProminent |
| 326 | press.button.glassProminent | ink.stroke | 4.503 | 4.355 | 0.148 | 0.33 | dark/flat/press.button.glassProminent |
| 327 | press.toggle.switch | width | 229 | 228 | 1 | 0.33 | dark/picture/press.toggle.switch |
| 328 | picker.segmented | body.deltaE | (126, 126, 127) | (126, 126, 128) | 0.6 | 0.3 | light/flat |
| 329 | dialog | scrim | -3 | -2.1 | -0.9 | 0.3 | dark/picture/dialog |
| 330 | searchbar | radius | 66.53 | 65.62 | 0.91 | 0.3 | light/picture |
| 331 | press.segmented | body.deltaE | (126, 126, 127) | (126, 126, 128) | 0.6 | 0.3 | light/flat |
| 332 | button.bordered.regular | edge.bottom.rim | -2.7 | -3.8 | 1.1 | 0.28 | dark/flat |
| 333 | glass.regular.capsule | radius | 68.46 | 67.66 | 0.8 | 0.27 | light/picture |
| 334 | button.bordered.regular | radius | 51.3 | 50.52 | 0.78 | 0.26 | light/picture |
| 335 | button.bordered.large | edge.top.rim | -2.4 | -3.4 | 1 | 0.25 | dark/flat |
| 336 | button.bordered.large | edge.bottom.rim | -2.7 | -3.7 | 1 | 0.25 | dark/flat |
| 337 | tabbar | body.deltaE | (125, 125, 125) | (126, 126, 126) | 0.5 | 0.25 | dark/flat |
| 338 | button.borderedProminent.regular | radius | 50.21 | 49.53 | 0.68 | 0.23 | dark/flat |
| 339 | picker.menu.disabled | ink.colour | (191, 140, 67) | (193, 142, 70) | 0.67 | 0.22 | light/picture |
| 340 | toolbar.leading | radius | 64.01 | 64.68 | -0.67 | 0.22 | dark/picture |
| 341 | toggle.switch.on | radius | 40.44 | 41.07 | -0.63 | 0.21 | dark/flat |
| 342 | glass.regular.circle | radius | 94.12 | 94.76 | -0.64 | 0.21 | dark/picture |
| 343 | button.plain.large | edge.bottom.outline | -28 | -26.8 | -1.2 | 0.2 | light/flat |
| 344 | toggle.switch.disabled | opacity | 0.505 | 0.495 | 0.01 | 0.2 | dark/flat |
| 345 | stepper | body.deltaE | (122, 122, 123) | (121, 121, 122) | 0.39 | 0.2 | light/flat |
| 346 | button.glass.cjk | radius | 53.3 | 52.7 | 0.6 | 0.2 | light/picture |
| 347 | textfield.roundedBorder | radius | 13.31 | 13.91 | -0.6 | 0.2 | light/flat |
| 348 | textfield.roundedBorder.placeholder | radius | 13.31 | 13.91 | -0.6 | 0.2 | light/flat |
| 349 | textfield.cjk | radius | 13.31 | 13.91 | -0.6 | 0.2 | light/flat |
| 350 | toggle.switch.off | radius | 40.79 | 41.35 | -0.56 | 0.19 | light/picture |
| 351 | toggle.switch.disabled | radius | 40.44 | 41.01 | -0.57 | 0.19 | light/picture |
| 352 | button.borderedProminent.regular | edge.bottom.outline | 1 | 0 | 1 | 0.17 | light/flat |
| 353 | button.plain.regular | ink.width | 145 | 146 | -1 | 0.17 | dark/flat |
| 354 | button.glassProminent.disabled.regular | ink.width | 145 | 144 | 1 | 0.17 | dark/flat |
| 355 | button.glass.large | ink.width | 146 | 145 | 1 | 0.17 | dark/flat |
| 356 | button.glassProminent.large | ink.width | 146 | 145 | 1 | 0.17 | dark/flat |
| 357 | button.borderedProminent.large | ink.width | 146 | 145 | 1 | 0.17 | dark/flat |
| 358 | button.glass.destructive.large | ink.width | 146 | 145 | 1 | 0.17 | dark/flat |
| 359 | picker.menu | ink.width | 240 | 241 | -1 | 0.17 | dark/flat |
| 360 | textfield.roundedBorder | ink.width | 92 | 93 | -1 | 0.17 | dark/flat |
| 361 | textfield.roundedBorder.placeholder | ink.width | 264 | 265 | -1 | 0.17 | dark/flat |
| 362 | label.cjk | ink.width | 395 | 396 | -1 | 0.17 | dark/picture |
| 363 | picker.menu.disabled | ink.width | 239 | 240 | -1 | 0.17 | dark/picture |
| 364 | glass.regular.rect | ink.width | 169 | 170 | -1 | 0.17 | light/flat |
| 365 | glass.clear.rect | ink.width | 116 | 117 | -1 | 0.17 | light/flat |
| 366 | glass.regular.circle | shadow.reach | 7 | 6 | 1 | 0.17 | dark/flat |
| 367 | sheet | scrim | -87.1 | -86.6 | -0.5 | 0.17 | dark/picture/sheet |
| 368 | button.glassProminent.disabled.regular | ink.stroke | 3.581 | 3.651 | -0.07 | 0.16 | light/flat |
| 369 | button.plain.regular | ink.stroke | 1.303 | 1.371 | -0.068 | 0.15 | dark/picture |
| 370 | glass.regular.circle | shadow.depth | -2.2 | -1.9 | -0.3 | 0.15 | light/picture |
| 371 | glass.regular.circle | body.deltaE | (194, 194, 194) | (193, 193, 193) | 0.31 | 0.15 | light/flat |
| 372 | button.plain.large | ink.stroke | 1.402 | 1.341 | 0.061 | 0.14 | dark/picture |
| 373 | picker.menu.disabled | opacity | 0.158 | 0.165 | -0.007 | 0.14 | light/flat |
| 374 | alert | scrim | -93.3 | -92.9 | -0.4 | 0.13 | dark/picture/alert |
| 375 | label.cjk | ink.stroke | 0.93 | 0.986 | -0.056 | 0.12 | dark/picture |
| 376 | button.bordered.regular | ink.colour | (12, 135, 243) | (14, 135, 241) | 0.33 | 0.11 | light/flat |
| 377 | textfield.roundedBorder.placeholder | ink.colour | (70, 70, 73) | (71, 71, 74) | 0.34 | 0.11 | dark/flat |
| 378 | toolbar.trailing | radius | 68.62 | 68.28 | 0.34 | 0.11 | light/flat |
| 379 | button.glass.large | body.deltaE | (194, 194, 194) | (193, 193, 193) | 0.21 | 0.1 | light/flat |
| 380 | button.bordered.large | ink.stroke | 1.32 | 1.367 | -0.047 | 0.1 | light/flat |
| 381 | button.glass.destructive.large | body.deltaE | (194, 194, 194) | (193, 193, 193) | 0.21 | 0.1 | light/flat |
| 382 | button.glass.disabled.large | body.deltaE | (194, 194, 194) | (193, 193, 193) | 0.21 | 0.1 | light/flat |
| 383 | picker.menu.disabled | body.deltaE | (116, 116, 117) | (115, 115, 116) | 0.19 | 0.1 | light/flat |
| 384 | textfield.roundedBorder.placeholder | ink.stroke | 3.516 | 3.469 | 0.047 | 0.1 | dark/flat |
| 385 | glass.regular.capsule | body.deltaE | (194, 194, 194) | (193, 193, 193) | 0.2 | 0.1 | light/flat |
| 386 | toolbar.trailing | body.deltaE | (194, 194, 194) | (193, 193, 193) | 0.19 | 0.1 | light/flat |
| 387 | button.bordered.regular | ink.stroke | 1.32 | 1.359 | -0.039 | 0.09 | light/flat |
| 388 | button.glass.destructive.large | ink.stroke | 3.684 | 3.725 | -0.041 | 0.09 | dark/picture |
| 389 | form.grouped | body.deltaE | (29, 29, 31) | (28, 28, 30) | 0.13 | 0.07 | dark/flat |
| 390 | button.bordered.large | ink.colour | (12, 143, 243) | (13, 143, 242) | 0.19 | 0.06 | dark/flat |
| 391 | button.glass.cjk | body.deltaE | (194, 194, 194) | (193, 193, 193) | 0.12 | 0.06 | light/flat |
| 392 | glass.regular.rect | ink.stroke | 3.517 | 3.545 | -0.028 | 0.06 | light/picture |
| 393 | glass.clear.rect | ink.stroke | 3.395 | 3.422 | -0.027 | 0.06 | dark/flat |
| 394 | button.glassProminent.disabled.regular | shadow.depth | -3 | -2.9 | -0.1 | 0.05 | dark/picture |
| 395 | button.glassProminent.disabled.large | shadow.depth | -3 | -2.9 | -0.1 | 0.05 | dark/picture |
| 396 | picker.menu | ink.colour | (35, 153, 238) | (34, 152, 238) | 0.14 | 0.05 | dark/picture |
| 397 | picker.menu.disabled | ink.stroke | 1.841 | 1.82 | 0.021 | 0.05 | dark/picture |
| 398 | tabbar | shadow.depth | -3 | -2.9 | -0.1 | 0.05 | dark/picture |
| 399 | press.button.glassProminent | shadow.depth | -2.9 | -2.8 | -0.1 | 0.05 | dark/picture |
| 400 | button.glass.regular | ink.stroke | 3.665 | 3.649 | 0.016 | 0.04 | light/flat |
| 401 | button.glass.regular | body.deltaE | (193, 193, 193) | (193, 193, 193) | 0.08 | 0.04 | light/flat |
| 402 | button.glass.destructive.regular | ink.stroke | 3.691 | 3.711 | -0.02 | 0.04 | dark/picture |
| 403 | button.glass.destructive.regular | body.deltaE | (193, 193, 193) | (193, 193, 193) | 0.08 | 0.04 | light/flat |
| 404 | button.glass.disabled.regular | body.deltaE | (193, 193, 193) | (193, 193, 193) | 0.08 | 0.04 | light/flat |
| 405 | button.glass.large | ink.stroke | 3.663 | 3.681 | -0.018 | 0.04 | light/picture |
| 406 | button.glassProminent.disabled.large | ink.stroke | 3.645 | 3.625 | 0.02 | 0.04 | light/picture |
| 407 | toolbar.leading | body.deltaE | (133, 133, 133) | (133, 133, 133) | 0.09 | 0.04 | dark/flat |
| 408 | button.glassProminent.regular | ink.stroke | 3.661 | 3.646 | 0.015 | 0.03 | dark/flat |
| 409 | button.glass.cjk | ink.stroke | 3.331 | 3.346 | -0.015 | 0.03 | dark/picture |
| 410 | textfield.cjk | ink.stroke | 3.241 | 3.226 | 0.015 | 0.03 | dark/flat |
| 411 | glass.clear.capsule | ink.stroke | 3.415 | 3.401 | 0.014 | 0.03 | dark/picture |
| 412 | button.borderedProminent.regular | ink.stroke | 3.657 | 3.65 | 0.007 | 0.02 | dark/flat |
| 413 | button.borderedProminent.large | ink.stroke | 3.657 | 3.665 | -0.008 | 0.02 | dark/flat |
| 414 | textfield.roundedBorder | ink.stroke | 3.354 | 3.365 | -0.011 | 0.02 | dark/flat |
| 415 | press.button.glassProminent | ink.colour | (255, 255, 255) | (255, 255, 255) | 0.05 | 0.02 | dark/flat/press.button.glassProminent |
| 416 | button.glassProminent.large | ink.stroke | 3.657 | 3.661 | -0.004 | 0.01 | dark/flat |
| 417 | glass.regular.capsule | ink.stroke | 3.42 | 3.424 | -0.004 | 0.01 | dark/picture |
| 418 | button.glass.regular | ink.width | 146 | 146 | 0 | 0 | dark/flat |
| 419 | button.glass.regular | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 420 | button.glass.regular | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 421 | button.glassProminent.regular | ink.width | 146 | 146 | 0 | 0 | dark/flat |
| 422 | button.glassProminent.regular | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 423 | button.glassProminent.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 424 | button.glassProminent.regular | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 425 | button.bordered.regular | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 426 | button.bordered.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 427 | button.borderedProminent.regular | edge.top.rim | 0 | 0 | 0 | 0 | dark/flat |
| 428 | button.borderedProminent.regular | ink.width | 146 | 146 | 0 | 0 | dark/flat |
| 429 | button.borderedProminent.regular | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 430 | button.borderedProminent.regular | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 431 | button.borderedProminent.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 432 | button.borderedProminent.regular | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 433 | button.borderedProminent.regular | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 434 | button.borderedProminent.regular | body.deltaE | (0, 145, 255) | (0, 145, 255) | 0 | 0 | dark/flat |
| 435 | button.plain.regular | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 436 | button.plain.regular | ink.baseline | 18.5 | 18.5 | 0 | 0 | dark/flat |
| 437 | button.plain.regular | height | 37 | 37 | 0 | 0 | dark/flat |
| 438 | button.plain.regular | edge.top.outline | 0 | 0 | 0 | 0 | dark/flat |
| 439 | button.plain.regular | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 440 | button.plain.regular | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 441 | button.plain.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 442 | button.plain.regular | body.deltaE | (128, 128, 128) | (128, 128, 128) | 0 | 0 | dark/flat |
| 443 | button.glass.destructive.regular | ink.width | 146 | 146 | 0 | 0 | dark/flat |
| 444 | button.glass.destructive.regular | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 445 | button.glass.destructive.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 446 | button.glass.disabled.regular | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 447 | button.glass.large | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 448 | button.glass.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 449 | button.glass.large | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 450 | button.glassProminent.large | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 451 | button.glassProminent.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 452 | button.glassProminent.large | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 453 | button.bordered.large | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 454 | button.bordered.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 455 | button.borderedProminent.large | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 456 | button.borderedProminent.large | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 457 | button.borderedProminent.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 458 | button.borderedProminent.large | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 459 | button.borderedProminent.large | body.deltaE | (0, 145, 255) | (0, 145, 255) | 0 | 0 | dark/flat |
| 460 | button.plain.large | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 461 | button.plain.large | width | 145 | 145 | 0 | 0 | dark/flat |
| 462 | button.plain.large | ink.baseline | 18.5 | 18.5 | 0 | 0 | dark/flat |
| 463 | button.plain.large | height | 37 | 37 | 0 | 0 | dark/flat |
| 464 | button.plain.large | ink.width | 145 | 145 | 0 | 0 | dark/flat |
| 465 | button.plain.large | edge.top.outline | 0 | 0 | 0 | 0 | dark/flat |
| 466 | button.plain.large | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 467 | button.plain.large | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 468 | button.plain.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 469 | button.plain.large | body.deltaE | (128, 128, 128) | (128, 128, 128) | 0 | 0 | dark/flat |
| 470 | button.glass.destructive.large | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 471 | button.glass.destructive.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 472 | button.glass.disabled.large | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 473 | button.glassProminent.disabled.large | ink.left | 67 | 67 | 0 | 0 | dark/flat |
| 474 | button.glassProminent.disabled.large | ink.width | 145 | 145 | 0 | 0 | dark/flat |
| 475 | toggle.switch.off | height | 84 | 84 | 0 | 0 | dark/flat |
| 476 | toggle.switch.on | width | 189 | 189 | 0 | 0 | dark/flat |
| 477 | toggle.switch.on | height | 84 | 84 | 0 | 0 | dark/flat |
| 478 | toggle.switch.disabled | width | 189 | 189 | 0 | 0 | dark/flat |
| 479 | toggle.switch.disabled | height | 84 | 84 | 0 | 0 | dark/flat |
| 480 | picker.segmented | height | 84 | 84 | 0 | 0 | dark/flat |
| 481 | picker.segmented.disabled | height | 84 | 84 | 0 | 0 | dark/flat |
| 482 | picker.menu | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 483 | picker.menu | edge.bottom.outline | 0 | 0 | 0 | 0 | dark/flat |
| 484 | picker.menu | ink.baseline | 23.5 | 23.5 | 0 | 0 | dark/flat |
| 485 | picker.menu | height | 47 | 47 | 0 | 0 | dark/flat |
| 486 | picker.menu | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 487 | picker.menu | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 488 | picker.menu | ink.height | 47 | 47 | 0 | 0 | dark/flat |
| 489 | picker.menu | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 490 | picker.menu | body.deltaE | (128, 128, 128) | (128, 128, 128) | 0 | 0 | dark/flat |
| 491 | picker.menu.disabled | edge.bottom.outline | 0 | 0 | 0 | 0 | dark/flat |
| 492 | picker.menu.disabled | height | 47 | 47 | 0 | 0 | dark/flat |
| 493 | picker.menu.disabled | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 494 | picker.menu.disabled | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 495 | picker.menu.disabled | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 496 | stepper | width | 279 | 279 | 0 | 0 | dark/flat |
| 497 | stepper | height | 96 | 96 | 0 | 0 | dark/flat |
| 498 | button.glass.cjk | height | 102 | 102 | 0 | 0 | dark/flat |
| 499 | button.glass.cjk | ink.width | 195 | 195 | 0 | 0 | dark/flat |
| 500 | button.glass.cjk | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 501 | button.glass.cjk | ink.height | 46 | 46 | 0 | 0 | dark/flat |
| 502 | button.glass.cjk | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 503 | textfield.roundedBorder | ink.left | 23 | 23 | 0 | 0 | dark/flat |
| 504 | textfield.roundedBorder | edge.top.rim | 0 | 0 | 0 | 0 | dark/flat |
| 505 | textfield.roundedBorder | edge.bottom.outline | 51 | 51 | 0 | 0 | dark/flat |
| 506 | textfield.roundedBorder | width | 900 | 900 | 0 | 0 | dark/flat |
| 507 | textfield.roundedBorder | height | 102 | 102 | 0 | 0 | dark/flat |
| 508 | textfield.roundedBorder | edge.top.outline | 51 | 51 | 0 | 0 | dark/flat |
| 509 | textfield.roundedBorder | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 510 | textfield.roundedBorder | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 511 | textfield.roundedBorder | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 512 | textfield.roundedBorder | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 513 | textfield.roundedBorder | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 514 | textfield.roundedBorder | body.deltaE | (0, 0, 0) | (0, 0, 0) | 0 | 0 | dark/flat |
| 515 | textfield.roundedBorder.placeholder | ink.left | 26 | 26 | 0 | 0 | dark/flat |
| 516 | textfield.roundedBorder.placeholder | edge.top.rim | 0 | 0 | 0 | 0 | dark/flat |
| 517 | textfield.roundedBorder.placeholder | edge.bottom.outline | 51 | 51 | 0 | 0 | dark/flat |
| 518 | textfield.roundedBorder.placeholder | width | 900 | 900 | 0 | 0 | dark/flat |
| 519 | textfield.roundedBorder.placeholder | height | 102 | 102 | 0 | 0 | dark/flat |
| 520 | textfield.roundedBorder.placeholder | edge.top.outline | 51 | 51 | 0 | 0 | dark/flat |
| 521 | textfield.roundedBorder.placeholder | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 522 | textfield.roundedBorder.placeholder | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 523 | textfield.roundedBorder.placeholder | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 524 | textfield.roundedBorder.placeholder | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 525 | textfield.roundedBorder.placeholder | body.deltaE | (0, 0, 0) | (0, 0, 0) | 0 | 0 | dark/flat |
| 526 | textfield.cjk | edge.top.rim | 0 | 0 | 0 | 0 | dark/flat |
| 527 | textfield.cjk | edge.bottom.outline | 51 | 51 | 0 | 0 | dark/flat |
| 528 | textfield.cjk | width | 510 | 510 | 0 | 0 | dark/flat |
| 529 | textfield.cjk | height | 102 | 102 | 0 | 0 | dark/flat |
| 530 | textfield.cjk | ink.width | 249 | 249 | 0 | 0 | dark/flat |
| 531 | textfield.cjk | edge.top.outline | 51 | 51 | 0 | 0 | dark/flat |
| 532 | textfield.cjk | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 533 | textfield.cjk | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 534 | textfield.cjk | ink.height | 49 | 49 | 0 | 0 | dark/flat |
| 535 | textfield.cjk | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 536 | textfield.cjk | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 537 | textfield.cjk | body.deltaE | (0, 0, 0) | (0, 0, 0) | 0 | 0 | dark/flat |
| 538 | label.cjk | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 539 | label.cjk | ink.baseline | 25.5 | 25.5 | 0 | 0 | dark/flat |
| 540 | label.cjk | ink.height | 51 | 51 | 0 | 0 | dark/flat |
| 541 | picker.menu.disabled | ink.left | 1 | 1 | 0 | 0 | dark/picture |
| 542 | picker.menu.disabled | ink.baseline | 23.5 | 23.5 | 0 | 0 | dark/picture |
| 543 | picker.menu.disabled | ink.height | 47 | 47 | 0 | 0 | dark/picture |
| 544 | glass.regular.rect | ink.height | 48 | 48 | 0 | 0 | dark/flat |
| 545 | glass.regular.rect | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 546 | glass.clear.rect | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 547 | glass.clear.rect | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 548 | glass.clear.rect | ink.height | 39 | 39 | 0 | 0 | dark/flat |
| 549 | glass.clear.rect | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 550 | glass.regular.capsule | width | 484 | 484 | 0 | 0 | dark/flat |
| 551 | glass.regular.capsule | height | 132 | 132 | 0 | 0 | dark/flat |
| 552 | glass.regular.capsule | ink.width | 181 | 181 | 0 | 0 | dark/flat |
| 553 | glass.regular.capsule | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 554 | glass.regular.capsule | ink.height | 47 | 47 | 0 | 0 | dark/flat |
| 555 | glass.regular.capsule | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 556 | glass.clear.capsule | width | 484 | 484 | 0 | 0 | dark/flat |
| 557 | glass.clear.capsule | ink.width | 181 | 181 | 0 | 0 | dark/flat |
| 558 | glass.clear.capsule | ink.height | 47 | 47 | 0 | 0 | dark/flat |
| 559 | glass.clear.capsule | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 560 | glass.regular.circle | width | 196 | 196 | 0 | 0 | dark/flat |
| 561 | glass.regular.circle | height | 192 | 192 | 0 | 0 | dark/flat |
| 562 | glass.clear.circle | width | 196 | 196 | 0 | 0 | dark/flat |
| 563 | form.grouped | width | 1110 | 1110 | 0 | 0 | dark/flat |
| 564 | toolbar.leading | width | 136 | 136 | 0 | 0 | dark/flat |
| 565 | toolbar.leading | height | 132 | 132 | 0 | 0 | dark/flat |
| 566 | toolbar.trailing | height | 132 | 132 | 0 | 0 | dark/flat |
| 567 | toolbar.trailing | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 568 | tabbar | width | 1084 | 1084 | 0 | 0 | dark/flat |
| 569 | tabbar | height | 186 | 186 | 0 | 0 | dark/flat |
| 570 | sheet | width | 1158 | 1158 | 0 | 0 | dark/flat/sheet |
| 571 | sheet | height | 1353 | 1353 | 0 | 0 | dark/flat/sheet |
| 572 | sheet | shadow.reach | 12 | 12 | 0 | 0 | dark/flat/sheet |
| 573 | alert | width | 960 | 960 | 0 | 0 | dark/flat/alert |
| 574 | alert | height | 456 | 456 | 0 | 0 | dark/flat/alert |
| 575 | alert | shadow.reach | 12 | 12 | 0 | 0 | dark/flat/alert |
| 576 | dialog | width | 720 | 720 | 0 | 0 | dark/flat/dialog |
| 577 | dialog | shadow.reach | 12 | 12 | 0 | 0 | dark/flat/dialog |
| 578 | menu | width | 750 | 750 | 0 | 0 | dark/flat/menu |
| 579 | menu | height | 753 | 753 | 0 | 0 | dark/flat/menu |
| 580 | press.button.glass | shadow.depth | -2 | -2 | 0 | 0 | dark/flat |
| 581 | press.button.glass | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 582 | press.button.glassProminent | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 583 | press.slider | width | 900 | 900 | 0 | 0 | dark/flat |
| 584 | press.slider [drag.slider] | width | 900 | 900 | 0 | 0 | dark/flat/drag.slider |

## Per slot (flat backdrop)

| slot | theme | box N / W | radius N / W | ink h N / W | stroke N / W | body N / W (ΔE) | edge top rows 0–3 N / W | shadow N / W | opacity N / W |
|---|---|---|---|---|---|---|---|---|---|
| button.glass.mini | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.small | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.regular | dark | 229×103 / 232×102 | 50.81 / 50.13 | 37 / 37 | 3.664 / 3.65 | (133, 133, 133) / (133, 133, 133) (0.05) | (37, 32, 22, 9) / (43, 31, 20, 9) | -2 / -2 | – / – |
| button.glassProminent.mini | dark | 201×84 / – | 40.79 / – | 33 / – | 3.228 / – | – | (34, 27, 18, 8) / – | -2 / – | – / – |
| button.glassProminent.small | dark | 201×84 / – | 40.79 / – | 33 / – | 3.228 / – | – | (34, 27, 18, 8) / – | -2 / – | – / – |
| button.glassProminent.regular | dark | 229×103 / 232×102 | 50.62 / 50.08 | 37 / 37 | 3.661 / 3.646 | (19, 151, 251) / (23, 152, 251) (0.28) | (33, 28, 18, 8) / (36, 26, 17, 7) | -2 / -2 | – / – |
| button.bordered.mini | dark | 130×33 / – | – / – | 33 / – | 1.354 / – | – | (0, 0, -3, -3) / – | -2.8 / – | – / – |
| button.bordered.small | dark | 130×33 / – | – / – | 33 / – | 1.354 / – | – | (0, 0, -3, -3) / – | -2.8 / – | – / – |
| button.bordered.regular | dark | 146×37 / 146×37 | – / – | 37 / 37 | 1.326 / 1.36 | (125, 125, 128) / (126, 126, 128) (0.68) | (0, 0, -2, -2) / (0, 0, -3, -4) | -2.8 / -1.9 | – / – |
| button.borderedProminent.mini | dark | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.small | dark | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.regular | dark | 225×103 / 228×102 | 50.21 / 49.53 | 37 / 37 | 3.657 / 3.65 | (0, 145, 255) / (0, 145, 255) (0) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | dark | 145×37 / – | – / – | 37 / – | 1.317 / – | – | (0, 0, 75, 95) / – | 0 / – | – / – |
| button.plain.small | dark | 145×37 / – | – / – | 37 / – | 1.317 / – | – | (0, 0, 75, 95) / – | 0 / – | – / – |
| button.plain.regular | dark | 145×37 / 146×37 | – / – | 37 / 37 | 1.317 / 1.365 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 75, 95) / (0, 0, 91, 114) | 0 / 0 | – / – |
| button.glass.destructive.mini | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.destructive.small | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.destructive.regular | dark | 229×103 / 232×102 | 50.81 / 50.13 | 37 / 37 | 3.664 / 3.65 | (133, 133, 133) / (133, 133, 133) (0.05) | (37, 32, 22, 9) / (43, 31, 20, 9) | -2 / -2 | – / – |
| button.glass.disabled.mini | dark | 201×84 / – | 40.97 / – | 31 / – | 3.112 / – | – | (40, 32, 22, 9) / – | -2 / – | 0.673 / – |
| button.glass.disabled.small | dark | 201×84 / – | 40.97 / – | 31 / – | 3.112 / – | – | (40, 32, 22, 9) / – | -2 / – | 0.673 / – |
| button.glass.disabled.regular | dark | 229×103 / 232×102 | 50.81 / 50.13 | 36 / 36 | 3.615 / 3.636 | (133, 133, 133) / (133, 133, 133) (0.04) | (37, 32, 22, 9) / (43, 31, 20, 9) | -2 / -2 | 0.677 / 0.67 |
| button.glassProminent.disabled.mini | dark | 201×84 / – | 40.94 / – | 31 / – | 3.112 / – | – | (39, 31, 21, 9) / – | -2 / – | 0.137 / – |
| button.glassProminent.disabled.small | dark | 201×84 / – | 40.94 / – | 31 / – | 3.112 / – | – | (39, 31, 21, 9) / – | -2 / – | 0.137 / – |
| button.glassProminent.disabled.regular | dark | 229×103 / 232×102 | 50.79 / 50.13 | 36 / 36 | 3.615 / 3.636 | (137, 137, 137) / (133, 133, 133) (1.4) | (36, 32, 22, 9) / (43, 31, 20, 9) | -2 / -2 | 0.131 / 0.098 |
| button.glass.large | dark | 277×151 / 280×150 | 75.04 / 74.14 | 37 / 37 | 3.657 / 3.664 | (133, 133, 133) / (133, 133, 133) (0.09) | (29, 32, 24, 12) / (41, 31, 20, 9) | -2 / -2 | – / – |
| button.glass.extraLarge | dark | 277×151 / – | 75.04 / – | 37 / – | 3.657 / – | – | (29, 32, 24, 12) / – | -2 / – | – / – |
| button.glassProminent.large | dark | 277×151 / 280×150 | 74.92 / 74.08 | 37 / 37 | 3.657 / 3.661 | (20, 151, 251) / (23, 152, 251) (0.32) | (26, 28, 21, 10) / (36, 26, 17, 7) | -2 / -2 | – / – |
| button.glassProminent.extraLarge | dark | 277×151 / – | 74.92 / – | 37 / – | 3.657 / – | – | (26, 28, 21, 10) / – | -2 / – | – / – |
| button.bordered.large | dark | 146×37 / 145×37 | – / – | 37 / 37 | 1.326 / 1.368 | (125, 125, 128) / (126, 126, 128) (0.68) | (0, 0, -2, -2) / (0, 0, -3, -3) | -2.8 / -1.9 | – / – |
| button.bordered.extraLarge | dark | 146×37 / – | – / – | 37 / – | 1.326 / – | – | (0, 0, -2, -2) / – | -2.8 / – | – / – |
| button.borderedProminent.large | dark | 273×151 / 276×150 | 74.5 / 73.54 | 37 / 37 | 3.657 / 3.665 | (0, 145, 255) / (0, 145, 255) (0) | (1, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | dark | 273×151 / – | 74.5 / – | 37 / – | 3.657 / – | – | (1, 0, 0, 0) / – | 0 / – | – / – |
| button.plain.large | dark | 145×37 / 145×37 | – / – | 37 / 37 | 1.317 / 1.364 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 75, 95) / (0, 0, 82, 103) | 0 / 0 | – / – |
| button.plain.extraLarge | dark | 145×37 / – | – / – | 37 / – | 1.317 / – | – | (0, 0, 75, 95) / – | 0 / – | – / – |
| button.glass.destructive.large | dark | 277×151 / 280×150 | 75.04 / 74.14 | 37 / 37 | 3.657 / 3.664 | (133, 133, 133) / (133, 133, 133) (0.09) | (29, 32, 24, 12) / (41, 31, 20, 9) | -2 / -2 | – / – |
| button.glass.destructive.extraLarge | dark | 277×151 / – | 75.04 / – | 37 / – | 3.657 / – | – | (29, 32, 24, 12) / – | -2 / – | – / – |
| button.glass.disabled.large | dark | 277×151 / 280×150 | 75.04 / 74.14 | 36 / 36 | 3.653 / 3.661 | (133, 133, 133) / (133, 133, 133) (0.09) | (29, 32, 24, 12) / (41, 31, 20, 9) | -2 / -2 | 0.747 / 0.735 |
| button.glass.disabled.extraLarge | dark | 277×151 / – | 75.04 / – | 36 / – | 3.653 / – | – | (29, 32, 24, 12) / – | -2 / – | 0.747 / – |
| button.glassProminent.disabled.large | dark | 277×151 / 280×150 | 75.03 / 74.14 | 36 / 36 | 3.653 / 3.661 | (137, 137, 137) / (133, 133, 133) (1.53) | (28, 31, 24, 12) / (41, 31, 20, 9) | -2 / -2 | 0.111 / 0.078 |
| button.glassProminent.disabled.extraLarge | dark | 277×151 / – | 75.03 / – | 36 / – | 3.653 / – | – | (28, 31, 24, 12) / – | -2 / – | 0.111 / – |
| toggle.switch.off | dark | 189×84 / 189×84 | 40.9 / 41.38 | 56 / 56 | 22.28 / 22.329 | (255, 255, 255) / (255, 255, 255) (0) | (-97, -95, -95, -95) / (-96, -96, -96, -96) | 0 / 0 | – / – |
| toggle.switch.on | dark | 189×84 / 189×84 | 40.44 / 41.07 | 56 / 56 | 22.28 / 22.326 | (255, 255, 255) / (255, 255, 255) (0) | (-90, -89, -89, -89) / (-89, -89, -89, -89) | 0 / 0 | – / – |
| toggle.switch.disabled | dark | 189×84 / 189×84 | 40.73 / 41.27 | 56 / 56 | 22.282 / 22.326 | (192, 192, 192) / (191, 191, 191) (0.26) | (-45, -45, -45, -45) / (-44, -44, -44, -44) | 0 / 0 | 0.505 / 0.495 |
| slider | dark | 900×88 / 900×88 | – / – | 72 / 72 | 23.469 / 23.591 | (138, 138, 138) / (139, 139, 139) (0.33) | (-16, -16, -16, -17) / (-17, -17, -17, -17) | -0.9 / -1 | – / – |
| slider.disabled | dark | 900×72 / 900×72 | – / – | 72 / 72 | 24.674 / 25.501 | (134, 134, 134) / (134, 134, 134) (0) | (39, 54, 54, 56) / (50, 54, 55, 56) | -1 / -1 | 0.611 / 0.6 |
| picker.segmented | dark | 416×84 / 418×84 | – / – | 30 / 30 | 3.329 / 3.201 | (157, 157, 162) / (156, 156, 162) (0.57) | (-5, -1, 0, 0) / (-1, 0, 0, 1) | -2.8 / -2.8 | – / – |
| picker.segmented.disabled | dark | 416×84 / 418×84 | – / – | 29 / 28 | 3.182 / 2.559 | (143, 143, 146) / (138, 138, 142) (1.76) | (-2, -0, 0, 0) / (-0, 0, 0, 0) | -1.9 / -2.8 | 0.523 / 0.466 |
| picker.menu | dark | 240×47 / 241×47 | – / – | 47 / 47 | 1.59 / 1.898 | (128, 128, 128) / (128, 128, 128) (0) | (-4, -5, -5, -5) / (-4, -5, -5, -5) | 0 / 0 | – / – |
| picker.menu.disabled | dark | 240×47 / 241×47 | – / – | – / – | – / – | (148, 148, 150) / (148, 148, 150) (0.01) | (3, 8, 6, 7) / (3, 8, 6, 8) | 0 / 0 | 0.274 / 0.273 |
| stepper | dark | 279×96 / 279×96 | 49.18 / 48.69 | 39 / 39 | 4.666 / 4.676 | (136, 136, 137) / (136, 136, 137) (0) | (-0, -0, -0, -0) / (-0, -0, -0, -0) | 0 / 0 | – / – |
| button.glass.cjk | dark | 279×102 / 283×102 | 50.14 / 50.13 | 46 / 46 | 3.33 / 3.337 | (133, 133, 133) / (133, 133, 133) (0.02) | (42, 31, 21, 9) / (43, 31, 20, 9) | -2 / -2 | – / – |
| textfield.roundedBorder | dark | 900×102 / 900×102 | 13.31 / 13.82 | 37 / 37 | 3.354 / 3.365 | (0, 0, 0) / (0, 0, 0) (0) | (51, 0, 0, 0) / (51, 0, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | dark | 900×102 / 900×102 | 13.31 / 13.82 | 37 / 37 | 3.516 / 3.469 | (0, 0, 0) / (0, 0, 0) (0) | (51, 0, 0, 0) / (51, 0, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | dark | 93×37 / – | – / – | 37 / – | 1.164 / – | – | (119, 127, 127, 127) / – | 0 / – | – / – |
| textfield.cjk | dark | 510×102 / 510×102 | 13.31 / 13.82 | 49 / 49 | 3.241 / 3.226 | (0, 0, 0) / (0, 0, 0) (0) | (51, 0, 0, 0) / (51, 0, 0, 0) | 0 / 0 | – / – |
| label.cjk | dark | 412×51 / 412×51 | – / – | 51 / 51 | 1.241 / 1.267 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 0, 75) / (0, 0, 0, 92) | 0 / 0 | – / – |
| glass.regular.rect | dark | 484×320 / 480×300 | 55.86 / 47.39 | 48 / 48 | 3.512 / 3.518 | (119, 119, 119) / (147, 147, 147) (10.27) | (0, 40, 28, 19) / (15, 26, 15, 4) | -5 / 0 | – / – |
| glass.clear.rect | dark | 484×300 / 480×300 | 47.39 / 47.39 | 39 / 39 | 3.395 / 3.422 | (154, 154, 154) / (147, 147, 147) (2.27) | (101, 101, 72, 30) / (15, 26, 15, 4) | 0 / 0 | – / – |
| glass.regular.capsule | dark | 484×132 / 484×132 | 65.35 / 65.04 | 47 / 47 | 3.392 / 3.391 | (133, 133, 133) / (133, 133, 133) (0.08) | (44, 31, 21, 9) / (43, 31, 20, 9) | -2 / -2 | – / – |
| glass.clear.capsule | dark | 484×132 / 484×132 | 65.37 / 65.04 | 47 / 47 | 3.386 / 3.391 | (154, 154, 154) / (133, 133, 133) (7.15) | (101, 101, 72, 30) / (43, 31, 20, 9) | 0 / -2 | – / – |
| glass.regular.circle | dark | 196×192 / 196×192 | 94.6 / 95.07 | – / – | – / – | (134, 134, 134) / (133, 133, 133) (0.19) | (22, 28, 24, 16) / (-15, 12, 12, 8) | -1.7 / -1.6 | – / – |
| glass.clear.circle | dark | 196×192 / 196×192 | 94.54 / 95.07 | – / – | – / – | (154, 154, 154) / (133, 133, 133) (7.14) | (61, 81, 78, 54) / (-15, 12, 12, 8) | 0 / -1.6 | – / – |
| glass.container.fusion | dark | 406×192 / 400×192 | 94.62 / – | – / 192 | – / 1.929 | (132, 132, 132) / (135, 135, 135) (0.96) | (18, 28, 25, 18) / (11, 22, 19, 13) | -0.9 / 0 | – / – |
| form.grouped | dark | 1110×549 / 1110×550 | 198.19 / 199.24 | 341 / 341 | 8.218 / 8.256 | (29, 29, 31) / (28, 28, 30) (0.13) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| toolbar.leading | dark | 136×132 / 136×132 | 64.42 / 65.05 | 60 / 44 | 5.064 / 6.09 | (133, 133, 133) / (133, 133, 133) (0.09) | (22, 28, 24, 14) / (-9, 13, 9, 7) | -1.7 / -1.5 | – / – |
| toolbar.trailing | dark | 312×132 / 310×132 | 65.35 / 65.06 | 64 / 50 | 4.66 / 4.398 | (133, 133, 133) / (133, 133, 133) (0.08) | (38, 32, 21, 9) / (43, 31, 20, 9) | -2 / -2 | – / – |
| searchbar | dark | 239×50 / 236×51 | – / – | 50 / 50 | 1.24 / 1.247 | (126, 126, 128) / (125, 125, 128) (0.68) | (0, 0, 0, 0) / (0, 0, 0, 0) | -1.9 / -2.8 | – / – |
| tabbar | dark | 1084×186 / 1084×186 | 92.76 / 92.12 | 111 / 97 | 6.797 / 3.504 | (125, 125, 125) / (126, 126, 126) (0.5) | (52, 39, 29, 17) / (50, 38, 27, 16) | -2 / -2 | – / – |
| sheet (sheet) | dark | 1158×1353 / 1158×1353 | 132.06 / 125.47 | 46 / 48 | 3.298 / 3.399 | (87, 87, 87) / (84, 84, 84) (1.01) | (36, 35, 23, 9) / (37, 36, 24, 11) | -7.5 / -7.7 | – / – |
| alert (alert) | dark | 960×456 / 960×456 | 99.46 / 98.64 | 280 / 302 | 5.648 / 5.109 | (93, 93, 93) / (94, 94, 94) (0.27) | (36, 23, 12, -1) / (40, 26, 14, 1) | -7.3 / -7.3 | – / – |
| dialog (dialog) | dark | 720×625 / 720×624 | – / – | 539 / 607 | 4.864 / 4.932 | (144, 144, 144) / (138, 138, 138) (1.95) | (20, 8, 0, 0) / (23, 10, 0, 0) | -14 / -13.4 | – / – |
| menu (menu) | dark | 750×753 / 750×753 | – / – | 721 / 736 | 3.385 / 2.506 | (126, 126, 126) / (131, 131, 131) (2.07) | (40, 28, 18, 6) / (31, 18, 8, -2) | -12.7 / -12.3 | – / – |
| press.button.glass | dark | 277×151 / 280×150 | 75.04 / 74.14 | 37 / 37 | 3.657 / 3.664 | (133, 133, 133) / (133, 133, 133) (0.09) | (29, 32, 24, 12) / (41, 31, 20, 9) | -2 / -2 | – / – |
| press.button.glassProminent | dark | 277×151 / 280×150 | 74.92 / 74.08 | 37 / 37 | 3.657 / 3.661 | (20, 151, 251) / (23, 152, 251) (0.32) | (26, 28, 21, 10) / (36, 26, 17, 7) | -2 / -2 | – / – |
| press.toggle.switch | dark | 189×84 / 189×84 | 40.44 / 41.09 | 56 / 56 | 22.28 / 22.326 | (255, 255, 255) / (255, 255, 255) (0) | (-90, -89, -89, -89) / (-89, -89, -89, -89) | 0 / 0 | – / – |
| press.slider | dark | 900×88 / 900×88 | – / – | 72 / 72 | 23.469 / 23.592 | (138, 138, 138) / (139, 139, 139) (0.33) | (-16, -16, -16, -17) / (-17, -17, -17, -17) | -0.9 / -1 | – / – |
| press.segmented | dark | 416×84 / 418×84 | – / – | 30 / 30 | 3.329 / 3.201 | (157, 157, 162) / (156, 156, 162) (0.57) | (-5, -1, 0, 0) / (-1, 0, 0, 1) | -2.8 / -2.8 | – / – |
| press.button.glass (press.button.glass) | dark | 325×179 / 328×176 | 90.15 / 87.82 | 43 / 43 | 4.53 / 4.358 | (182, 182, 182) / (179, 179, 179) (1) | (-45, 16, 21, 16) / (-16, 17, 10, 5) | -2 / -2 | – / – |
| press.button.glassProminent (press.button.glassProminent) | dark | 325×179 / 328×176 | 90.03 / 87.7 | 43 / 43 | 4.503 / 4.355 | (91, 197, 255) / (94, 190, 252) (2.16) | (-42, 13, 18, 14) / (9, 16, 9, 5) | -2 / -2 | – / – |
| press.toggle.switch (press.toggle.switch) | dark | 226×152 / 226×149 | 86.73 / 86.27 | 102 / 101 | 12.04 / 13.12 | (49, 192, 84) / (62, 206, 98) (3.68) | (-57, -60, -18, 2) / (-77, -79, -29, -14) | -3.5 / -3.7 | – / – |
| press.slider (drag.slider) | dark | 900×149 / 900×144 | – / – | 114 / 78 | 10.808 / 13.393 | (130, 130, 130) / (133, 133, 133) (0.93) | (-12, -37, -30, 5) / (-37, -36, 3, 22) | -0.9 / -1 | – / – |
| press.segmented (press.segmented) | dark | 416×157 / 418×155 | – / – | 136 / 134 | 3.63 / 3.1 | (123, 124, 125) / (123, 123, 125) (0.31) | (-30, -30, 0, 15) / (-32, -33, 6, 15) | -3.8 / -4 | – / – |
| button.glass.mini | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.small | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.regular | light | 229×107 / 232×106 | 54.06 / 53.14 | 37 / 37 | 3.665 / 3.649 | (193, 193, 193) / (193, 193, 193) (0.08) | (-78, -89, 23, 26) / (-79, -89, 36, 25) | -2 / -2 | – / – |
| button.glassProminent.mini | light | 201×88 / – | 43.92 / – | 33 / – | 3.23 / – | – | (-3, -18, 38, 31) / – | -2 / – | – / – |
| button.glassProminent.small | light | 201×88 / – | 43.92 / – | 33 / – | 3.23 / – | – | (-3, -18, 38, 31) / – | -2 / – | – / – |
| button.glassProminent.regular | light | 229×107 / 232×106 | 53.6 / 52.41 | 37 / 37 | 3.659 / 3.647 | (0, 121, 231) / (1, 126, 239) (2.05) | (-1, -18, 36, 32) / (-12, -23, 36, 24) | -2 / -2 | – / – |
| button.bordered.mini | light | 130×33 / – | – / – | 33 / – | 1.358 / – | – | (0, 0, -9, -11) / – | -0.9 / – | – / – |
| button.bordered.small | light | 130×33 / – | – / – | 33 / – | 1.358 / – | – | (0, 0, -9, -11) / – | -0.9 / – | – / – |
| button.bordered.regular | light | 146×37 / 146×37 | – / – | 37 / 37 | 1.32 / 1.359 | (127, 127, 128) / (126, 126, 128) (0.69) | (0, 0, -7, -8) / (0, 0, -8, -10) | -0.9 / -1.9 | – / – |
| button.borderedProminent.mini | light | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.borderedProminent.small | light | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.borderedProminent.regular | light | 225×103 / 228×102 | 50.21 / 49.53 | 37 / 37 | 3.657 / 3.65 | (0, 136, 255) / (0, 136, 255) (0) | (1, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | light | 145×37 / – | – / – | 37 / – | 1.325 / – | – | (0, 0, -76, -96) / – | 0 / – | – / – |
| button.plain.small | light | 145×37 / – | – / – | 37 / – | 1.325 / – | – | (0, 0, -76, -96) / – | 0 / – | – / – |
| button.plain.regular | light | 145×37 / 146×37 | – / – | 37 / 37 | 1.325 / 1.367 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, -76, -96) / (0, 0, -91, -115) | 0 / 0 | – / – |
| button.glass.destructive.mini | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.destructive.small | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.destructive.regular | light | 229×107 / 232×106 | 54.06 / 53.14 | 37 / 37 | 3.665 / 3.655 | (193, 193, 193) / (193, 193, 193) (0.08) | (-78, -89, 23, 26) / (-79, -89, 36, 25) | -2 / -2 | – / – |
| button.glass.disabled.mini | light | 201×88 / – | 44.32 / – | 32 / – | 3.196 / – | – | (-78, -89, 29, 26) / – | -2 / – | 0.874 / – |
| button.glass.disabled.small | light | 201×88 / – | 44.32 / – | 32 / – | 3.196 / – | – | (-78, -89, 29, 26) / – | -2 / – | 0.874 / – |
| button.glass.disabled.regular | light | 229×107 / 232×106 | 54.06 / 53.14 | 36 / 36 | 3.618 / 3.651 | (193, 193, 193) / (193, 193, 193) (0.08) | (-78, -89, 23, 26) / (-79, -89, 36, 25) | -2 / -2 | 0.882 / 0.883 |
| button.glassProminent.disabled.mini | light | 201×88 / – | 44.41 / – | 32 / – | 3.204 / – | – | (-62, -67, 31, 27) / – | -2 / – | 0.391 / – |
| button.glassProminent.disabled.small | light | 201×88 / – | 44.41 / – | 32 / – | 3.204 / – | – | (-62, -67, 31, 27) / – | -2 / – | 0.391 / – |
| button.glassProminent.disabled.regular | light | 229×107 / 232×106 | 54.17 / 53.14 | 36 / 36 | 3.581 / 3.651 | (180, 180, 180) / (193, 193, 193) (3.4) | (-62, -67, 26, 28) / (-79, -89, 36, 25) | -2 / -2 | 0.392 / 0.479 |
| button.glass.large | light | 277×155 / 280×154 | 78.38 / 77.09 | 37 / 37 | 3.658 / 3.665 | (194, 194, 194) / (193, 193, 193) (0.21) | (-78, -88, -9, 22) / (-79, -89, 32, 25) | -2 / -2 | – / – |
| button.glass.extraLarge | light | 277×155 / – | 78.38 / – | 37 / – | 3.658 / – | – | (-78, -88, -9, 22) / – | -2 / – | – / – |
| button.glassProminent.large | light | 277×155 / 280×154 | 77.92 / 76.39 | 37 / 37 | 3.657 / 3.662 | (0, 121, 231) / (1, 126, 239) (2.06) | (1, -14, 20, 31) / (-12, -23, 36, 24) | -2 / -2 | – / – |
| button.glassProminent.extraLarge | light | 277×155 / – | 77.92 / – | 37 / – | 3.657 / – | – | (1, -14, 20, 31) / – | -2 / – | – / – |
| button.bordered.large | light | 146×37 / 145×37 | – / – | 37 / 37 | 1.32 / 1.367 | (127, 127, 128) / (126, 126, 128) (0.69) | (0, 0, -7, -8) / (0, 0, -7, -8) | -0.9 / -1.9 | – / – |
| button.bordered.extraLarge | light | 146×37 / – | – / – | 37 / – | 1.32 / – | – | (0, 0, -7, -8) / – | -0.9 / – | – / – |
| button.borderedProminent.large | light | 273×151 / 276×150 | 74.5 / 73.54 | 37 / 37 | 3.657 / 3.665 | (0, 136, 255) / (0, 136, 255) (0) | (3, 0, 0, 0) / (0, -0, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | light | 273×151 / – | 74.5 / – | 37 / – | 3.657 / – | – | (3, 0, 0, 0) / – | 0 / – | – / – |
| button.plain.large | light | 145×37 / 145×37 | – / – | 37 / 37 | 1.325 / 1.364 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, -76, -96) / (0, 0, -82, -104) | 0 / 0 | – / – |
| button.plain.extraLarge | light | 145×37 / – | – / – | 37 / – | 1.325 / – | – | (0, 0, -76, -96) / – | 0 / – | – / – |
| button.glass.destructive.large | light | 277×155 / 280×154 | 78.38 / 77.09 | 37 / 37 | 3.658 / 3.671 | (194, 194, 194) / (193, 193, 193) (0.21) | (-78, -88, -9, 22) / (-79, -89, 32, 25) | -2 / -2 | – / – |
| button.glass.destructive.extraLarge | light | 277×155 / – | 78.38 / – | 37 / – | 3.658 / – | – | (-78, -88, -9, 22) / – | -2 / – | – / – |
| button.glass.disabled.large | light | 277×155 / 280×154 | 78.38 / 77.09 | 36 / 36 | 3.66 / 3.666 | (194, 194, 194) / (193, 193, 193) (0.21) | (-78, -88, -9, 22) / (-79, -89, 32, 25) | -2 / -2 | 0.93 / 0.93 |
| button.glass.disabled.extraLarge | light | 277×155 / – | 78.38 / – | 36 / – | 3.66 / – | – | (-78, -88, -9, 22) / – | -2 / – | 0.93 / – |
| button.glassProminent.disabled.large | light | 277×155 / 280×154 | 78.46 / 77.09 | 36 / 36 | 3.66 / 3.666 | (181, 181, 181) / (193, 193, 193) (3.26) | (-63, -67, -1, 24) / (-79, -89, 32, 25) | -2 / -2 | 0.401 / 0.493 |
| button.glassProminent.disabled.extraLarge | light | 277×155 / – | 78.46 / – | 36 / – | 3.66 / – | – | (-63, -67, -1, 24) / – | -2 / – | 0.401 / – |
| toggle.switch.off | light | 189×84 / 189×84 | 41.63 / 41.66 | 56 / 56 | 22.28 / 22.329 | (255, 255, 255) / (255, 255, 255) (0) | (-146, -147, -147, -147) / (-148, -148, -148, -148) | 0 / 0 | – / – |
| toggle.switch.on | light | 189×84 / 189×84 | 40.44 / 41.07 | 56 / 56 | 22.28 / 22.326 | (255, 255, 255) / (255, 255, 255) (0) | (-98, -95, -95, -95) / (-95, -95, -95, -95) | 0 / 0 | – / – |
| toggle.switch.disabled | light | 189×84 / 189×84 | 40.76 / 41.27 | 56 / 56 | 22.281 / 22.326 | (192, 192, 192) / (191, 191, 191) (0.26) | (-49, -48, -48, -48) / (-48, -48, -48, -48) | 0 / 0 | 0.502 / 0.498 |
| slider | light | 900×88 / 900×88 | – / – | 72 / 72 | 24.491 / 26.215 | (115, 115, 115) / (116, 116, 116) (0.37) | (6, 6, 6, 6) / (6, 6, 5, 5) | -0.9 / -1 | – / – |
| slider.disabled | light | 900×72 / 899×72 | – / – | 72 / 72 | 27.495 / 28.957 | (122, 122, 122) / (122, 122, 122) (0.01) | (51, 66, 67, 68) / (63, 66, 67, 68) | -1 / -1 | 0.607 / 0.605 |
| picker.segmented | light | 416×84 / 418×84 | – / – | 84 / 84 | 3.215 / 2.892 | (126, 126, 127) / (126, 126, 128) (0.6) | (101, 121, 123, 124) / (118, 125, 125, 125) | -1.9 / -1.9 | – / – |
| picker.segmented.disabled | light | 416×84 / 418×84 | – / – | 84 / 84 | 3.485 / 1.978 | (127, 127, 128) / (126, 126, 128) (0.69) | (52, 61, 62, 62) / (50, 53, 54, 54) | -0.9 / -1.9 | 0.503 / 0.409 |
| picker.menu | light | 240×47 / 241×47 | – / – | 47 / 47 | 1.59 / 1.898 | (128, 128, 128) / (128, 128, 128) (0) | (-7, -10, -10, -10) / (-7, -10, -10, -11) | 0 / 0 | – / – |
| picker.menu.disabled | light | 240×47 / 241×47 | – / – | – / – | – / – | (116, 116, 117) / (115, 115, 116) (0.19) | (-2, -7, -6, -5) / (-2, -7, -5, -6) | 0 / 0 | 0.158 / 0.165 |
| stepper | light | 279×96 / 279×96 | 50.39 / 48.92 | 39 / 39 | 4.666 / 4.68 | (122, 122, 123) / (121, 121, 122) (0.39) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.glass.cjk | light | 279×106 / 283×106 | 53.5 / 53.14 | 47 / 47 | 3.334 / 3.342 | (194, 194, 194) / (193, 193, 193) (0.12) | (-79, -90, 33, 26) / (-79, -89, 36, 25) | -2 / -2 | – / – |
| textfield.roundedBorder | light | 900×102 / 900×102 | 13.31 / 13.91 | 37 / 37 | 3.354 / 3.365 | (255, 255, 255) / (255, 255, 255) (0) | (-51, 0, 0, 0) / (-51, 0, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | light | 900×102 / 900×102 | 13.31 / 13.91 | 37 / 37 | 3.515 / 3.498 | (255, 255, 255) / (255, 255, 255) (0) | (-51, 0, 0, 0) / (-51, 0, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | light | 93×37 / – | – / – | 37 / – | 1.17 / – | – | (-119, -128, -128, -128) / – | 0 / – | – / – |
| textfield.cjk | light | 510×102 / 510×102 | 13.31 / 13.91 | 49 / 49 | 3.241 / 3.226 | (255, 255, 255) / (255, 255, 255) (0) | (-51, 0, 0, 0) / (-51, 0, 0, 0) | 0 / 0 | – / – |
| label.cjk | light | 412×51 / 412×51 | – / – | 51 / 51 | 1.243 / 1.271 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 0, -75) / (0, 0, 0, -75) | 0 / 0 | – / – |
| glass.regular.rect | light | 484×304 / 480×300 | 51.17 / 47.39 | 48 / 48 | 3.512 / 3.524 | (198, 198, 198) / (147, 147, 147) (14.57) | (-85, -95, 30, 22) / (15, 26, 15, 4) | -5 / 0 | – / – |
| glass.clear.rect | light | 484×300 / 480×300 | 47.39 / 47.39 | 39 / 39 | 3.396 / 3.422 | (154, 154, 154) / (147, 147, 147) (2.27) | (101, 101, 72, 30) / (15, 26, 15, 4) | 0 / 0 | – / – |
| glass.regular.capsule | light | 484×136 / 484×136 | 68.62 / 68.02 | 47 / 47 | 3.388 / 3.392 | (194, 194, 194) / (193, 193, 193) (0.2) | (-80, -90, 35, 25) / (-79, -89, 36, 25) | -2 / -2 | – / – |
| glass.clear.capsule | light | 484×132 / 484×136 | 65.37 / 68.02 | 47 / 47 | 3.387 / 3.392 | (154, 154, 154) / (193, 193, 193) (11.07) | (101, 101, 72, 30) / (-79, -89, 36, 25) | 0 / -2 | – / – |
| glass.regular.circle | light | 196×196 / 196×196 | 97.8 / 98.03 | – / – | – / – | (194, 194, 194) / (193, 193, 193) (0.31) | (-77, -87, -38, -13) / (-75, -82, -66, -24) | -1.6 / -1.5 | – / – |
| glass.clear.circle | light | 196×192 / 196×196 | 94.54 / 98.03 | – / – | – / – | (154, 154, 154) / (193, 193, 193) (11.07) | (61, 81, 78, 54) / (-75, -82, -66, -24) | 0 / -1.5 | – / – |
| glass.container.fusion | light | 406×196 / 402×192 | 97.81 / 94.64 | 132 / – | 2.068 / – | (194, 194, 194) / (193, 193, 193) (0.23) | (-75, -86, -49, -18) / (-14, 11, 13, 9) | -0.9 / 0 | – / – |
| form.grouped | light | 1110×549 / 1110×549 | 198.23 / 197.97 | 341 / 341 | 6.685 / 6.678 | (254, 254, 254) / (255, 255, 255) (0.06) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| toolbar.leading | light | 136×136 / 136×136 | 67.65 / 68.03 | 60 / 46 | 4.889 / 6.083 | (193, 193, 193) / (193, 193, 193) (0.04) | (-77, -86, -37, -12) / (-76, -84, -59, -22) | -1.6 / -1.4 | – / – |
| toolbar.trailing | light | 312×136 / 311×136 | 68.62 / 68.28 | 64 / 50 | 4.567 / 4.391 | (194, 194, 194) / (193, 193, 193) (0.19) | (-79, -90, 26, 26) / (-79, -89, 36, 25) | -2 / -2 | – / – |
| searchbar | light | 239×50 / 236×51 | – / – | 50 / 50 | 5.796 / 5.607 | (127, 127, 128) / (126, 126, 128) (0.69) | (0, 0, 0, 0) / (0, 0, 0, 0) | -0.9 / -1.9 | – / – |
| tabbar | light | 1084×190 / 1084×190 | 96.07 / 95.17 | 112 / 98 | 6.59 / 3.639 | (188, 188, 188) / (189, 189, 189) (0.22) | (-74, -84, 41, 31) / (-74, -84, 40, 30) | -2 / -2 | – / – |
| sheet (sheet) | light | 1158×1353 / 1158×1353 | 129.6 / 124.23 | 46 / 48 | 3.298 / 3.399 | (184, 184, 184) / (188, 188, 188) (1.15) | (18, 23, 14, 5) / (19, 25, 17, 7) | -27.5 / -26.6 | – / – |
| alert (alert) | light | 960×456 / 960×456 | 97.95 / 97.4 | 280 / 302 | 3.196 / 3.295 | (179, 179, 179) / (176, 176, 176) (0.74) | (42, 33, 26, 16) / (47, 37, 29, 19) | -27.4 / -26.2 | – / – |
| dialog (dialog) | light | 720×625 / 720×624 | 97.76 / 97.27 | 417 / 416 | 4.856 / 5.924 | (185, 185, 185) / (180, 180, 180) (1.22) | (48, 39, 31, 22) / (53, 44, 36, 27) | -32.2 / -32.7 | – / – |
| menu (menu) | light | 750×753 / 750×753 | 163.85 / 97.21 | 363 / 363 | 3.395 / 3.433 | (203, 203, 203) / (199, 199, 199) (0.96) | (30, 22, 14, 5) / (41, 32, 24, 15) | -31.3 / -31.8 | – / – |
| press.button.glass | light | 277×155 / 280×154 | 78.38 / 77.09 | 37 / 37 | 3.658 / 3.665 | (194, 194, 194) / (193, 193, 193) (0.21) | (-78, -88, -9, 22) / (-79, -89, 32, 25) | -2 / -2 | – / – |
| press.button.glassProminent | light | 277×155 / 280×154 | 77.92 / 76.39 | 37 / 37 | 3.657 / 3.662 | (0, 121, 231) / (1, 126, 239) (2.06) | (1, -14, 20, 31) / (-12, -23, 36, 24) | -2 / -2 | – / – |
| press.toggle.switch | light | 189×84 / 189×84 | 40.44 / 41.09 | 56 / 56 | 22.28 / 22.326 | (255, 255, 255) / (255, 255, 255) (0) | (-98, -95, -95, -95) / (-95, -95, -95, -95) | 0 / 0 | – / – |
| press.slider | light | 900×88 / 900×88 | – / – | 72 / 72 | 24.491 / 26.216 | (115, 115, 115) / (116, 116, 116) (0.37) | (6, 6, 6, 6) / (6, 6, 5, 5) | -0.9 / -1 | – / – |
| press.segmented | light | 416×84 / 418×84 | – / – | 84 / 84 | 3.215 / 2.892 | (126, 126, 127) / (126, 126, 128) (0.6) | (101, 121, 123, 124) / (118, 125, 125, 125) | -1.9 / -1.9 | – / – |
| press.button.glass (press.button.glass) | light | 325×181 / 328×180 | 91.12 / 90.44 | 43 / 43 | 4.114 / 4.246 | (223, 223, 223) / (220, 220, 220) (0.59) | (-112, -102, -10, 15) / (-106, -116, -30, 14) | -2 / -2 | – / – |
| press.button.glassProminent (press.button.glassProminent) | light | 325×181 / 328×180 | 90.66 / 89.84 | 43 / 43 | 4.438 / 4.346 | (84, 176, 255) / (84, 180, 246) (2.63) | (-66, -68, -0, 18) / (-69, -79, 3, 13) | -2 / -2 | – / – |
| press.toggle.switch (press.toggle.switch) | light | 219×145 / 220×143 | 80.41 / 80.18 | 97 / 97 | 9.476 / 11.608 | (59, 202, 95) / (68, 200, 101) (1.05) | (-67, -71, -27, -6) / (-74, -75, -22, -10) | -4.1 / -4.2 | – / – |
| press.slider (drag.slider) | light | 900×142 / 900×138 | – / – | 114 / 78 | 13.629 / 13.204 | (126, 126, 126) / (126, 126, 126) (0.12) | (-11, -35, -28, 7) / (-34, -32, 7, 26) | -1.2 / -1.2 | – / – |
| press.segmented (press.segmented) | light | 416×157 / 418×155 | – / – | 136 / 134 | 3.491 / 2.622 | (124, 124, 125) / (124, 124, 125) (0.61) | (-31, -30, -0, 14) / (-33, -34, 5, 14) | -3.8 / -4 | – / – |

## Sides (flat backdrop): highlight, dark line, colours parting, shadow

Per side, native / web: `hi` the outer 2pt's brightest lift over the face, `line` the outermost point against the backdrop, `tint` blue − red over the outer 2pt less the face's, `chroma` the largest |blue − red| there, `shift` (pt) red's lift centred less blue's, and the shadow outside: deepest level @ how far out (pt), reach (pt).

| slot | theme | side | hi N / W | line N / W | tint N / W | chroma N / W | shift N / W | shadow N / W |
|---|---|---|---|---|---|---|---|---|
| button.glass.regular | dark | top | 41.5 / 41.7 | 26 / 25 | -0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.regular | dark | bottom | 39.6 / 42 | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| button.glass.regular | dark | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.regular | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | dark | top | 35.9 / 34.9 | 20.1 / 20.5 | -3 / -1.7 | 7.7 / 4 | -0.07 / -0.09 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | dark | bottom | 36.1 / 34.9 | 19.9 / 20.5 | -1 / -1.7 | 5.7 / 4 | -0.25 / -0.09 | -2@2.33 r2.33 / -2@3 r3 |
| button.glassProminent.regular | dark | left | 0.2 / 0 | -75.2 / -76 | -77.3 / -77 | 232 / 228 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | dark | right | 0.2 / 0 | -75.2 / -76 | -77.3 / -77 | 232 / 228 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.regular | dark | top | 0.9 / 1.1 | -3.4 / -2.6 | -63.9 / -65.3 | 71.7 / 73.2 | – / – | -2.8@12 r12 / -1.9@11.67 r11.67 |
| button.bordered.regular | dark | bottom | 0.1 / 0 | -4.2 / -3.8 | 11.3 / 11.5 | 27.6 / 28.1 | 0.6 / – | -2.8@11 r11 / -1.9@11 r11 |
| button.bordered.regular | dark | left | 1.6 / 2.3 | -5.9 / -5.9 | -24.5 / -24.5 | 147 / 147 | – / – | -2.8@12 r12 / -1.9@12 r12 |
| button.bordered.regular | dark | right | 0 / -0.4 | -5.9 / -5.9 | 187.2 / 187.8 | 252 / 253 | – / – | -2.8@12 r12 / -1.9@12 r12 |
| button.borderedProminent.regular | dark | top | 0 / 0 | -5.9 / -5.9 | -0.1 / 0 | 0.4 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | dark | bottom | 0 / 0 | -5.9 / -5.9 | -0.1 / 0 | 0.4 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | dark | left | 0.1 / 0.6 | -5.9 / -5.9 | -0.3 / -1.2 | 2 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | dark | right | 0.1 / 0.6 | -5.9 / -5.9 | -0.3 / -1.2 | 2 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.regular | dark | top | -31.4 / -32 | 18.4 / 18.5 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.regular | dark | bottom | 15.5 / 14.1 | 44.7 / 44.8 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.regular | dark | left | 0 / 0 | 53 / 53 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.regular | dark | right | 127 / 127 | 121 / 57 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | dark | top | 41.5 / 41.7 | 26 / 25 | -0.3 / 0 | 1.9 / 0 | 0.02 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | dark | bottom | 39.6 / 42 | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| button.glass.destructive.regular | dark | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | dark | top | 41.5 / 41.7 | 26 / 25 | -0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | dark | bottom | 39.6 / 42 | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| button.glass.disabled.regular | dark | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | dark | top | 40.5 / 41.7 | 30 / 25 | -0.2 / 0 | 1 / 0 | 0.01 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | dark | bottom | 38.6 / 42 | 29 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| button.glassProminent.disabled.regular | dark | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.large | dark | top | 32.8 / 41.7 | 27 / 25 | -0.2 / 0 | 1.2 / 0 | 0.01 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.large | dark | bottom | 30.8 / 42 | 26.1 / 25 | -0 / 0 | 0 / 0 | -0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| button.glass.large | dark | left | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.large | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | dark | top | 29.8 / 34.9 | 21.1 / 20.5 | -5.4 / -1.7 | 22.3 / 4 | -0.37 / -0.09 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | dark | bottom | 29.6 / 34.9 | 20.9 / 20.5 | -3.5 / -1.7 | 20.5 / 4 | -0.52 / -0.09 | -2@2.33 r2.33 / -2@3 r3 |
| button.glassProminent.large | dark | left | 0.2 / 0 | -76.2 / -76 | -77.3 / -77 | 232 / 228 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | dark | right | 0.2 / 0 | -75.2 / -76 | -77.3 / -77 | 232 / 228 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.large | dark | top | 0.9 / 1 | -3.4 / -2.6 | -63.9 / -62.9 | 71.7 / 71 | – / – | -2.8@12 r12 / -1.9@12 r12 |
| button.bordered.large | dark | bottom | 0.1 / -0 | -4.2 / -3.8 | 11.3 / 13.5 | 27.6 / 29.6 | 0.6 / – | -2.8@12 r12 / -1.9@12 r12 |
| button.bordered.large | dark | left | 1.6 / 0 | -5.9 / -5.9 | -24.5 / -3.3 | 147 / 20 | – / – | -2.8@12 r12 / -1.9@12 r12 |
| button.bordered.large | dark | right | 0 / 0 | -5.9 / -5.9 | 187.2 / 187.7 | 252 / 253 | – / – | -2.8@12 r12 / -1.9@12 r12 |
| button.borderedProminent.large | dark | top | 0.6 / 0 | -5.9 / -5.9 | -4.3 / 0 | 25.5 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | dark | bottom | 0.6 / 0 | -5.9 / -5.9 | -4.3 / 0 | 25.5 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | dark | left | 0 / 0.6 | -5.9 / -5.9 | 0 / -1.2 | 0 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | dark | right | 0 / 0.6 | -5.9 / -5.9 | 0 / -1.2 | 0 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.large | dark | top | -31.4 / -30.8 | 18.4 / 18.4 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.large | dark | bottom | 15.5 / 14.8 | 44.7 / 44.8 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.large | dark | left | 0 / 0 | 53 / 117 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.large | dark | right | 127 / 127 | 121 / 121 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | dark | top | 32.7 / 41.7 | 27 / 25 | -0 / 0 | 0.2 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | dark | bottom | 30.8 / 42 | 26.1 / 25 | -0 / 0 | 0 / 0 | -0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| button.glass.destructive.large | dark | left | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | dark | top | 32.8 / 41.7 | 27 / 25 | -0.2 / 0 | 1.2 / 0 | 0.01 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | dark | bottom | 30.8 / 42 | 26.1 / 25 | -0 / 0 | 0 / 0 | -0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| button.glass.disabled.large | dark | left | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | dark | top | 31.7 / 41.7 | 30.9 / 25 | -0 / 0 | 0.2 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | dark | bottom | 29.8 / 42 | 29.9 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| button.glassProminent.disabled.large | dark | left | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.off | dark | top | -56.5 / -56.8 | 32.2 / 31.4 | 1.8 / 3 | 1.8 / 3 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.off | dark | bottom | -56.5 / -56.8 | 32.2 / 31.4 | 1.8 / 3 | 1.8 / 3 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.off | dark | left | -94.8 / -95.6 | 31.2 / 30.2 | 3 / 4.7 | 3 / 5 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.off | dark | right | 0 / 0 | 31.2 / 30.2 | 0 / -0.3 | 0 / 2 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | dark | top | -53 / -52.8 | 38 / 38 | 23.8 / 23.7 | 23.8 / 23.7 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | dark | bottom | -53 / -52.9 | 38 / 38 | 23.8 / 23.8 | 23.8 / 23.8 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | dark | left | 0 / 0 | 37.8 / 35.7 | -0.2 / -0.5 | 1 / 3 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | dark | right | -89 / -89 | 37.8 / 35.7 | 39.8 / 39.5 | 40 / 40 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | dark | top | -26.6 / -26.3 | 19.4 / 18.7 | 11.9 / 11.9 | 11.9 / 11.9 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | dark | bottom | -26.6 / -26.4 | 19.4 / 18.7 | 11.9 / 11.9 | 11.9 / 11.9 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | dark | left | 0 / 0 | 18.9 / 17.7 | 0 / -0.2 | 0 / 1 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | dark | right | -44.6 / -44.3 | 18.9 / 17.7 | 20 / 19.8 | 20 / 20 | – / – | 0@12 r0 / 0@12 r0 |
| slider | dark | top | 0 / 0 | 116.1 / 127 | 0 / 0 | 0 / 0 | – / – | -6.1@1 r7 / -7@1 r5.67 |
| slider | dark | bottom | 0 / 0 | 115.9 / 127 | 0 / 0 | 0 / 0 | – / – | -9@1 r8.67 / -10@1 r7.67 |
| slider | dark | left | 0 / 0 | 42 / 14.4 | 0 / 1.2 | 0 / 7 | – / – | -6@2 r7.33 / -7@1.33 r7 |
| slider | dark | right | 0 / 0 | 42 / 14 | 0 / 0 | 0 / 0 | – / – | -7@1 r7 / -7@1.33 r7 |
| slider.disabled | dark | top | 0 / 0 | 58.3 / 63 | 0 / 0 | 0 / 0 | – / – | -3@1.67 r4.67 / -3@2 r4 |
| slider.disabled | dark | bottom | 0 / 0 | 58.3 / 63 | 0 / 0 | 0 / 0 | – / – | -4.8@1 r6.67 / -5@1.33 r6 |
| slider.disabled | dark | left | 0 / 0 | 21 / 6.9 | 0 / 0.5 | 0 / 3 | – / – | -4@1 r5.33 / -4@1 r4.67 |
| slider.disabled | dark | right | 0 / 0 | 21 / 7 | 0 / 0 | 0 / 0 | – / – | -3@3 r5 / -4@1 r4.67 |
| picker.segmented | dark | top | -3.6 / -3.2 | 12 / 15.6 | -0.5 / -0.6 | 0.9 / 1 | – / – | -2.8@2 r2 / -2.8@2 r2 |
| picker.segmented | dark | bottom | -3.6 / -3.1 | 12 / 15.2 | -0.5 / -0.6 | 0.9 / 1 | – / – | -2.8@2 r2 / -2.8@2 r2 |
| picker.segmented | dark | left | 129.8 / 116.8 | 84.1 / 25.3 | -2 / 0.7 | 3 / 1 | -0 / 0 | -2.8@12 r12 / -2.8@12 r12 |
| picker.segmented | dark | right | 125.3 / 93.7 | 14.1 / 70.1 | -1.8 / 0.8 | 2.8 / 2 | -0 / 0 | -2.8@10.67 r10.67 / -2.8@11 r11 |
| picker.segmented.disabled | dark | left | 65.9 / 46.8 | 42.1 / 8.3 | -1.3 / 0.8 | 2 / 1 | 0 / 0 | -1.9@12 r12 / -2.8@12 r12 |
| picker.segmented.disabled | dark | right | 52.7 / 37.5 | 64 / 26.9 | -0.8 / 0.2 | 1.7 / 0.8 | -0 / 0 | -1.9@11 r11 / -2.8@11 r11 |
| picker.menu | dark | top | -0.2 / -0.3 | -2.8 / -2.9 | 31.2 / 33.1 | 52.7 / 55 | – / – | -0.4@3 r0 / -0.4@3 r0 |
| picker.menu | dark | bottom | -0.1 / -0.1 | -2.1 / -2.2 | 13.1 / 15 | 23.6 / 26.7 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu | dark | left | -0.4 / -0.4 | -5.9 / -5.9 | 193.7 / 193.7 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu | dark | right | 0 / -0.5 | -3.4 / -6.2 | 54.7 / 167.8 | 140 / 231 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu.disabled | dark | left | 32.2 / 32.2 | 16.1 / 16.1 | 2.2 / 2.2 | 3 / 3 | -0 / -0 | 0@12 r0 / 0@12 r0 |
| picker.menu.disabled | dark | right | 18.1 / 30.1 | 4 / 31.2 | 0.3 / 1.3 | 1 / 2 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| stepper | dark | left | 0 / 0 | 124 / 101 | 0 / 0 | 0 / 0 | – / – | 8.1@12 r0 / 8.1@12 r0 |
| stepper | dark | right | 0 / 0 | 31.1 / 99.1 | 0.2 / 0.2 | 1 / 1 | – / – | 8.1@12 r0 / 8.1@12 r0 |
| button.glass.cjk | dark | top | 42 / 41.7 | 26 / 25 | -0.3 / 0 | 2 / 0 | 0.02 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.cjk | dark | bottom | 40 / 42 | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| button.glass.cjk | dark | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.cjk | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | dark | top | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | dark | bottom | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | dark | left | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | dark | right | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | dark | top | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | dark | bottom | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | dark | left | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | dark | right | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.cjk | dark | top | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.cjk | dark | bottom | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.cjk | dark | left | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| textfield.cjk | dark | right | 51 / 51 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| label.cjk | dark | top | 41.6 / 41.4 | 57.4 / 57.4 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| label.cjk | dark | bottom | 15.7 / 15.6 | 37.1 / 37.1 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| label.cjk | dark | left | 58.5 / 58.5 | 127 / 127 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| label.cjk | dark | right | 49.2 / 49.2 | 23 / 52 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.rect | dark | top | 41.1 / 26 | 10.5 / 34 | 0 / 0 | 0 / 0 | 0 / 0 | -1@5 r0 / 0@12 r0 |
| glass.regular.rect | dark | bottom | 40.6 / 24.9 | 10.5 / 33 | 0.2 / 0 | 0.2 / 0 | -0 / 0 | -8@1.67 r12 / 0@12 r0 |
| glass.regular.rect | dark | left | 0 / 26 | -85 / 34 | 0 / 0 | 0 / 0 | – / 0 | -4@2 r7.33 / 0@12 r0 |
| glass.regular.rect | dark | right | 0 / 26 | -85 / 33 | 0 / 0 | 0 / 0 | – / 0 | -4@2 r7.33 / 0@12 r0 |
| glass.clear.rect | dark | top | 94 / 26 | 98 / 34 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | dark | bottom | 94 / 24.9 | 98 / 33 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | dark | left | 0 / 26 | -76 / 34 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | dark | right | 0 / 26 | -76 / 33 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | dark | top | 42 / 41.7 | 26 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | dark | bottom | 40 / 42 | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| glass.regular.capsule | dark | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | dark | top | 94 / 41.7 | 98 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | dark | bottom | 94 / 42 | 98 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -2@3 r3 |
| glass.clear.capsule | dark | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.regular.circle | dark | top | 41 / 41.7 | 26 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.circle | dark | bottom | 39 / 42 | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@2 r2 |
| glass.regular.circle | dark | left | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.regular.circle | dark | right | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.circle | dark | top | 94 / 41.7 | 98 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.circle | dark | bottom | 94 / 42 | 98 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -2@2 r2 |
| glass.clear.circle | dark | left | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.circle | dark | right | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| form.grouped | dark | top | 0 / 0 | -99.9 / -99.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| form.grouped | dark | bottom | 0 / 0 | -99.9 / -99.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| form.grouped | dark | left | 0 / 0 | -99.9 / -99.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| form.grouped | dark | right | 0 / 0 | -99.9 / -99.9 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toolbar.leading | dark | top | 40 / 40.7 | 26 / 25 | -0.3 / 0 | 2 / 0 | 0.02 / 0 | 0@8 r0 / 0@8 r0 |
| toolbar.leading | dark | bottom | 38 / 41 | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@1.33 r1.33 |
| toolbar.leading | dark | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@7.33 r0 / 0@7.33 r0 |
| toolbar.leading | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@7.33 r0 / 0@7.33 r0 |
| toolbar.trailing | dark | top | 42 / 41.7 | 26 / 25 | -0.3 / 0 | 2 / 0 | 0.02 / 0 | 0@8 r0 / 0@8 r0 |
| toolbar.trailing | dark | bottom | 40 / 42 | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| toolbar.trailing | dark | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toolbar.trailing | dark | right | 0 / 0.2 | -76 / -74 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| searchbar | dark | bottom | 20.6 / 18.3 | 27.5 / 24 | 0.8 / 0.5 | 1.6 / 1.1 | 0 / -0 | -1.9@12 r12 / -2.8@12 r12 |
| searchbar | dark | left | 128.9 / 129.8 | 49.1 / 23.2 | -1.8 / -2.5 | 2 / 3 | -0 / 0 | -1.9@12 r12 / -2.8@12 r12 |
| searchbar | dark | right | 65.4 / 66.3 | 63.5 / 59.6 | 4.8 / 3.2 | 5 / 5 | -0 / 0 | -1.9@12 r12 / -2.8@12 r12 |
| tabbar | dark | top | 42 / 41.7 | 26 / 25 | -0.3 / 0 | 2 / 0 | 0.02 / 0 | 0@9 r0 / 0@9 r0 |
| tabbar | dark | bottom | 40 / 42 | 25 / 25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| tabbar | dark | left | 5.5 / 5.2 | -76 / -76 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| tabbar | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| sheet (sheet) | dark | top | 34.2 / 35 | 43.5 / 41.3 | 0.2 / 0 | 0.2 / 0 | -0 / 0 | -3.5@1.33 r11 / -2.7@3.67 r9 |
| sheet (sheet) | dark | bottom | 45.8 / 35.8 | 40.5 / 44.3 | -0.2 / 0 | 1 / 0 | 0.01 / 0 | -7.5@2.67 r8 / -7.7@1 r8 |
| sheet (sheet) | dark | left | 0 / 0 | -51.5 / -48.7 | 0 / 0 | 0 / 0 | – / – | -5.5@1 r7.33 / -4.7@2.67 r7.33 |
| sheet (sheet) | dark | right | 0 / 0.5 | -51.5 / -48.7 | 0 / 0 | 0 / 0 | – / – | -5.5@1 r7.33 / -4.7@2.67 r7.33 |
| alert (alert) | dark | top | 46.3 / 48 | 39.8 / 41.7 | 0 / 0 | 0 / 0 | 0 / 0 | -2.3@4 r9.33 / -2.3@3.67 r9 |
| alert (alert) | dark | bottom | 45.8 / 48.7 | 39.8 / 42.7 | 0 / 0 | 0 / 0 | 0 / 0 | -7.3@1 r12 / -7.3@1 r12 |
| alert (alert) | dark | left | 0 / 0 | -51.3 / -48.3 | 0 / 0 | 0 / 0 | – / – | -4.3@3 r12 / -4.3@2.67 r12 |
| alert (alert) | dark | right | 0 / 0.5 | -51.3 / -48.3 | 0 / 0 | 0 / 0 | – / – | -4.3@3 r12 / -4.3@2.67 r12 |
| dialog (dialog) | dark | top | 43.6 / 44 | 10 / 10.6 | 0 / 0 | 0 / 0 | 0 / 0 | -5@1.67 r12 / -4.4@2.33 r10.67 |
| dialog (dialog) | dark | bottom | 43.2 / 44 | 10 / 11.6 | 0 / 0 | 0 / 0 | 0 / 0 | -13@2.33 r12 / -13.4@1 r12 |
| dialog (dialog) | dark | left | 0.3 / 0 | -88 / -92.4 | -0.2 / 0 | 1 / 0 | – / – | -9@1.33 r12 / -8.4@1.67 r12 |
| dialog (dialog) | dark | right | 0.4 / 0 | -88 / -92.4 | 0 / 0 | 0 / 0 | – / – | -9@1.33 r12 / -8.4@1.67 r12 |
| menu (menu) | dark | top | 44.3 / 44 | 11.6 / 11.7 | 0 / 0 | 0 / 0 | 0 / 0 | -3.7@1.67 r6.67 / -3.3@2.33 r7.67 |
| menu (menu) | dark | bottom | 43.8 / 44 | 11.6 / 12.7 | 0 / 0 | 0 / 0 | 0 / 0 | -11.7@2.33 r12 / -12.3@1 r12 |
| menu (menu) | dark | left | 2 / 0 | -84.8 / -89.5 | -0.2 / 0 | 1 / 0 | – / – | -7.7@1 r12 / -6.4@1.67 r12 |
| menu (menu) | dark | right | 0 / 0.5 | -86.7 / -91.3 | -0.2 / -0.7 | 1 / 2 | – / – | -7.7@1.33 r12 / -7.3@1.67 r12 |
| press.button.glass | dark | top | 32.7 / 41.7 | 27 / 25 | -0 / 0 | 0.2 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.button.glass | dark | bottom | 30.8 / 42 | 26.1 / 25 | -0 / 0 | 0 / 0 | -0 / 0 | -2@2.33 r2.33 / -2@3 r3 |
| press.button.glass | dark | left | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glass | dark | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent | dark | top | 29.8 / 34.9 | 21.1 / 20.5 | -5.4 / -1.7 | 22.3 / 4 | -0.37 / -0.09 | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent | dark | bottom | 29.6 / 34.9 | 20.9 / 20.5 | -3.5 / -1.7 | 20.5 / 4 | -0.52 / -0.09 | -2@2.33 r2.33 / -2@3 r3 |
| press.button.glassProminent | dark | left | 0.2 / 0 | -75.2 / -76 | -77.3 / -77 | 232 / 228 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent | dark | right | 0.2 / 0 | -76.2 / -76 | -77.3 / -77 | 232 / 228 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | dark | top | -55.1 / -53.4 | 38 / 38 | 24.8 / 24 | 24.8 / 24 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | dark | bottom | -55.1 / -53.5 | 38 / 38 | 24.8 / 24 | 24.8 / 24 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | dark | left | 0 / 0 | 32.7 / 24.3 | -2 / -2.3 | 12 / 14 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | dark | right | -87.7 / -89 | 6.2 / 24.3 | 31.3 / 37.7 | 39.5 / 40 | – / – | 0@12 r0 / 0@12 r0 |
| press.slider | dark | top | 0 / 0 | 116.1 / 127 | 0 / 0 | 0 / 0 | – / – | -6.3@1 r6.67 / -7@1 r5.67 |
| press.slider | dark | bottom | 0 / 0 | 115.9 / 127 | 0 / 0 | 0 / 0 | – / – | -9@1 r8.67 / -10@1 r7.67 |
| press.slider | dark | left | 0 / 0 | 42 / 14.4 | 0 / 1.2 | 0 / 7 | – / – | -7@1 r7.33 / -7@1.33 r7 |
| press.slider | dark | right | 0 / 0 | 42 / 14 | 0 / 0 | 0 / 0 | – / – | -7@1 r7 / -7@1.33 r7 |
| press.segmented | dark | top | 0 / 0 | 29.1 / 29.4 | -0 / 0 | 0 / 0 | – / – | -2.8@2 r2 / -2.8@2 r2 |
| press.segmented | dark | bottom | 0 / 0 | 29.1 / 29.4 | -0 / 0 | 0 / 0 | – / – | -2.8@2 r2 / -2.8@2 r2 |
| press.segmented | dark | left | 0 / 0 | 20.3 / 18.3 | -0.2 / -0.3 | 1 / 2 | – / – | -2.8@12 r12 / -2.8@12 r12 |
| press.segmented | dark | right | 0 / 0 | 20.3 / 18.3 | -0.2 / -0.3 | 1 / 2 | – / – | -2.8@12 r12 / -2.8@12 r12 |
| press.button.glass (press.button.glass) | dark | top | 27 / 19.7 | 68.6 / 36 | -0 / 0 | 0.1 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.button.glass (press.button.glass) | dark | bottom | 25.2 / 23.1 | 67.7 / 58.9 | -0 / 0 | 0.1 / 0 | 0 / 0 | -2@2.33 r2.67 / -2@3.67 r3.67 |
| press.button.glass (press.button.glass) | dark | left | -1.3 / -0.8 | -77 / -61 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glass (press.button.glass) | dark | right | -0.5 / -0.8 | -77 / -61 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | dark | top | 23.9 / 18.3 | 6.1 / 55.6 | -21.8 / 4 | 117.3 / 15.9 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | dark | bottom | 22.7 / 18.3 | 4.9 / 55.8 | -20.3 / 4 | 117 / 16 | – / – | -2@2 r2.33 / -2@3.33 r3.33 |
| press.button.glassProminent (press.button.glassProminent) | dark | left | -1.2 / -0.7 | -76.2 / -61 | -59.8 / -66.7 | 186 / 165 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | dark | right | -1.4 / -0.5 | -76.2 / -61 | -60.7 / -66.8 | 187.5 / 165 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | dark | top | 22.9 / 18.1 | -29.6 / -36.5 | 6.2 / 8 | 21.1 / 24.4 | 0.08 / 0.17 | 0@12 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | dark | bottom | 17.1 / 19.6 | -35.1 / -39 | 7.1 / 8.1 | 21.5 / 24.5 | – / 0.17 | -25@5 r12 / -24.7@5.67 r11.67 |
| press.toggle.switch (press.toggle.switch) | dark | left | 3.2 / 5.7 | 6.2 / 13.5 | -8.3 / -3.2 | 36.3 / 24.7 | -0.07 / -0.21 | 0@12 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | dark | right | -3.2 / 1.8 | -68 / -67 | 0.2 / 1.2 | 1 / 2 | – / – | -25@1 r7.67 / -24@1.33 r7 |
| press.slider (drag.slider) | dark | top | 28.5 / 29.8 | -42.3 / -37 | 0.1 / 0 | 0.2 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 |
| press.slider (drag.slider) | dark | bottom | 27 / 29.8 | -41.7 / -37 | 0 / 0 | 0.1 / 0 | 0 / 0 | -25@6 r12 / -25@5.33 r11.33 |
| press.slider (drag.slider) | dark | left | -4.1 / 0 | -72 / -57 | 0 / 0 | 0 / 0 | – / – | -25@1 r8 / -24@2 r7.67 |
| press.slider (drag.slider) | dark | right | -4.7 / 0 | -67 / -57 | 0 / 0 | 0 / 0 | – / – | -25@1.33 r8 / -24@2 r7.67 |
| press.segmented (press.segmented) | dark | top | 25 / 26.4 | -40.9 / -39 | 10.2 / 12.3 | 31.9 / 26 | 0.24 / 0.23 | 0@12 r0 / 0@12 r0 |
| press.segmented (press.segmented) | dark | bottom | 21 / 24.4 | -42.3 / -43 | 12.1 / 12.3 | 36.4 / 28 | 0.36 / 0.23 | -6@7 r11 / -6@6.33 r11.67 |
| press.segmented (press.segmented) | dark | left | -1.1 / -6.3 | -57.9 / -49.9 | 5.8 / 0.3 | 10.7 / 2 | 0.03 / – | -8.8@2.33 r12 / -6.9@1.33 r12 |
| press.segmented (press.segmented) | dark | right | -2.2 / -5.3 | -57.9 / -63.1 | 1.2 / 0.5 | 13.5 / 2 | -0.28 / – | -8.8@2.33 r12 / -6.9@1.33 r12 |
| button.glass.regular | light | top | 32.5 / 33.3 | -24 / -24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.regular | light | bottom | 29.8 / 33.3 | -25 / -25 | 0.2 / 0 | 0.2 / 0 | -0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| button.glass.regular | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.regular | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | light | top | 40 / 35 | -43.1 / -43.1 | -20 / -26.2 | 113.6 / 113.8 | -0.62 / -0.51 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | light | bottom | 39.9 / 35 | -43.2 / -43.1 | -20.7 / -26.2 | 114.9 / 113.8 | -0.61 / -0.51 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| button.glassProminent.regular | light | left | 0 / 0 | -53.9 / -53.7 | -28.8 / -30.2 | 117 / 116 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.regular | light | right | 0 / 0 | -53.9 / -53.7 | -28.8 / -30.2 | 117 / 116 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.regular | light | top | 3.2 / 3.1 | -3 / -3.8 | -64.3 / -65.3 | 72.2 / 73.2 | – / – | -0.9@12 r0 / -1.9@11.67 r11.67 |
| button.bordered.regular | light | bottom | 0.2 / 0.1 | -6.2 / -6.8 | 11.4 / 11.5 | 27.8 / 28.1 | – / – | -0.9@11 r0 / -1.9@11 r11 |
| button.bordered.regular | light | left | 6.8 / 5.9 | -12.3 / -12.3 | -24.7 / -24.5 | 148 / 147 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| button.bordered.regular | light | right | 0 / -0.4 | -12.3 / -12.3 | 188.7 / 187.8 | 254 / 253 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| button.borderedProminent.regular | light | top | 0 / 0 | -12.3 / -12.3 | -0.1 / 0 | 0.4 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | light | bottom | 0 / 0 | -12.3 / -12.3 | -0.1 / 0 | 0.4 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | light | left | 0.1 / 0.6 | -12.3 / -12.3 | -0.3 / -1.2 | 2 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.regular | light | right | 0.1 / 0.6 | -12.3 / -12.3 | -0.3 / -1.2 | 2 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.regular | light | top | 36.6 / 37.2 | -23.4 / -23.4 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.regular | light | bottom | 0.6 / 1.3 | -59.8 / -60.1 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.regular | light | left | 74 / 74 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.regular | light | right | 0 / -2 | -128 / -128 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | light | top | 32.5 / 33.3 | -24 / -24 | -0.1 / 0 | 0.8 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | light | bottom | 29.8 / 33.3 | -25 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| button.glass.destructive.regular | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.regular | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | light | top | 32.5 / 33.3 | -24 / -24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | light | bottom | 29.8 / 33.3 | -25 / -25 | 0.2 / 0 | 0.2 / 0 | -0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| button.glass.disabled.regular | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.regular | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | light | top | 34.7 / 33.3 | -15 / -24 | -0.1 / 0 | 0.8 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | light | bottom | 31.2 / 33.3 | 70 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@2.33 r2.33 / -2@2.33 r2.33 |
| button.glassProminent.disabled.regular | light | left | 0 / 0 | -54 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.regular | light | right | 0 / 0 | -54 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.large | light | top | 24 / 33.3 | -24 / -24 | -0 / 0 | 0.3 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.large | light | bottom | 22 / 33.3 | -25 / -25 | -0 / 0 | 0.1 / 0 | -0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| button.glass.large | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.large | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | light | top | 30.4 / 35 | -43.1 / -43.1 | -23.4 / -26.2 | 134.4 / 113.8 | -0.69 / -0.51 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | light | bottom | 30.2 / 35 | -43.2 / -43.1 | -24 / -26.2 | 135.2 / 113.8 | -0.69 / -0.51 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| button.glassProminent.large | light | left | 0 / 0 | -53.9 / -53.7 | -28.8 / -30.2 | 117 / 116 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.large | light | right | 0 / 0 | -53.9 / -53.7 | -28.8 / -30.2 | 117 / 116 | – / – | 0@12 r0 / 0@12 r0 |
| button.bordered.large | light | top | 3.2 / 3 | -3 / -3.8 | -64.3 / -63 | 72.2 / 71.1 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| button.bordered.large | light | bottom | 0.2 / 0 | -6.2 / -6.8 | 11.4 / 13.5 | 27.8 / 29.5 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| button.bordered.large | light | left | 6.8 / 0.7 | -12.3 / -12.3 | -24.7 / -3.3 | 148 / 20 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| button.bordered.large | light | right | 0 / 0 | -12.3 / -12.3 | 188.7 / 187.7 | 254 / 253 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| button.borderedProminent.large | light | top | 1.2 / 0 | -12.3 / -12.3 | -4.3 / 0 | 25.5 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | light | bottom | 1.2 / 0 | -12.3 / -12.3 | -4.3 / 0 | 25.5 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | light | left | 0 / 0.6 | -12.3 / -12.3 | 0 / -1.2 | 0 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.borderedProminent.large | light | right | 0 / 0.6 | -12.3 / -12.3 | 0 / -1.2 | 0 / 7 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.large | light | top | 36.6 / 36 | -23.4 / -23.4 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.large | light | bottom | 0.6 / 0 | -59.8 / -59.4 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.plain.large | light | left | 74 / 10 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.plain.large | light | right | 0 / 0 | -128 / -128 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | light | top | 24 / 33.3 | -24 / -24 | -0 / 0 | 0.2 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | light | bottom | 22 / 33.3 | -25 / -25 | -0 / 0 | 0.1 / 0 | -0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| button.glass.destructive.large | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.destructive.large | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | light | top | 24 / 33.3 | -24 / -24 | -0 / 0 | 0.3 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | light | bottom | 22 / 33.3 | -25 / -25 | -0 / 0 | 0.1 / 0 | -0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| button.glass.disabled.large | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.disabled.large | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | light | top | 26.7 / 33.3 | 70.8 / -24 | -0 / 0 | 0.2 / 0 | -0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | light | bottom | 23.3 / 33.3 | 70.8 / -25 | -0 / 0 | 0.3 / 0 | -0 / 0 | -2@2.33 r2.33 / -2@2.33 r2.33 |
| button.glassProminent.disabled.large | light | left | 0 / 0 | -54 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glassProminent.disabled.large | light | right | 0 / 0 | -54 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.off | light | top | -87.5 / -87.8 | -19.9 / -20.9 | 1.2 / 1.2 | 1.2 / 1.2 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.off | light | bottom | -87.5 / -87.9 | -19.9 / -20.9 | 1.2 / 1.2 | 1.2 / 1.2 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.off | light | left | -146.9 / -145.9 | -19.9 / -20.9 | 2 / 1.8 | 2 / 2 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.off | light | right | 0 / 1.9 | -19.9 / -20.9 | 0 / -0.2 | 0 / 1 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | light | top | -56.7 / -56.5 | 31.8 / 31.8 | 22 / 22 | 22 / 22 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | light | bottom | -56.7 / -56.6 | 31.8 / 31.8 | 22 / 22 | 22 / 22 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | light | left | 0 / 0 | 31.3 / 29.9 | -0.2 / -0.3 | 1 / 2 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.on | light | right | -95.2 / -95.2 | 31.3 / 29.9 | 36.8 / 36.7 | 37 / 37 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | light | top | -28.5 / -28.2 | 16.2 / 15.5 | 10.7 / 10.7 | 10.7 / 10.7 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | light | bottom | -28.5 / -28.3 | 16.2 / 15.5 | 10.7 / 10.7 | 10.7 / 10.7 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | light | left | 0 / 0 | 15.8 / 14.6 | 0 / -0.2 | 0 / 1 | – / – | 0@12 r0 / 0@12 r0 |
| toggle.switch.disabled | light | right | -47.8 / -47.5 | 15.8 / 14.6 | 18 / 17.8 | 18 / 18 | – / – | 0@12 r0 / 0@12 r0 |
| slider | light | top | 0 / 0 | 116.1 / 127 | 0 / 0 | 0 / 0 | – / – | -6.1@1 r7 / -7@1 r5.67 |
| slider | light | bottom | 0 / 0 | 115.9 / 127 | 0 / 0 | 0 / 0 | – / – | -9@1 r8.67 / -10@1 r7.67 |
| slider | light | left | 0 / 0 | 42 / 14.4 | 0 / 1.2 | 0 / 7 | – / – | -6@2 r7.33 / -7@1.33 r7 |
| slider | light | right | 0 / 0 | 42 / 14 | 0 / 0 | 0 / 0 | – / – | -7@1 r7 / -7@1.33 r7 |
| slider.disabled | light | top | 0 / 0 | 58.3 / 63 | 0 / 0 | 0 / 0 | – / – | -3@1.67 r4.67 / -3@2 r4 |
| slider.disabled | light | bottom | 0 / 0 | 58.3 / 63 | 0 / 0 | 0 / 0 | – / – | -4.8@1 r6.67 / -5@1.33 r6 |
| slider.disabled | light | left | 0 / 0 | 21 / 6.9 | 0 / 0.5 | 0 / 3 | – / – | -4@1 r5.33 / -4@1 r4.67 |
| slider.disabled | light | right | 0 / 0 | 21 / 7 | 0 / 0 | 0 / 0 | – / – | -3@3 r5 / -4@1 r4.67 |
| picker.segmented | light | top | -13.9 / -12.5 | 55.5 / 71.8 | 0.2 / 0.4 | 0.4 / 0.7 | – / – | -1.9@2 r2 / -1.9@2 r2 |
| picker.segmented | light | bottom | -13.9 / -12.4 | 55.5 / 70.1 | 0.2 / 0.4 | 0.4 / 0.7 | – / – | -1.9@2 r2 / -1.9@2 r2 |
| picker.segmented | light | left | 0 / 0 | -128 / -99.9 | -0.8 / 1.8 | 1 / 3 | – / – | -1.9@12 r12 / -1.9@12 r12 |
| picker.segmented | light | right | 4.3 / 19.5 | -128 / -99.9 | -0.7 / 1.3 | 1 / 2.3 | 0 / 0 | -1.9@10.67 r10.67 / -1.9@11 r11 |
| picker.segmented.disabled | light | top | -7 / -5 | 27.9 / 27.3 | 0.2 / -0 | 0.4 / 0 | – / – | -0.9@2 r0 / -1.9@2 r2 |
| picker.segmented.disabled | light | bottom | -7 / -4.9 | 27.9 / 26.6 | 0.2 / -0 | 0.4 / 0 | – / – | -0.9@2 r0 / -1.9@2 r2 |
| picker.segmented.disabled | light | left | 0 / 0 | -64 / -41.1 | -0.8 / 0.7 | 1 / 1 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| picker.segmented.disabled | light | right | 12.7 / 7.7 | -64 / -41.1 | -0.3 / 0.7 | 0.7 / 1.8 | 0 / 0 | -0.9@11 r0 / -1.9@11 r11 |
| picker.menu | light | top | -0.3 / -0.4 | -5.9 / -6 | 31.2 / 33.1 | 52.7 / 55 | – / – | -0.9@2.67 r0 / -0.9@3 r0 |
| picker.menu | light | bottom | -0.1 / -0.2 | -4.5 / -4.6 | 13.1 / 15 | 23.6 / 26.7 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu | light | left | -1.1 / -0.4 | -12.3 / -12.3 | 193.7 / 193.7 | 255 / 255 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu | light | right | 0 / -0.5 | -7 / -12.6 | 54.7 / 167.8 | 140 / 231 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu.disabled | light | left | -1 / -2 | -19.9 / -20.9 | 1.5 / 1.5 | 2 / 2 | – / – | 0@12 r0 / 0@12 r0 |
| picker.menu.disabled | light | right | 0 / 0 | -19.9 / -20.9 | 1.5 / 1.5 | 2 / 2 | – / – | -10.9@9 r9.33 / 0@12 r0 |
| stepper | light | left | 3 / 26 | -128 / -128 | 0 / 0 | 0 / 0 | – / 0 | -5.9@12 r12 / -6.9@12 r12 |
| stepper | light | right | 99 / 28 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | -5.9@12 r12 / -6.9@12 r12 |
| button.glass.cjk | light | top | 33.2 / 33.3 | -24 / -24 | -0.2 / 0 | 1 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| button.glass.cjk | light | bottom | 30.3 / 33.3 | -25 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| button.glass.cjk | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| button.glass.cjk | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | light | top | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | light | bottom | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | light | left | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder | light | right | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | light | top | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | light | bottom | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | light | left | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.roundedBorder.placeholder | light | right | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.cjk | light | top | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.cjk | light | bottom | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.cjk | light | left | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| textfield.cjk | light | right | 0 / 0 | 76 / 76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| label.cjk | light | top | -6.7 / -6.6 | -79.6 / -79.6 | 0 / 0 | 0 / 0 | – / – | -11.7@2 r3.67 / -11.9@2 r3.67 |
| label.cjk | light | bottom | 7.2 / 7.4 | -57.6 / -57.8 | 0 / 0 | 0 / 0 | 0 / 0 | -16.7@2.33 r3.33 / -16.7@2.33 r3.33 |
| label.cjk | light | left | 69 / 69 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| label.cjk | light | right | 78.5 / 78.5 | -128 / -128 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.rect | light | top | 30.9 / 26 | -25 / 34 | 0 / 0 | 0 / 0 | 0 / 0 | -1@3 r0 / 0@12 r0 |
| glass.regular.rect | light | bottom | 28.4 / 24.9 | -29 / 33 | 0 / 0 | 0 / 0 | 0 / 0 | -5@3.67 r12 / 0@12 r0 |
| glass.regular.rect | light | left | 0 / 26 | -79 / 34 | 0 / 0 | 0 / 0 | – / 0 | -3@2 r5.67 / 0@12 r0 |
| glass.regular.rect | light | right | 0 / 26 | -79 / 33 | 0 / 0 | 0 / 0 | – / 0 | -3@2 r5.67 / 0@12 r0 |
| glass.clear.rect | light | top | 94 / 26 | 98 / 34 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | light | bottom | 94 / 24.9 | 98 / 33 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | light | left | 0 / 26 | -76 / 34 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.rect | light | right | 0 / 26 | -76 / 33 | 0 / 0 | 0 / 0 | – / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | light | top | 33.2 / 33.3 | -24 / -24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | light | bottom | 30.3 / 33.3 | -25 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| glass.regular.capsule | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.regular.capsule | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | light | top | 94 / 33.3 | 98 / -24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | light | bottom | 94 / 33.3 | 98 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -2@2.33 r2.33 |
| glass.clear.capsule | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.capsule | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.regular.circle | light | top | 31.2 / 33.3 | -23 / -24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.regular.circle | light | bottom | 29.3 / 33.3 | -25 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@1.67 r1.67 / -2@1.33 r1.33 |
| glass.regular.circle | light | left | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.regular.circle | light | right | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.circle | light | top | 94 / 33.3 | 98 / -24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| glass.clear.circle | light | bottom | 94 / 33.3 | 98 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / -2@1.33 r1.33 |
| glass.clear.circle | light | left | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.clear.circle | light | right | 0 / 0 | -77 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.container.fusion | light | left | 0 / 0 | -76 / 65 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| glass.container.fusion | light | right | 0 / 0 | -76 / 65 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| form.grouped | light | top | 0 / 0 | 127 / 127 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| form.grouped | light | bottom | 0 / 0 | 127 / 127 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| form.grouped | light | left | 0 / 0 | 127 / 127 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| form.grouped | light | right | 0 / 0 | 127 / 127 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toolbar.leading | light | top | 30.2 / 33.3 | -23 / -24 | -0.2 / 0 | 1 / 0 | 0 / 0 | 0@7.33 r0 / 0@7.33 r0 |
| toolbar.leading | light | bottom | 29.3 / 33.3 | -25 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@1.67 r1.67 / -1@7.33 r0 |
| toolbar.leading | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@7.33 r0 / 0@7.33 r0 |
| toolbar.leading | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@7.33 r0 / 0@7.33 r0 |
| toolbar.trailing | light | top | 33.2 / 33.3 | -24 / -24 | -0.2 / 0 | 1 / 0 | 0 / 0 | 0@7.33 r0 / 0@7.33 r0 |
| toolbar.trailing | light | bottom | 30.3 / 33.3 | -25 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| toolbar.trailing | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| toolbar.trailing | light | right | 0 / 0 | -76 / -49 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| searchbar | light | bottom | -0.4 / 0.6 | -28.1 / -27.3 | 0.5 / 0.4 | 1 / 0.8 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| searchbar | light | left | -50 / -26 | -128 / -128 | -0.8 / -1.7 | 1 / 2 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| searchbar | light | right | -29.9 / 0 | -40.7 / -41.6 | 3 / 2.2 | 4 / 3 | – / – | -0.9@12 r0 / -1.9@12 r12 |
| tabbar | light | top | 33.2 / 33.3 | -24 / -24 | 0 / 0 | 0 / 0 | 0 / 0 | 0@8.33 r0 / 0@8.33 r0 |
| tabbar | light | bottom | 30.3 / 33.3 | -25 / -25 | 0 / 0 | 0 / 0 | 0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| tabbar | light | left | 4 / 3.2 | -76 / -76 | 0 / 0 | 0 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| tabbar | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| sheet (sheet) | light | top | 24.2 / 23.3 | -23.5 / -23.6 | 0 / 0 | 0 / 0 | 0 / 0 | -3.5@1.33 r10.67 / -3.6@1.67 r11.33 |
| sheet (sheet) | light | bottom | 23.8 / 23.3 | -27.5 / -26.6 | 0 / 0 | 0 / 0 | 0 / 0 | -7.5@2.33 r7.33 / -7.6@3.67 r7.67 |
| sheet (sheet) | light | left | 0.5 / 0 | -70.5 / -66.6 | 0 / 0 | 0 / 0 | – / – | -5.5@1.33 r7.33 / -5.6@2.33 r7.33 |
| sheet (sheet) | light | right | 0.5 / 0 | -70.5 / -66.6 | 0.2 / 0 | 0.2 / 0 | – / – | -5.5@1.33 r7.33 / -5.6@2.33 r7.33 |
| alert (alert) | light | top | 32.1 / 33.3 | -23.3 / -23.2 | 0 / 0 | 0 / 0 | 0 / 0 | -2.3@3.33 r8.67 / -3.2@1.67 r11.33 |
| alert (alert) | light | bottom | 30.2 / 32.8 | -27.3 / -26.2 | 0 / 0 | 0 / 0 | 0 / 0 | -6.3@4.33 r12 / -7.2@3.67 r12 |
| alert (alert) | light | left | 0 / 0 | -69.3 / -66.2 | 0 / 0 | 0 / 0 | – / – | -4.3@3.33 r12 / -5.2@2.33 r12 |
| alert (alert) | light | right | 0 / 0 | -69.3 / -66.2 | 0 / 0 | 0 / 0 | – / – | -4.3@3.33 r12 / -5.2@2.33 r12 |
| dialog (dialog) | light | top | 31.6 / 31.3 | -26.7 / -28.7 | 0 / 0 | 0 / 0 | 0 / 0 | -2.7@4 r8 / -3.7@1.67 r9 |
| dialog (dialog) | light | bottom | 29.1 / 31.3 | -31.7 / -32.7 | 0 / 0 | 0 / 0 | 0 / 0 | -8.7@2.33 r12 / -8.7@3.33 r12 |
| dialog (dialog) | light | left | 0.1 / 0 | -80.7 / -82.7 | 0.2 / 0 | 0.2 / 0 | – / – | -5.7@2.67 r12 / -6.7@1 r12 |
| dialog (dialog) | light | right | 0.1 / 0 | -80.7 / -82.7 | 0.2 / 0 | 0.2 / 0 | – / – | -5.7@2.67 r12 / -6.7@1 r12 |
| menu (menu) | light | top | 32.2 / 31.3 | -25.8 / -27.8 | -0.3 / 0 | 2 / 0 | 0.01 / 0 | -1.8@4 r4 / -2.8@1.67 r5 |
| menu (menu) | light | bottom | 29.3 / 31.3 | -30.8 / -31.8 | 0 / 0 | 0 / 0 | 0 / 0 | -7.8@2.33 r12 / -7.8@3.33 r12 |
| menu (menu) | light | left | 0 / 0 | -78.9 / -80.9 | -0.5 / 0.3 | 1 / 1 | – / – | -4.8@2.33 r12 / -4.9@1 r11.33 |
| menu (menu) | light | right | 0.8 / 1.4 | -79.8 / -81.8 | -0.5 / -1 | 0.8 / 2 | – / – | -4.8@2.67 r12 / -5.8@1 r12 |
| press.button.glass | light | top | 24 / 33.3 | -24 / -24 | -0 / 0 | 0.2 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.button.glass | light | bottom | 21.9 / 33.3 | -25 / -25 | -0 / 0 | 0.2 / 0 | -0 / 0 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| press.button.glass | light | left | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glass | light | right | 0 / 0 | -76 / -76 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent | light | top | 30.4 / 35 | -43.1 / -43.1 | -23.4 / -26.2 | 134.4 / 113.8 | -0.69 / -0.51 | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent | light | bottom | 30.2 / 35 | -43.2 / -43.1 | -24 / -26.2 | 135.2 / 113.8 | -0.69 / -0.51 | -2@1.67 r1.67 / -2@2.33 r2.33 |
| press.button.glassProminent | light | left | 0 / 0 | -53.9 / -53.7 | -28.8 / -30.2 | 117 / 116 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent | light | right | 0 / 0 | -53.9 / -53.7 | -28.8 / -30.2 | 117 / 116 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | light | top | -57.3 / -57.1 | 31.8 / 31.8 | 22.3 / 22.2 | 22.3 / 22.2 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | light | bottom | -57.3 / -57.2 | 31.8 / 31.8 | 22.3 / 22.2 | 22.3 / 22.2 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | light | left | 0 / 0 | 17.4 / 20.4 | -1.8 / -2.2 | 11 / 13 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.toggle.switch | light | right | -95.2 / -95.2 | 17.1 / 20.4 | 35.2 / 34.8 | 37 / 37 | – / – | 0@12 r0 / 0@12 r0 |
| press.slider | light | top | 0 / 0 | 116.1 / 127 | 0 / 0 | 0 / 0 | – / – | -6.3@1 r6.67 / -7@1 r5.67 |
| press.slider | light | bottom | 0 / 0 | 115.9 / 127 | 0 / 0 | 0 / 0 | – / – | -9@1 r8.67 / -10@1 r7.67 |
| press.slider | light | left | 0 / 0 | 42 / 14.4 | 0 / 1.2 | 0 / 7 | – / – | -7@1 r7.33 / -7@1.33 r7 |
| press.slider | light | right | 0 / 0 | 42 / 14 | 0 / 0 | 0 / 0 | – / – | -7@1 r7 / -7@1.33 r7 |
| press.segmented | light | top | 0 / 0 | 121.8 / 127 | 0 / 0 | 0.1 / 0 | – / – | -1.9@2 r2 / -1.9@2 r2 |
| press.segmented | light | bottom | 0 / 0 | 121.8 / 127 | 0 / 0 | 0.1 / 0 | – / – | -1.9@2 r2 / -1.9@2 r2 |
| press.segmented | light | left | 0 / 0 | 9.1 / 81.1 | 0.2 / 0.2 | 1 / 1 | – / – | -1.9@12 r12 / -1.9@12 r12 |
| press.segmented | light | right | 0 / 0 | 9.1 / 81.1 | 0.3 / 0.2 | 1 / 1 | – / – | -1.9@12 r12 / -1.9@12 r12 |
| press.button.glass (press.button.glass) | light | top | 21.7 / 14.4 | -17.7 / -24 | -0 / 0 | 0.2 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.button.glass (press.button.glass) | light | bottom | 19.5 / 16.4 | -18.9 / -25 | -0 / 0 | 0.1 / 0 | 0 / 0 | -2@1.67 r2 / -2@2.67 r2.67 |
| press.button.glass (press.button.glass) | light | left | -0.8 / 0.2 | -76 / -61 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glass (press.button.glass) | light | right | -0.8 / 0.2 | -76 / -61 | 0 / 0 | 0 / 0 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | light | top | 23.9 / 15.8 | -35.4 / -43.1 | 0.1 / 1.8 | 39.7 / 42.6 | – / 0.14 | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | light | bottom | 22.9 / 15.8 | -35.8 / -43.1 | 0.2 / 1.8 | 38.9 / 42.6 | – / 0.13 | -2@1.67 r2 / -2@2.67 r2.67 |
| press.button.glassProminent (press.button.glassProminent) | light | left | -1.8 / -0.6 | -53.9 / -54.5 | -14.3 / -10.7 | 80.5 / 69.5 | – / – | 0@12 r0 / 0@12 r0 |
| press.button.glassProminent (press.button.glassProminent) | light | right | -0.8 / -0.5 | -53.9 / -54.5 | -15.5 / -10.3 | 82.2 / 69.3 | – / – | 0@12 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | light | top | 20.3 / 18.1 | -29.6 / -36.5 | 5.8 / 8 | 19.7 / 24.4 | 0.05 / 0.17 | 0@12 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | light | bottom | 17.9 / 18.6 | -31.7 / -37 | 6.8 / 8.1 | 20.6 / 24.5 | – / 0.16 | -9.3@5.33 r11.67 / -9@4.67 r10.67 |
| press.toggle.switch (press.toggle.switch) | light | left | 1.3 / 2.1 | 12.7 / 10.8 | -2.7 / -3.8 | 16.7 / 23.7 | -0.14 / -0.12 | 0@12 r0 / 0@12 r0 |
| press.toggle.switch (press.toggle.switch) | light | right | 3.7 / -0.5 | -56 / -58 | 0.2 / 1.2 | 1 / 2 | 0 / – | -9@1.67 r6.33 / -9@1.67 r6 |
| press.slider (drag.slider) | light | top | 26.3 / 29.8 | -42.4 / -37 | -0 / 0 | 0.1 / 0 | 0 / 0 | 0@12 r0 / 0@12 r0 |
| press.slider (drag.slider) | light | bottom | 28.1 / 29.8 | -39.2 / -37 | 0.1 / 0 | 0.2 / 0 | -0 / 0 | -9.9@5.33 r11.33 / -9@6 r10.33 |
| press.slider (drag.slider) | light | left | 4 / 5.5 | -61 / -56 | 0 / 0 | 0 / 0 | 0 / 0 | -9@1.67 r6.33 / -9@2.33 r6.67 |
| press.slider (drag.slider) | light | right | 2.7 / 5.5 | -61 / -56 | 0 / 0 | 0 / 0 | 0 / 0 | -9@1.67 r6.33 / -9@2.33 r6.67 |
| press.segmented (press.segmented) | light | top | 25 / 26.4 | -40.9 / -39 | 10.2 / 12.3 | 31.9 / 26 | 0.24 / 0.23 | 0@12 r0 / 0@12 r0 |
| press.segmented (press.segmented) | light | bottom | 21 / 24.4 | -42.3 / -43 | 12.1 / 12.3 | 36.4 / 28 | 0.36 / 0.23 | -6@7 r11 / -6@6.33 r11.67 |
| press.segmented (press.segmented) | light | left | -1.1 / -6.3 | -56.9 / -48.9 | 6.3 / 0.2 | 11.7 / 2 | 0.03 / – | -7.9@2.33 r12 / -5.9@1.33 r12 |
| press.segmented (press.segmented) | light | right | -2 / -5.3 | -56.9 / -62.9 | 1 / 0.5 | 12 / 2 | -0.26 / – | -7.9@2.33 r12 / -5.9@1.33 r12 |
