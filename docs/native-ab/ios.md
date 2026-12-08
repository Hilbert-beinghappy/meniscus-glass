# iOS native A/B

iOS 27.2, meniscus-native-ab, scale 3 (lengths in pixels, tolerances a point's worth); system accent sRGB dark (0, 145, 255), light (0, 136, 255). Native − web; severity is |delta| over the tolerance below. Colour (body ΔE2000) is read over the flat backdrop only.

Noise floor: native capture vs backdrop where no control lies, after converting from the display profile to sRGB: max 0, p99 0 levels; web max 0.

Tolerances: width 3, height 3, radius 3, ink.height 1.5, ink.width 6, ink.left 3, ink.baseline 1.5, ink.stroke 0.45, ink.colour 3, body.deltaE 2, edge.top.outline 6, edge.top.rim 4, edge.bottom.outline 6, edge.bottom.rim 4, shadow.depth 2, shadow.reach 6, opacity 0.05, scrim 3.

## Ranked (worst theme and backdrop per slot and metric)

| # | slot | metric | native | web | native − web | severity | where |
|---|---|---|---|---|---|---|---|
| 1 | glass.clear.capsule | edge.top.rim | 101 | -88 | 189 | 47.25 | light/flat |
| 2 | glass.clear.capsule | edge.bottom.rim | 101 | -88 | 189 | 47.25 | light/flat |
| 3 | glass.clear.circle | edge.bottom.rim | 81.2 | -85.5 | 166.7 | 41.67 | light/flat |
| 4 | glass.clear.circle | edge.top.rim | 81.2 | -85.1 | 166.3 | 41.58 | light/flat |
| 5 | menu | radius | 177.21 | 80.3 | 96.91 | 32.3 | light/picture/menu |
| 6 | glass.clear.capsule | edge.bottom.outline | 101 | -88 | 189 | 31.5 | light/flat |
| 7 | glass.clear.capsule | edge.top.outline | 101 | -88 | 189 | 31.5 | light/flat |
| 8 | glass.regular.rect | edge.bottom.rim | -99.3 | 25 | -124.3 | 31.07 | light/flat |
| 9 | glass.regular.rect | edge.top.rim | -95.2 | 26 | -121.2 | 30.3 | light/flat |
| 10 | glass.container.fusion | edge.top.rim | -86.5 | 9.2 | -95.7 | 23.93 | light/flat |
| 11 | glass.container.fusion | edge.bottom.rim | -86.5 | 9.2 | -95.7 | 23.93 | light/flat |
| 12 | glass.clear.circle | edge.bottom.outline | 61.1 | -82.3 | 143.4 | 23.9 | light/flat |
| 13 | glass.clear.circle | edge.top.outline | 61.1 | -80.1 | 141.2 | 23.53 | light/flat |
| 14 | button.bordered.large | ink.height | 37 | 68 | -31 | 20.67 | dark/picture |
| 15 | button.bordered.large | ink.baseline | 19.5 | 50 | -30.5 | 20.33 | dark/picture |
| 16 | button.glassProminent.disabled.regular | edge.top.rim | 25.1 | -54.2 | 79.3 | 19.82 | light/picture |
| 17 | button.glassProminent.disabled.large | edge.top.rim | 21.3 | -54.7 | 76 | 19 | light/picture |
| 18 | glass.clear.rect | edge.bottom.rim | 101 | 25 | 76 | 19 | dark/flat |
| 19 | glass.clear.rect | edge.top.rim | 101 | 26 | 75 | 18.75 | dark/flat |
| 20 | button.glass.destructive.regular | ink.colour | (0, 0, 0) | (255, 56, 60) | 51.91 | 17.3 | light/flat |
| 21 | button.glass.destructive.large | ink.colour | (0, 0, 0) | (255, 56, 60) | 51.91 | 17.3 | light/flat |
| 22 | glass.regular.rect | edge.bottom.outline | -89 | 14 | -103 | 17.17 | light/flat |
| 23 | button.glass.cjk | ink.height | 47 | 72 | -25 | 16.67 | light/flat |
| 24 | glass.regular.rect | edge.top.outline | -84.9 | 15 | -99.9 | 16.65 | light/flat |
| 25 | button.borderedProminent.large | edge.top.rim | 3.6 | 64 | -60.4 | 15.1 | light/picture |
| 26 | button.borderedProminent.large | edge.bottom.rim | 3.2 | 62.3 | -59.1 | 14.78 | light/picture |
| 27 | glass.clear.rect | edge.bottom.outline | 101 | 14 | 87 | 14.5 | dark/flat |
| 28 | glass.clear.rect | edge.top.outline | 101 | 15 | 86 | 14.33 | dark/flat |
| 29 | press.button.glassProminent | edge.top.rim | 29.3 | 82.8 | -53.5 | 13.38 | light/picture |
| 30 | glass.container.fusion | edge.bottom.outline | -76.8 | 3.2 | -80 | 13.33 | light/flat |
| 31 | glass.container.fusion | edge.top.outline | -75.1 | 3 | -78.1 | 13.02 | light/flat |
| 32 | glass.regular.rect | height | 339 | 300 | 39 | 13 | dark/picture |
| 33 | press.button.glassProminent | edge.bottom.rim | 28.5 | 79.2 | -50.7 | 12.68 | light/picture |
| 34 | button.glassProminent.large | edge.top.rim | 29.2 | 79.8 | -50.6 | 12.65 | light/picture |
| 35 | press.slider | height | 104 | 68 | 36 | 12 | light/picture |
| 36 | button.glassProminent.large | edge.bottom.rim | 28.9 | 76.5 | -47.6 | 11.9 | light/picture |
| 37 | slider | height | 104 | 69 | 35 | 11.67 | dark/picture |
| 38 | button.borderedProminent.regular | edge.top.rim | 0 | 45 | -45 | 11.25 | light/picture |
| 39 | stepper | body.deltaE | (122, 122, 123) | (192, 192, 192) | 21.97 | 10.98 | light/flat |
| 40 | toolbar.leading | edge.bottom.outline | 38.9 | -26.6 | 65.5 | 10.92 | dark/picture |
| 41 | toolbar.leading | edge.top.outline | 39.2 | -24.9 | 64.1 | 10.68 | dark/picture |
| 42 | toolbar.trailing | width | 312 | 280 | 32 | 10.67 | dark/flat |
| 43 | press.button.glass | edge.bottom.outline | 12 | -50.2 | 62.2 | 10.37 | dark/picture/press.button.glass |
| 44 | button.glassProminent.regular | edge.top.rim | 34.4 | 74.7 | -40.3 | 10.07 | light/picture |
| 45 | press.slider [drag.slider] | height | 142 | 114 | 28 | 9.33 | light/flat/drag.slider |
| 46 | button.glassProminent.regular | edge.bottom.rim | 32.5 | 69.7 | -37.2 | 9.3 | light/picture |
| 47 | glass.regular.rect | radius | 76.05 | 48.16 | 27.89 | 9.3 | dark/picture |
| 48 | toolbar.leading | edge.top.rim | 32.6 | -3.8 | 36.4 | 9.1 | dark/picture |
| 49 | glass.regular.rect | width | 506 | 480 | 26 | 8.67 | dark/picture |
| 50 | glass.container.fusion | body.deltaE | (194, 194, 194) | (137, 137, 137) | 16.94 | 8.47 | light/flat |
| 51 | toolbar.leading | edge.bottom.rim | 29.5 | -4.3 | 33.8 | 8.45 | dark/picture |
| 52 | glass.regular.circle | edge.top.outline | 31.1 | -18.7 | 49.8 | 8.3 | dark/picture |
| 53 | button.glassProminent.disabled.large | edge.top.outline | -5 | -53.9 | 48.9 | 8.15 | light/picture |
| 54 | glass.regular.rect | ink.baseline | 16 | 28 | -12 | 8 | light/picture |
| 55 | tabbar | height | 186 | 210 | -24 | 8 | dark/flat |
| 56 | button.glassProminent.disabled.regular | edge.top.outline | -6.3 | -54.2 | 47.9 | 7.98 | light/picture |
| 57 | button.glassProminent.disabled.regular | edge.bottom.outline | -6.4 | -53.5 | 47.1 | 7.85 | light/picture |
| 58 | button.glassProminent.disabled.large | edge.bottom.rim | -21.6 | -52.9 | 31.3 | 7.83 | light/picture |
| 59 | button.glassProminent.disabled.large | edge.bottom.outline | -5.3 | -51.2 | 45.9 | 7.65 | light/picture |
| 60 | press.button.glassProminent | edge.bottom.outline | 20.7 | -24.4 | 45.1 | 7.52 | dark/picture/press.button.glassProminent |
| 61 | glass.regular.circle | edge.bottom.outline | 31.5 | -13.4 | 44.9 | 7.48 | dark/picture |
| 62 | stepper | radius | 68.8 | 46.59 | 22.21 | 7.4 | dark/picture |
| 63 | button.plain.regular | edge.top.rim | -137.5 | -166.9 | 29.4 | 7.35 | light/picture |
| 64 | slider | width | 874 | 896 | -22 | 7.33 | dark/picture |
| 65 | slider.disabled | height | 87 | 65 | 22 | 7.33 | light/picture |
| 66 | button.glass.cjk | ink.baseline | 25 | 36 | -11 | 7.33 | light/flat |
| 67 | button.borderedProminent.regular | edge.bottom.outline | 0.7 | 44.5 | -43.8 | 7.3 | light/picture |
| 68 | button.glassProminent.large | edge.top.outline | 43.5 | -0.3 | 43.8 | 7.3 | dark/picture |
| 69 | glass.regular.rect | body.deltaE | (198, 198, 198) | (147, 147, 147) | 14.57 | 7.29 | light/flat |
| 70 | press.button.glassProminent | edge.top.outline | 43 | -0.3 | 43.3 | 7.22 | dark/picture |
| 71 | button.glassProminent.large | edge.bottom.outline | 42.3 | 0.3 | 42 | 7 | dark/picture |
| 72 | button.borderedProminent.large | edge.top.outline | 22.9 | 64.8 | -41.9 | 6.98 | light/picture |
| 73 | button.borderedProminent.large | edge.bottom.outline | 22.3 | 63.8 | -41.5 | 6.92 | light/picture |
| 74 | button.glassProminent.disabled.regular | edge.bottom.rim | -26.1 | -53.6 | 27.5 | 6.88 | light/picture |
| 75 | picker.segmented.disabled | opacity | 0.603 | 0.944 | -0.341 | 6.82 | dark/picture |
| 76 | button.borderedProminent.regular | edge.top.outline | 4.9 | 45.3 | -40.4 | 6.73 | light/picture |
| 77 | dialog | shadow.depth | -42.9 | -55.8 | 12.9 | 6.45 | light/picture/dialog |
| 78 | button.glassProminent.regular | edge.top.outline | 37.5 | 0 | 37.5 | 6.25 | dark/picture |
| 79 | button.glassProminent.regular | edge.bottom.outline | 36.2 | 0 | 36.2 | 6.03 | dark/picture |
| 80 | press.button.glass | edge.top.rim | -35.4 | -58.3 | 22.9 | 5.72 | light/picture/press.button.glass |
| 81 | button.glass.regular | edge.top.outline | -20.5 | -54.1 | 33.6 | 5.6 | light/picture |
| 82 | tabbar | edge.top.rim | -29 | -51.3 | 22.3 | 5.58 | light/picture |
| 83 | toolbar.trailing | edge.top.outline | -21.3 | -54.2 | 32.9 | 5.48 | light/picture |
| 84 | tabbar | edge.top.outline | -18.7 | -51.3 | 32.6 | 5.43 | light/picture |
| 85 | press.button.glass | edge.top.outline | -19.8 | -52.3 | 32.5 | 5.42 | light/picture |
| 86 | glass.clear.capsule | body.deltaE | (154, 154, 154) | (192, 192, 192) | 10.81 | 5.41 | light/flat |
| 87 | glass.clear.circle | body.deltaE | (154, 154, 154) | (192, 192, 192) | 10.81 | 5.41 | light/flat |
| 88 | toolbar.trailing | edge.top.rim | -32.7 | -54.2 | 21.5 | 5.38 | light/picture |
| 89 | button.glass.disabled.regular | edge.top.outline | -25.9 | -57.8 | 31.9 | 5.32 | light/picture |
| 90 | button.glass.large | edge.bottom.rim | -34.4 | -55.6 | 21.2 | 5.3 | light/picture |
| 91 | button.glass.disabled.large | edge.top.rim | -33.9 | -55.1 | 21.2 | 5.3 | light/picture |
| 92 | button.glass.regular | edge.top.rim | -33.4 | -54.3 | 20.9 | 5.22 | light/picture |
| 93 | button.glass.destructive.large | edge.top.outline | -29.2 | -60.1 | 30.9 | 5.15 | light/picture |
| 94 | sheet | shadow.depth | -49.5 | -59.6 | 10.1 | 5.05 | light/picture/sheet |
| 95 | button.glass.disabled.large | edge.bottom.rim | -32.8 | -52.9 | 20.1 | 5.03 | light/picture |
| 96 | button.glass.disabled.regular | edge.bottom.outline | -24.1 | -53.9 | 29.8 | 4.97 | light/picture |
| 97 | button.glass.destructive.large | edge.bottom.outline | -24.9 | -54.6 | 29.7 | 4.95 | light/picture |
| 98 | toolbar.trailing | edge.bottom.outline | -25.2 | -54.9 | 29.7 | 4.95 | light/picture |
| 99 | tabbar | edge.bottom.outline | -20.3 | -50 | 29.7 | 4.95 | light/picture |
| 100 | button.glass.large | edge.bottom.outline | -24.4 | -53.9 | 29.5 | 4.92 | light/picture |
| 101 | button.glass.disabled.large | edge.top.outline | -24.9 | -54.2 | 29.3 | 4.88 | light/picture |
| 102 | tabbar | edge.bottom.rim | -30.7 | -50 | 19.3 | 4.83 | light/picture |
| 103 | press.button.glass | edge.bottom.rim | -34.8 | -53.9 | 19.1 | 4.78 | light/picture |
| 104 | button.glassProminent.disabled.large | opacity | 0.288 | 0.051 | 0.237 | 4.74 | dark/picture |
| 105 | button.glass.destructive.large | edge.top.rim | -41.9 | -60.8 | 18.9 | 4.72 | light/picture |
| 106 | button.glass.disabled.large | edge.bottom.outline | -22.9 | -51.2 | 28.3 | 4.72 | light/picture |
| 107 | glass.regular.capsule | edge.top.outline | -27.3 | -55.4 | 28.1 | 4.68 | light/picture |
| 108 | button.glass.disabled.regular | edge.top.rim | -39.4 | -58 | 18.6 | 4.65 | light/picture |
| 109 | button.glass.regular | edge.bottom.outline | -28.3 | -56 | 27.7 | 4.62 | light/picture |
| 110 | glass.regular.circle | edge.bottom.rim | 27 | 8.5 | 18.5 | 4.62 | dark/picture |
| 111 | button.glass.destructive.regular | edge.top.outline | -35.8 | -62.7 | 26.9 | 4.48 | light/picture |
| 112 | button.glass.regular | edge.bottom.rim | -38.2 | -56 | 17.8 | 4.45 | light/picture |
| 113 | button.glass.destructive.regular | edge.bottom.outline | -30.2 | -56.7 | 26.5 | 4.42 | light/picture |
| 114 | button.glass.destructive.large | edge.bottom.rim | -38.4 | -56.1 | 17.7 | 4.42 | light/picture |
| 115 | glass.regular.circle | edge.top.rim | 31.6 | 13.9 | 17.7 | 4.42 | dark/picture |
| 116 | button.glass.cjk | ink.width | 195 | 221 | -26 | 4.33 | light/flat |
| 117 | toolbar.trailing | edge.bottom.rim | -37.6 | -54.9 | 17.3 | 4.33 | light/picture |
| 118 | glass.regular.capsule | edge.top.rim | -38.3 | -55.5 | 17.2 | 4.3 | light/picture |
| 119 | button.glass.disabled.regular | edge.bottom.rim | -36.9 | -53.9 | 17 | 4.25 | light/picture |
| 120 | button.glassProminent.disabled.regular | opacity | 0.277 | 0.065 | 0.212 | 4.24 | dark/picture |
| 121 | button.bordered.large | edge.bottom.rim | -42.3 | -58.8 | 16.5 | 4.12 | dark/picture |
| 122 | glass.regular.capsule | edge.bottom.outline | -36.3 | -60.4 | 24.1 | 4.02 | light/picture |
| 123 | tabbar | radius | 92.37 | 103.67 | -11.3 | 3.77 | dark/picture |
| 124 | button.glass.destructive.regular | edge.top.rim | -48 | -62.6 | 14.6 | 3.65 | light/picture |
| 125 | button.glass.cjk | edge.top.outline | -44.8 | -66.4 | 21.6 | 3.6 | light/picture |
| 126 | button.glass.disabled.regular | opacity | 0.887 | 1.066 | -0.179 | 3.58 | dark/picture |
| 127 | button.plain.large | edge.top.rim | -153.5 | -167.5 | 14 | 3.5 | light/picture |
| 128 | button.glass.large | edge.top.outline | -80 | -100.4 | 20.4 | 3.4 | light/picture |
| 129 | button.glass.cjk | edge.bottom.outline | -40.8 | -61.1 | 20.3 | 3.38 | light/picture |
| 130 | button.glass.destructive.regular | edge.bottom.rim | -43.3 | -56.7 | 13.4 | 3.35 | light/picture |
| 131 | stepper | width | 279 | 289 | -10 | 3.33 | dark/flat |
| 132 | glass.regular.capsule | edge.bottom.rim | -47.1 | -60.3 | 13.2 | 3.3 | light/picture |
| 133 | press.button.glassProminent | body.deltaE | (91, 197, 255) | (96, 180, 255) | 6.32 | 3.16 | dark/flat/press.button.glassProminent |
| 134 | button.glass.large | edge.top.rim | 30.6 | 18 | 12.6 | 3.15 | dark/picture |
| 135 | button.bordered.large | edge.bottom.outline | -40.1 | -59 | 18.9 | 3.15 | dark/picture |
| 136 | button.bordered.regular | edge.top.rim | -8.5 | -19.7 | 11.2 | 2.8 | light/flat |
| 137 | button.glassProminent.regular | body.deltaE | (19, 151, 251) | (0, 136, 255) | 5.38 | 2.69 | dark/flat |
| 138 | button.glassProminent.large | body.deltaE | (20, 151, 251) | (0, 136, 255) | 5.34 | 2.67 | dark/flat |
| 139 | button.glass.cjk | edge.top.rim | -55.7 | -66.4 | 10.7 | 2.67 | light/picture |
| 140 | button.bordered.regular | edge.bottom.rim | -10 | -20.2 | 10.2 | 2.55 | light/flat |
| 141 | button.borderedProminent.regular | body.deltaE | (0, 136, 255) | (0, 122, 255) | 5.04 | 2.52 | light/flat |
| 142 | button.borderedProminent.large | body.deltaE | (0, 136, 255) | (0, 122, 255) | 5.04 | 2.52 | light/flat |
| 143 | glass.regular.rect | shadow.depth | -5 | 0 | -5 | 2.5 | dark/flat |
| 144 | alert | shadow.depth | -38.8 | -43.7 | 4.9 | 2.45 | light/picture/alert |
| 145 | press.button.glass | ink.colour | (98, 98, 98) | (117, 117, 117) | 7.09 | 2.36 | light/flat/press.button.glass |
| 146 | button.borderedProminent.regular | width | 225 | 232 | -7 | 2.33 | dark/flat |
| 147 | button.glass.cjk | edge.bottom.rim | -51.8 | -61.1 | 9.3 | 2.33 | light/picture |
| 148 | button.plain.regular | edge.bottom.rim | -163.6 | -172.5 | 8.9 | 2.23 | light/picture |
| 149 | button.glass.disabled.large | ink.colour | (173, 164, 150) | (150, 146, 138) | 6.56 | 2.19 | light/picture |
| 150 | tabbar | body.deltaE | (125, 125, 125) | (136, 136, 136) | 4.3 | 2.15 | dark/flat |
| 151 | button.glass.disabled.regular | ink.colour | (173, 160, 140) | (152, 144, 133) | 6.36 | 2.12 | light/picture |
| 152 | picker.menu | edge.top.rim | -10.3 | -18.8 | 8.5 | 2.12 | light/flat |
| 153 | toggle.switch.disabled | opacity | 0.505 | 0.404 | 0.101 | 2.02 | dark/flat |
| 154 | button.glass.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 155 | button.glassProminent.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 156 | button.bordered.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/flat |
| 157 | button.glass.destructive.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 158 | button.glass.disabled.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 159 | button.glassProminent.disabled.regular | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 160 | button.glass.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 161 | button.glassProminent.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 162 | button.bordered.large | shadow.reach | 12 | 0 | 12 | 2 | dark/flat |
| 163 | button.glass.destructive.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 164 | button.glass.disabled.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 165 | button.glassProminent.disabled.large | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 166 | button.glass.cjk | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 167 | glass.regular.rect | shadow.reach | 12 | 0 | 12 | 2 | dark/flat |
| 168 | glass.regular.capsule | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 169 | glass.regular.circle | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 170 | toolbar.leading | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 171 | toolbar.trailing | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 172 | tabbar | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 173 | press.button.glass | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 174 | press.button.glassProminent | shadow.reach | 12 | 0 | 12 | 2 | dark/picture |
| 175 | button.bordered.large | edge.top.rim | -8.5 | -16.4 | 7.9 | 1.98 | light/flat |
| 176 | slider.disabled | opacity | 0.672 | 0.574 | 0.098 | 1.96 | dark/picture |
| 177 | button.bordered.regular | ink.colour | (0, 136, 255) | (0, 122, 255) | 5.04 | 1.68 | light/picture |
| 178 | button.bordered.large | ink.colour | (0, 136, 255) | (0, 122, 255) | 5.04 | 1.68 | light/picture |
| 179 | button.borderedProminent.large | width | 273 | 278 | -5 | 1.67 | dark/flat |
| 180 | glass.regular.rect | ink.left | 161 | 156 | 5 | 1.67 | light/picture |
| 181 | glass.container.fusion | shadow.reach | 10 | 0 | 10 | 1.67 | dark/picture |
| 182 | button.plain.regular | ink.colour | (118, 89, 46) | (102, 76, 40) | 4.8 | 1.6 | light/picture |
| 183 | button.glassProminent.disabled.regular | body.deltaE | (180, 180, 180) | (192, 192, 192) | 3.15 | 1.57 | light/flat |
| 184 | picker.menu | ink.colour | (12, 135, 243) | (12, 122, 243) | 4.7 | 1.57 | light/flat |
| 185 | button.glassProminent.disabled.regular | shadow.depth | -3 | 0 | -3 | 1.5 | dark/picture |
| 186 | button.glassProminent.disabled.large | shadow.depth | -3 | 0 | -3 | 1.5 | dark/picture |
| 187 | button.glassProminent.disabled.large | body.deltaE | (181, 181, 181) | (192, 192, 192) | 2.99 | 1.5 | light/flat |
| 188 | toolbar.leading | shadow.depth | -3 | 0 | -3 | 1.5 | dark/picture |
| 189 | tabbar | shadow.depth | -3 | 0 | -3 | 1.5 | dark/picture |
| 190 | button.glass.regular | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 191 | button.glassProminent.regular | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 192 | button.glass.destructive.regular | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 193 | button.glass.disabled.regular | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 194 | button.glass.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 195 | button.glassProminent.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 196 | button.glass.disabled.large | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 197 | toolbar.trailing | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 198 | press.button.glass | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 199 | press.button.glassProminent | shadow.depth | -2.9 | 0 | -2.9 | 1.45 | dark/picture |
| 200 | button.glassProminent.disabled.regular | ink.colour | (104, 104, 104) | (115, 115, 115) | 4.32 | 1.44 | light/flat |
| 201 | menu | scrim | -5 | -0.7 | -4.3 | 1.43 | dark/picture/menu |
| 202 | button.glass.destructive.large | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | dark/picture |
| 203 | glass.regular.capsule | shadow.depth | -2.8 | 0 | -2.8 | 1.4 | dark/picture |
| 204 | picker.menu | edge.top.outline | -46.8 | -54.9 | 8.1 | 1.35 | light/picture |
| 205 | button.borderedProminent.regular | ink.left | 40 | 44 | -4 | 1.33 | dark/flat |
| 206 | toggle.switch.off | width | 183 | 187 | -4 | 1.33 | dark/picture |
| 207 | stepper | height | 96 | 100 | -4 | 1.33 | light/flat |
| 208 | button.glass.cjk | width | 279 | 283 | -4 | 1.33 | dark/flat |
| 209 | glass.clear.rect | width | 484 | 480 | 4 | 1.33 | dark/flat |
| 210 | glass.clear.capsule | height | 132 | 136 | -4 | 1.33 | light/flat |
| 211 | glass.clear.circle | height | 192 | 196 | -4 | 1.33 | light/flat |
| 212 | glass.container.fusion | height | 196 | 192 | 4 | 1.33 | light/flat |
| 213 | glass.container.fusion | width | 406 | 402 | 4 | 1.33 | dark/flat |
| 214 | button.plain.large | edge.bottom.rim | -182.4 | -187.7 | 5.3 | 1.32 | light/picture |
| 215 | picker.segmented.disabled | radius | 51.7 | 47.81 | 3.89 | 1.3 | light/picture |
| 216 | button.bordered.regular | body.deltaE | (127, 127, 128) | (124, 128, 132) | 2.35 | 1.18 | light/flat |
| 217 | button.bordered.large | body.deltaE | (127, 127, 128) | (124, 128, 132) | 2.35 | 1.18 | light/flat |
| 218 | button.glass.disabled.large | opacity | 0.736 | 0.795 | -0.059 | 1.18 | light/picture |
| 219 | button.glassProminent.disabled.large | ink.colour | (106, 106, 106) | (115, 115, 115) | 3.51 | 1.17 | light/flat |
| 220 | menu | body.deltaE | (116, 116, 116) | (122, 122, 122) | 2.34 | 1.17 | dark/flat/menu |
| 221 | glass.clear.rect | body.deltaE | (154, 154, 154) | (147, 147, 147) | 2.27 | 1.14 | dark/flat |
| 222 | button.bordered.large | edge.top.outline | 9 | 2.3 | 6.7 | 1.12 | dark/picture |
| 223 | button.bordered.regular | shadow.depth | -2.8 | -0.6 | -2.2 | 1.1 | dark/flat |
| 224 | button.bordered.large | shadow.depth | -2.8 | -0.6 | -2.2 | 1.1 | dark/flat |
| 225 | glass.regular.circle | shadow.depth | -2.2 | 0 | -2.2 | 1.1 | dark/picture |
| 226 | glass.clear.circle | radius | 94.54 | 97.73 | -3.19 | 1.06 | light/flat |
| 227 | button.glass.cjk | shadow.depth | -2.1 | 0 | -2.1 | 1.05 | dark/picture |
| 228 | dialog | body.deltaE | (144, 144, 144) | (138, 138, 138) | 2.1 | 1.05 | dark/flat/dialog |
| 229 | label.cjk | ink.colour | (253, 253, 252) | (239, 238, 236) | 3.08 | 1.03 | dark/picture |
| 230 | button.glass.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 231 | button.glassProminent.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 232 | button.bordered.regular | width | 225 | 228 | -3 | 1 | dark/picture |
| 233 | button.borderedProminent.regular | height | 103 | 106 | -3 | 1 | light/flat |
| 234 | button.glass.destructive.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 235 | button.glass.disabled.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 236 | button.glassProminent.disabled.regular | width | 229 | 232 | -3 | 1 | dark/flat |
| 237 | button.borderedProminent.large | ink.left | 64 | 67 | -3 | 1 | dark/flat |
| 238 | button.borderedProminent.large | height | 151 | 154 | -3 | 1 | light/flat |
| 239 | picker.segmented | width | 495 | 498 | -3 | 1 | dark/picture |
| 240 | picker.segmented.disabled | width | 495 | 498 | -3 | 1 | dark/picture |
| 241 | glass.clear.rect | ink.left | 185 | 182 | 3 | 1 | dark/flat |
| 242 | searchbar | width | 239 | 236 | 3 | 1 | dark/flat |
| 243 | press.button.glass | ink.left | 77 | 80 | -3 | 1 | light/picture/press.button.glass |
| 244 | press.button.glass | height | 179 | 176 | 3 | 1 | dark/flat/press.button.glass |
| 245 | press.button.glass | width | 325 | 328 | -3 | 1 | dark/flat/press.button.glass |
| 246 | press.button.glassProminent | ink.left | 77 | 80 | -3 | 1 | dark/flat/press.button.glassProminent |
| 247 | press.button.glassProminent | height | 179 | 176 | 3 | 1 | dark/flat/press.button.glassProminent |
| 248 | press.button.glassProminent | width | 325 | 328 | -3 | 1 | dark/flat/press.button.glassProminent |
| 249 | press.segmented | width | 495 | 498 | -3 | 1 | dark/picture |
| 250 | glass.clear.rect | radius | 50.84 | 47.95 | 2.89 | 0.96 | dark/picture |
| 251 | button.borderedProminent.regular | edge.bottom.rim | 0 | -3.7 | 3.7 | 0.93 | light/picture |
| 252 | button.borderedProminent.large | radius | 74.5 | 77.2 | -2.7 | 0.9 | light/flat |
| 253 | button.plain.large | ink.colour | (116, 99, 74) | (108, 92, 68) | 2.69 | 0.9 | light/picture |
| 254 | picker.segmented.disabled | body.deltaE | (143, 143, 146) | (138, 138, 142) | 1.76 | 0.88 | dark/flat |
| 255 | button.borderedProminent.regular | radius | 50.21 | 52.81 | -2.6 | 0.87 | light/flat |
| 256 | dialog | scrim | -3 | -0.4 | -2.6 | 0.87 | dark/picture/dialog |
| 257 | press.button.glass | radius | 90.15 | 87.57 | 2.58 | 0.86 | dark/flat/press.button.glass |
| 258 | press.button.glassProminent | radius | 90.03 | 87.53 | 2.5 | 0.83 | dark/flat/press.button.glassProminent |
| 259 | picker.menu.disabled | edge.top.outline | 20.2 | 24.9 | -4.7 | 0.78 | dark/picture |
| 260 | glass.clear.capsule | radius | 65.37 | 67.69 | -2.32 | 0.77 | light/flat |
| 261 | toggle.switch.off | radius | 40.79 | 43.05 | -2.26 | 0.75 | light/picture |
| 262 | glass.container.fusion | radius | 97.81 | 95.62 | 2.19 | 0.73 | light/flat |
| 263 | toggle.switch.on | radius | 40.44 | 42.54 | -2.1 | 0.7 | dark/picture |
| 264 | press.toggle.switch | radius | 40.44 | 42.53 | -2.09 | 0.7 | dark/picture |
| 265 | button.glass.regular | ink.left | 42 | 44 | -2 | 0.67 | dark/flat |
| 266 | button.glassProminent.regular | ink.left | 42 | 44 | -2 | 0.67 | dark/flat |
| 267 | button.glass.destructive.regular | ink.left | 42 | 44 | -2 | 0.67 | dark/flat |
| 268 | button.glass.disabled.regular | ink.height | 36 | 37 | -1 | 0.67 | light/picture |
| 269 | button.glass.disabled.regular | ink.left | 43 | 45 | -2 | 0.67 | dark/flat |
| 270 | button.glassProminent.disabled.regular | ink.height | 36 | 37 | -1 | 0.67 | light/picture |
| 271 | button.glassProminent.disabled.regular | ink.left | 43 | 45 | -2 | 0.67 | dark/flat |
| 272 | button.glass.disabled.large | ink.height | 36 | 37 | -1 | 0.67 | light/picture |
| 273 | button.glassProminent.disabled.large | ink.height | 36 | 37 | -1 | 0.67 | light/picture |
| 274 | toggle.switch.off | height | 84 | 86 | -2 | 0.67 | dark/picture |
| 275 | toggle.switch.on | height | 84 | 86 | -2 | 0.67 | dark/picture |
| 276 | picker.menu | width | 240 | 238 | 2 | 0.67 | dark/flat |
| 277 | picker.menu.disabled | width | 240 | 238 | 2 | 0.67 | dark/flat |
| 278 | button.glass.cjk | ink.left | 43 | 45 | -2 | 0.67 | dark/flat |
| 279 | textfield.roundedBorder | ink.baseline | 20 | 19 | 1 | 0.67 | dark/flat |
| 280 | textfield.roundedBorder.placeholder | ink.baseline | 19 | 18 | 1 | 0.67 | dark/flat |
| 281 | textfield.cjk | ink.baseline | 27 | 26 | 1 | 0.67 | dark/flat |
| 282 | glass.clear.rect | ink.baseline | 20 | 19 | 1 | 0.67 | dark/flat |
| 283 | glass.regular.capsule | ink.height | 47 | 46 | 1 | 0.67 | dark/picture |
| 284 | glass.regular.capsule | ink.baseline | 28 | 27 | 1 | 0.67 | dark/flat |
| 285 | glass.clear.capsule | ink.baseline | 28 | 27 | 1 | 0.67 | dark/flat |
| 286 | press.toggle.switch | height | 84 | 86 | -2 | 0.67 | dark/picture |
| 287 | press.toggle.switch | width | 219 | 217 | 2 | 0.67 | light/flat/press.toggle.switch |
| 288 | picker.menu.disabled | edge.top.rim | -13.9 | -11.3 | -2.6 | 0.65 | light/picture |
| 289 | glass.container.fusion | shadow.depth | -1.3 | 0 | -1.3 | 0.65 | dark/picture |
| 290 | sheet | body.deltaE | (184, 184, 184) | (188, 188, 188) | 1.21 | 0.6 | light/flat/sheet |
| 291 | button.plain.regular | edge.bottom.outline | -34.2 | -37.7 | 3.5 | 0.58 | light/picture |
| 292 | button.bordered.regular | edge.bottom.outline | -0.5 | -3.6 | 3.1 | 0.52 | dark/picture |
| 293 | press.button.glass | body.deltaE | (182, 182, 182) | (179, 179, 179) | 1.01 | 0.51 | dark/flat/press.button.glass |
| 294 | button.bordered.regular | ink.width | 191 | 194 | -3 | 0.5 | dark/picture |
| 295 | button.bordered.regular | radius | 50.59 | 52.07 | -1.48 | 0.49 | dark/picture |
| 296 | button.glass.regular | radius | 53.97 | 52.62 | 1.35 | 0.45 | light/picture |
| 297 | button.glass.destructive.regular | radius | 53.96 | 52.62 | 1.34 | 0.45 | light/picture |
| 298 | button.glass.disabled.regular | radius | 53.96 | 52.62 | 1.34 | 0.45 | light/picture |
| 299 | button.glassProminent.disabled.regular | radius | 54.17 | 52.81 | 1.36 | 0.45 | light/flat |
| 300 | button.glass.disabled.large | radius | 78.3 | 77.05 | 1.25 | 0.42 | light/picture |
| 301 | button.glass.large | radius | 78.3 | 77.07 | 1.23 | 0.41 | light/picture |
| 302 | button.glass.destructive.large | radius | 78.29 | 77.07 | 1.22 | 0.41 | light/picture |
| 303 | button.glassProminent.disabled.large | radius | 78.46 | 77.23 | 1.23 | 0.41 | light/flat |
| 304 | alert | scrim | -93.3 | -92.1 | -1.2 | 0.4 | dark/picture/alert |
| 305 | press.button.glass | ink.stroke | 4.53 | 4.354 | 0.176 | 0.39 | dark/flat/press.button.glass |
| 306 | button.bordered.large | radius | 75 | 76.15 | -1.15 | 0.38 | dark/picture |
| 307 | picker.segmented | radius | 48.23 | 47.1 | 1.13 | 0.38 | dark/picture |
| 308 | alert | body.deltaE | (179, 179, 179) | (176, 176, 176) | 0.74 | 0.37 | light/flat/alert |
| 309 | button.bordered.large | ink.stroke | 4.031 | 4.194 | -0.163 | 0.36 | dark/picture |
| 310 | toolbar.trailing | radius | 68.48 | 67.4 | 1.08 | 0.36 | light/picture |
| 311 | press.segmented | radius | 48.15 | 47.06 | 1.09 | 0.36 | dark/picture |
| 312 | glass.regular.capsule | radius | 68.46 | 67.4 | 1.06 | 0.35 | light/picture |
| 313 | searchbar | body.deltaE | (126, 126, 128) | (125, 125, 128) | 0.68 | 0.34 | dark/flat |
| 314 | button.glass.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 315 | button.glass.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 316 | button.glassProminent.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 317 | button.glassProminent.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 318 | button.bordered.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/picture |
| 319 | button.bordered.regular | height | 103 | 102 | 1 | 0.33 | dark/picture |
| 320 | button.borderedProminent.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 321 | button.plain.regular | width | 145 | 146 | -1 | 0.33 | dark/flat |
| 322 | button.glass.destructive.regular | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 323 | button.glass.destructive.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 324 | button.glass.disabled.regular | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 325 | button.glass.disabled.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 326 | button.glassProminent.disabled.regular | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 327 | button.glassProminent.disabled.regular | height | 103 | 102 | 1 | 0.33 | dark/flat |
| 328 | button.glass.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 329 | button.glass.large | ink.left | 66 | 67 | -1 | 0.33 | dark/flat |
| 330 | button.glass.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 331 | button.glass.large | width | 277 | 278 | -1 | 0.33 | dark/flat |
| 332 | button.glassProminent.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 333 | button.glassProminent.large | ink.left | 66 | 67 | -1 | 0.33 | dark/flat |
| 334 | button.glassProminent.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 335 | button.glassProminent.large | width | 277 | 278 | -1 | 0.33 | dark/flat |
| 336 | button.bordered.large | height | 151 | 150 | 1 | 0.33 | dark/picture |
| 337 | button.bordered.large | width | 146 | 145 | 1 | 0.33 | dark/flat |
| 338 | button.borderedProminent.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 339 | button.glass.destructive.large | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 340 | button.glass.destructive.large | ink.left | 66 | 67 | -1 | 0.33 | dark/flat |
| 341 | button.glass.destructive.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 342 | button.glass.destructive.large | width | 277 | 278 | -1 | 0.33 | dark/flat |
| 343 | button.glass.disabled.large | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 344 | button.glass.disabled.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 345 | button.glass.disabled.large | width | 277 | 278 | -1 | 0.33 | dark/flat |
| 346 | button.glassProminent.disabled.large | ink.baseline | 18.5 | 18 | 0.5 | 0.33 | dark/flat |
| 347 | button.glassProminent.disabled.large | height | 151 | 150 | 1 | 0.33 | dark/flat |
| 348 | button.glassProminent.disabled.large | width | 277 | 278 | -1 | 0.33 | dark/flat |
| 349 | slider.disabled | width | 886 | 887 | -1 | 0.33 | dark/picture |
| 350 | picker.menu | ink.width | 240 | 238 | 2 | 0.33 | dark/flat |
| 351 | textfield.cjk | ink.left | 22 | 21 | 1 | 0.33 | dark/flat |
| 352 | picker.menu.disabled | ink.width | 239 | 237 | 2 | 0.33 | dark/picture |
| 353 | glass.clear.rect | height | 301 | 300 | 1 | 0.33 | dark/picture |
| 354 | glass.regular.capsule | ink.left | 152 | 151 | 1 | 0.33 | dark/flat |
| 355 | glass.clear.capsule | ink.left | 152 | 151 | 1 | 0.33 | dark/flat |
| 356 | form.grouped | height | 549 | 550 | -1 | 0.33 | dark/flat |
| 357 | searchbar | height | 50 | 51 | -1 | 0.33 | dark/flat |
| 358 | dialog | height | 625 | 624 | 1 | 0.33 | dark/flat/dialog |
| 359 | press.button.glass | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 360 | press.button.glass | ink.width | 172 | 170 | 2 | 0.33 | light/picture/press.button.glass |
| 361 | press.button.glassProminent | ink.baseline | 19.5 | 19 | 0.5 | 0.33 | dark/flat |
| 362 | press.button.glassProminent | ink.width | 172 | 170 | 2 | 0.33 | dark/flat/press.button.glassProminent |
| 363 | press.segmented | height | 157 | 156 | 1 | 0.33 | dark/flat/press.segmented |
| 364 | button.glassProminent.regular | radius | 50.62 | 49.72 | 0.9 | 0.3 | dark/flat |
| 365 | picker.segmented | body.deltaE | (126, 126, 127) | (126, 126, 128) | 0.6 | 0.3 | light/flat |
| 366 | sheet | scrim | -87.1 | -86.2 | -0.9 | 0.3 | dark/picture/sheet |
| 367 | searchbar | radius | 66.53 | 65.62 | 0.91 | 0.3 | light/picture |
| 368 | press.segmented | body.deltaE | (126, 126, 127) | (126, 126, 128) | 0.6 | 0.3 | light/flat |
| 369 | glass.regular.circle | body.deltaE | (194, 194, 194) | (192, 192, 192) | 0.57 | 0.28 | light/flat |
| 370 | button.glassProminent.large | radius | 77.79 | 77.04 | 0.75 | 0.25 | light/picture |
| 371 | toolbar.trailing | body.deltaE | (194, 194, 194) | (192, 192, 192) | 0.49 | 0.24 | light/flat |
| 372 | button.glass.large | body.deltaE | (194, 194, 194) | (192, 192, 192) | 0.47 | 0.23 | light/flat |
| 373 | button.glass.destructive.large | body.deltaE | (194, 194, 194) | (192, 192, 192) | 0.47 | 0.23 | light/flat |
| 374 | button.glass.disabled.large | body.deltaE | (194, 194, 194) | (192, 192, 192) | 0.47 | 0.23 | light/flat |
| 375 | button.glass.cjk | radius | 53.5 | 52.81 | 0.69 | 0.23 | light/flat |
| 376 | glass.regular.capsule | body.deltaE | (194, 194, 194) | (192, 192, 192) | 0.46 | 0.23 | light/flat |
| 377 | press.button.glassProminent | ink.stroke | 4.503 | 4.4 | 0.103 | 0.23 | dark/flat/press.button.glassProminent |
| 378 | picker.menu.disabled | ink.colour | (191, 140, 67) | (193, 142, 70) | 0.63 | 0.21 | light/picture |
| 379 | button.plain.large | edge.bottom.outline | -28 | -26.8 | -1.2 | 0.2 | light/flat |
| 380 | textfield.roundedBorder | radius | 13.31 | 13.91 | -0.6 | 0.2 | light/flat |
| 381 | textfield.roundedBorder.placeholder | radius | 13.31 | 13.91 | -0.6 | 0.2 | light/flat |
| 382 | textfield.cjk | radius | 13.31 | 13.91 | -0.6 | 0.2 | light/flat |
| 383 | toggle.switch.disabled | radius | 40.76 | 41.33 | -0.57 | 0.19 | light/flat |
| 384 | picker.menu | ink.stroke | 1.59 | 1.676 | -0.086 | 0.19 | dark/flat |
| 385 | button.glass.cjk | body.deltaE | (194, 194, 194) | (192, 192, 192) | 0.37 | 0.18 | light/flat |
| 386 | button.glass.regular | body.deltaE | (193, 193, 193) | (192, 192, 192) | 0.33 | 0.17 | light/flat |
| 387 | button.bordered.regular | edge.top.outline | 4.3 | 3.3 | 1 | 0.17 | dark/picture |
| 388 | button.plain.regular | ink.width | 145 | 146 | -1 | 0.17 | dark/flat |
| 389 | button.glass.destructive.regular | body.deltaE | (193, 193, 193) | (192, 192, 192) | 0.33 | 0.17 | light/flat |
| 390 | button.glass.disabled.regular | ink.width | 145 | 144 | 1 | 0.17 | dark/flat |
| 391 | button.glass.disabled.regular | body.deltaE | (193, 193, 193) | (192, 192, 192) | 0.33 | 0.17 | light/flat |
| 392 | button.glassProminent.disabled.regular | ink.width | 145 | 144 | 1 | 0.17 | dark/flat |
| 393 | button.glass.large | ink.width | 146 | 145 | 1 | 0.17 | dark/flat |
| 394 | button.glassProminent.large | ink.width | 146 | 145 | 1 | 0.17 | dark/flat |
| 395 | button.bordered.large | ink.width | 146 | 145 | 1 | 0.17 | dark/flat |
| 396 | button.borderedProminent.large | ink.width | 146 | 145 | 1 | 0.17 | dark/flat |
| 397 | button.glass.destructive.large | ink.width | 146 | 145 | 1 | 0.17 | dark/flat |
| 398 | textfield.roundedBorder | ink.width | 92 | 93 | -1 | 0.17 | dark/flat |
| 399 | textfield.roundedBorder.placeholder | ink.width | 264 | 265 | -1 | 0.17 | dark/flat |
| 400 | label.cjk | ink.width | 395 | 396 | -1 | 0.17 | dark/picture |
| 401 | glass.regular.rect | ink.width | 169 | 170 | -1 | 0.17 | light/flat |
| 402 | glass.clear.rect | ink.width | 116 | 117 | -1 | 0.17 | light/flat |
| 403 | toolbar.leading | radius | 64.01 | 64.5 | -0.49 | 0.16 | dark/picture |
| 404 | button.plain.regular | ink.stroke | 1.303 | 1.371 | -0.068 | 0.15 | dark/picture |
| 405 | toolbar.leading | body.deltaE | (193, 193, 193) | (192, 192, 192) | 0.31 | 0.15 | light/flat |
| 406 | button.glassProminent.disabled.regular | ink.stroke | 3.581 | 3.644 | -0.063 | 0.14 | light/flat |
| 407 | button.plain.large | ink.stroke | 1.402 | 1.341 | 0.061 | 0.14 | dark/picture |
| 408 | picker.menu.disabled | opacity | 0.158 | 0.165 | -0.007 | 0.14 | light/flat |
| 409 | glass.regular.circle | radius | 94.12 | 94.53 | -0.41 | 0.14 | dark/picture |
| 410 | button.glass.disabled.regular | ink.stroke | 3.575 | 3.635 | -0.06 | 0.13 | light/picture |
| 411 | button.glass.disabled.large | ink.stroke | 3.603 | 3.661 | -0.058 | 0.13 | light/picture |
| 412 | button.glass.destructive.large | ink.stroke | 3.684 | 3.739 | -0.055 | 0.12 | dark/picture |
| 413 | label.cjk | ink.stroke | 0.93 | 0.986 | -0.056 | 0.12 | dark/picture |
| 414 | button.bordered.regular | ink.stroke | 3.944 | 3.993 | -0.049 | 0.11 | dark/picture |
| 415 | textfield.roundedBorder.placeholder | ink.colour | (70, 70, 73) | (71, 71, 74) | 0.34 | 0.11 | dark/flat |
| 416 | picker.menu.disabled | body.deltaE | (118, 118, 119) | (117, 117, 118) | 0.2 | 0.1 | light/flat |
| 417 | textfield.roundedBorder.placeholder | ink.stroke | 3.516 | 3.469 | 0.047 | 0.1 | dark/flat |
| 418 | button.glass.destructive.regular | ink.stroke | 3.691 | 3.721 | -0.03 | 0.07 | dark/picture |
| 419 | form.grouped | body.deltaE | (29, 29, 31) | (28, 28, 30) | 0.13 | 0.07 | dark/flat |
| 420 | button.glass.cjk | ink.stroke | 3.331 | 3.358 | -0.027 | 0.06 | dark/picture |
| 421 | picker.menu.disabled | ink.stroke | 1.037 | 1.065 | -0.028 | 0.06 | light/picture |
| 422 | glass.regular.rect | ink.stroke | 3.517 | 3.545 | -0.028 | 0.06 | light/picture |
| 423 | glass.clear.rect | ink.stroke | 3.395 | 3.422 | -0.027 | 0.06 | dark/flat |
| 424 | glass.regular.capsule | ink.stroke | 3.42 | 3.445 | -0.025 | 0.06 | dark/picture |
| 425 | button.glass.large | ink.stroke | 3.663 | 3.68 | -0.017 | 0.04 | light/picture |
| 426 | button.glass.regular | ink.stroke | 3.664 | 3.65 | 0.014 | 0.03 | dark/flat |
| 427 | textfield.cjk | ink.stroke | 3.241 | 3.226 | 0.015 | 0.03 | dark/flat |
| 428 | button.glassProminent.regular | ink.stroke | 3.661 | 3.65 | 0.011 | 0.02 | dark/flat |
| 429 | button.borderedProminent.regular | ink.stroke | 3.657 | 3.65 | 0.007 | 0.02 | dark/flat |
| 430 | button.glassProminent.large | ink.stroke | 3.657 | 3.665 | -0.008 | 0.02 | dark/flat |
| 431 | button.borderedProminent.large | ink.stroke | 3.657 | 3.665 | -0.008 | 0.02 | dark/flat |
| 432 | button.glassProminent.disabled.large | ink.stroke | 3.653 | 3.661 | -0.008 | 0.02 | dark/flat |
| 433 | textfield.roundedBorder | ink.stroke | 3.354 | 3.365 | -0.011 | 0.02 | dark/flat |
| 434 | glass.clear.capsule | ink.stroke | 3.413 | 3.403 | 0.01 | 0.02 | light/picture |
| 435 | press.button.glassProminent | ink.colour | (255, 255, 255) | (255, 255, 255) | 0.05 | 0.02 | dark/flat/press.button.glassProminent |
| 436 | button.glass.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 437 | button.glass.regular | ink.width | 146 | 146 | 0 | 0 | dark/flat |
| 438 | button.glass.regular | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 439 | button.glassProminent.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 440 | button.glassProminent.regular | ink.width | 146 | 146 | 0 | 0 | dark/flat |
| 441 | button.glassProminent.regular | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 442 | button.bordered.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 443 | button.bordered.regular | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 444 | button.borderedProminent.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 445 | button.borderedProminent.regular | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 446 | button.borderedProminent.regular | ink.width | 146 | 146 | 0 | 0 | dark/flat |
| 447 | button.borderedProminent.regular | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 448 | button.borderedProminent.regular | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 449 | button.plain.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 450 | button.plain.regular | ink.baseline | 18.5 | 18.5 | 0 | 0 | dark/flat |
| 451 | button.plain.regular | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 452 | button.plain.regular | height | 37 | 37 | 0 | 0 | dark/flat |
| 453 | button.plain.regular | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 454 | button.plain.regular | edge.top.outline | 0 | 0 | 0 | 0 | dark/flat |
| 455 | button.plain.regular | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 456 | button.plain.regular | body.deltaE | (128, 128, 128) | (128, 128, 128) | 0 | 0 | dark/flat |
| 457 | button.glass.destructive.regular | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 458 | button.glass.destructive.regular | ink.width | 146 | 146 | 0 | 0 | dark/flat |
| 459 | button.glass.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 460 | button.glass.large | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 461 | button.glassProminent.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 462 | button.glassProminent.large | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 463 | button.bordered.large | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 464 | button.borderedProminent.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 465 | button.borderedProminent.large | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 466 | button.borderedProminent.large | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 467 | button.borderedProminent.large | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 468 | button.plain.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 469 | button.plain.large | ink.baseline | 18.5 | 18.5 | 0 | 0 | dark/flat |
| 470 | button.plain.large | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 471 | button.plain.large | height | 37 | 37 | 0 | 0 | dark/flat |
| 472 | button.plain.large | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 473 | button.plain.large | edge.top.outline | 0 | 0 | 0 | 0 | dark/flat |
| 474 | button.plain.large | ink.width | 145 | 145 | 0 | 0 | dark/flat |
| 475 | button.plain.large | width | 145 | 145 | 0 | 0 | dark/flat |
| 476 | button.plain.large | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 477 | button.plain.large | body.deltaE | (128, 128, 128) | (128, 128, 128) | 0 | 0 | dark/flat |
| 478 | button.glass.destructive.large | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 479 | button.glass.disabled.large | ink.width | 145 | 145 | 0 | 0 | dark/flat |
| 480 | button.glass.disabled.large | ink.left | 67 | 67 | 0 | 0 | dark/flat |
| 481 | button.glassProminent.disabled.large | ink.width | 145 | 145 | 0 | 0 | dark/flat |
| 482 | button.glassProminent.disabled.large | ink.left | 67 | 67 | 0 | 0 | dark/flat |
| 483 | toggle.switch.on | width | 189 | 189 | 0 | 0 | dark/flat |
| 484 | toggle.switch.disabled | height | 84 | 84 | 0 | 0 | dark/flat |
| 485 | toggle.switch.disabled | width | 189 | 189 | 0 | 0 | dark/flat |
| 486 | picker.segmented | height | 84 | 84 | 0 | 0 | dark/flat |
| 487 | picker.segmented.disabled | height | 84 | 84 | 0 | 0 | dark/flat |
| 488 | picker.menu | ink.height | 47 | 47 | 0 | 0 | dark/flat |
| 489 | picker.menu | ink.baseline | 23.5 | 23.5 | 0 | 0 | dark/flat |
| 490 | picker.menu | edge.bottom.outline | 0 | 0 | 0 | 0 | dark/flat |
| 491 | picker.menu | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 492 | picker.menu | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 493 | picker.menu | height | 47 | 47 | 0 | 0 | dark/flat |
| 494 | picker.menu | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 495 | picker.menu | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 496 | picker.menu | body.deltaE | (128, 128, 128) | (128, 128, 128) | 0 | 0 | dark/flat |
| 497 | picker.menu.disabled | edge.bottom.outline | 0 | 0 | 0 | 0 | dark/flat |
| 498 | picker.menu.disabled | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 499 | picker.menu.disabled | height | 47 | 47 | 0 | 0 | dark/flat |
| 500 | picker.menu.disabled | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 501 | picker.menu.disabled | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 502 | button.glass.cjk | height | 102 | 102 | 0 | 0 | dark/flat |
| 503 | button.glass.cjk | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 504 | textfield.roundedBorder | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 505 | textfield.roundedBorder | edge.bottom.outline | 51 | 51 | 0 | 0 | dark/flat |
| 506 | textfield.roundedBorder | ink.left | 23 | 23 | 0 | 0 | dark/flat |
| 507 | textfield.roundedBorder | edge.top.rim | 0 | 0 | 0 | 0 | dark/flat |
| 508 | textfield.roundedBorder | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 509 | textfield.roundedBorder | height | 102 | 102 | 0 | 0 | dark/flat |
| 510 | textfield.roundedBorder | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 511 | textfield.roundedBorder | edge.top.outline | 51 | 51 | 0 | 0 | dark/flat |
| 512 | textfield.roundedBorder | width | 900 | 900 | 0 | 0 | dark/flat |
| 513 | textfield.roundedBorder | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 514 | textfield.roundedBorder | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 515 | textfield.roundedBorder | body.deltaE | (0, 0, 0) | (0, 0, 0) | 0 | 0 | dark/flat |
| 516 | textfield.roundedBorder.placeholder | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 517 | textfield.roundedBorder.placeholder | edge.bottom.outline | 51 | 51 | 0 | 0 | dark/flat |
| 518 | textfield.roundedBorder.placeholder | ink.left | 26 | 26 | 0 | 0 | dark/flat |
| 519 | textfield.roundedBorder.placeholder | edge.top.rim | 0 | 0 | 0 | 0 | dark/flat |
| 520 | textfield.roundedBorder.placeholder | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 521 | textfield.roundedBorder.placeholder | height | 102 | 102 | 0 | 0 | dark/flat |
| 522 | textfield.roundedBorder.placeholder | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 523 | textfield.roundedBorder.placeholder | edge.top.outline | 51 | 51 | 0 | 0 | dark/flat |
| 524 | textfield.roundedBorder.placeholder | width | 900 | 900 | 0 | 0 | dark/flat |
| 525 | textfield.roundedBorder.placeholder | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 526 | textfield.roundedBorder.placeholder | body.deltaE | (0, 0, 0) | (0, 0, 0) | 0 | 0 | dark/flat |
| 527 | textfield.cjk | ink.height | 49 | 49 | 0 | 0 | dark/flat |
| 528 | textfield.cjk | edge.bottom.outline | 51 | 51 | 0 | 0 | dark/flat |
| 529 | textfield.cjk | edge.top.rim | 0 | 0 | 0 | 0 | dark/flat |
| 530 | textfield.cjk | edge.bottom.rim | 0 | 0 | 0 | 0 | dark/flat |
| 531 | textfield.cjk | height | 102 | 102 | 0 | 0 | dark/flat |
| 532 | textfield.cjk | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 533 | textfield.cjk | edge.top.outline | 51 | 51 | 0 | 0 | dark/flat |
| 534 | textfield.cjk | ink.width | 249 | 249 | 0 | 0 | dark/flat |
| 535 | textfield.cjk | width | 510 | 510 | 0 | 0 | dark/flat |
| 536 | textfield.cjk | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 537 | textfield.cjk | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 538 | textfield.cjk | body.deltaE | (0, 0, 0) | (0, 0, 0) | 0 | 0 | dark/flat |
| 539 | label.cjk | ink.height | 51 | 51 | 0 | 0 | dark/flat |
| 540 | label.cjk | ink.baseline | 25.5 | 25.5 | 0 | 0 | dark/flat |
| 541 | label.cjk | ink.left | 0 | 0 | 0 | 0 | dark/flat |
| 542 | picker.menu.disabled | ink.height | 47 | 47 | 0 | 0 | dark/picture |
| 543 | picker.menu.disabled | ink.baseline | 23.5 | 23.5 | 0 | 0 | dark/picture |
| 544 | picker.menu.disabled | ink.left | 1 | 1 | 0 | 0 | dark/picture |
| 545 | glass.regular.rect | ink.height | 48 | 48 | 0 | 0 | dark/flat |
| 546 | glass.regular.rect | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 547 | glass.clear.rect | ink.height | 39 | 39 | 0 | 0 | dark/flat |
| 548 | glass.clear.rect | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 549 | glass.clear.rect | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 550 | glass.clear.rect | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 551 | glass.regular.capsule | height | 132 | 132 | 0 | 0 | dark/flat |
| 552 | glass.regular.capsule | ink.width | 181 | 181 | 0 | 0 | dark/flat |
| 553 | glass.regular.capsule | width | 484 | 484 | 0 | 0 | dark/flat |
| 554 | glass.regular.capsule | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 555 | glass.clear.capsule | ink.height | 47 | 47 | 0 | 0 | dark/flat |
| 556 | glass.clear.capsule | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 557 | glass.clear.capsule | ink.width | 181 | 181 | 0 | 0 | dark/flat |
| 558 | glass.clear.capsule | width | 484 | 484 | 0 | 0 | dark/flat |
| 559 | glass.clear.capsule | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 560 | glass.clear.capsule | ink.colour | (255, 255, 255) | (255, 255, 255) | 0 | 0 | dark/flat |
| 561 | glass.regular.circle | height | 192 | 192 | 0 | 0 | dark/flat |
| 562 | glass.regular.circle | width | 196 | 196 | 0 | 0 | dark/flat |
| 563 | glass.clear.circle | shadow.reach | 0 | 0 | 0 | 0 | dark/flat |
| 564 | glass.clear.circle | width | 196 | 196 | 0 | 0 | dark/flat |
| 565 | glass.clear.circle | shadow.depth | 0 | 0 | 0 | 0 | dark/flat |
| 566 | form.grouped | width | 1110 | 1110 | 0 | 0 | dark/flat |
| 567 | toolbar.leading | height | 132 | 132 | 0 | 0 | dark/flat |
| 568 | toolbar.leading | width | 136 | 136 | 0 | 0 | dark/flat |
| 569 | toolbar.trailing | height | 132 | 132 | 0 | 0 | dark/flat |
| 570 | tabbar | width | 1084 | 1084 | 0 | 0 | dark/flat |
| 571 | sheet | height | 1353 | 1353 | 0 | 0 | dark/flat/sheet |
| 572 | sheet | shadow.reach | 12 | 12 | 0 | 0 | dark/flat/sheet |
| 573 | sheet | width | 1158 | 1158 | 0 | 0 | dark/flat/sheet |
| 574 | alert | height | 456 | 456 | 0 | 0 | dark/flat/alert |
| 575 | alert | shadow.reach | 12 | 12 | 0 | 0 | dark/flat/alert |
| 576 | alert | width | 960 | 960 | 0 | 0 | dark/flat/alert |
| 577 | dialog | shadow.reach | 12 | 12 | 0 | 0 | dark/flat/dialog |
| 578 | dialog | width | 720 | 720 | 0 | 0 | dark/flat/dialog |
| 579 | menu | height | 753 | 753 | 0 | 0 | dark/flat/menu |
| 580 | menu | width | 750 | 750 | 0 | 0 | dark/flat/menu |
| 581 | press.button.glass | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 582 | press.button.glassProminent | ink.height | 37 | 37 | 0 | 0 | dark/flat |
| 583 | press.slider | width | 900 | 900 | 0 | 0 | dark/flat |
| 584 | press.slider [drag.slider] | width | 900 | 900 | 0 | 0 | dark/flat/drag.slider |

## Per slot (flat backdrop)

| slot | theme | box N / W | radius N / W | ink h N / W | stroke N / W | body N / W (ΔE) | edge top rows 0–3 N / W | shadow N / W | opacity N / W |
|---|---|---|---|---|---|---|---|---|---|
| button.glass.mini | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.small | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.regular | dark | 229×103 / 232×102 | 50.81 / 49.77 | 37 / 37 | 3.664 / 3.65 | (133, 133, 133) / (133, 133, 133) (0.06) | (37, 32, 22, 9) / (37, 32, 22, 9) | -2 / 0 | – / – |
| button.glassProminent.mini | dark | 201×84 / – | 40.79 / – | 33 / – | 3.228 / – | – | (34, 27, 18, 8) / – | -2 / – | – / – |
| button.glassProminent.small | dark | 201×84 / – | 40.79 / – | 33 / – | 3.228 / – | – | (34, 27, 18, 8) / – | -2 / – | – / – |
| button.glassProminent.regular | dark | 229×103 / 232×102 | 50.62 / 49.72 | 37 / 37 | 3.661 / 3.65 | (19, 151, 251) / (0, 136, 255) (5.38) | (33, 28, 18, 8) / (0, 0, 0, 0) | -2 / 0 | – / – |
| button.bordered.mini | dark | 130×33 / – | – / – | 33 / – | 1.354 / – | – | (0, 0, -3, -3) / – | -2.8 / – | – / – |
| button.bordered.small | dark | 130×33 / – | – / – | 33 / – | 1.354 / – | – | (0, 0, -3, -3) / – | -2.8 / – | – / – |
| button.bordered.regular | dark | 146×37 / 146×37 | – / – | 37 / 37 | 1.326 / 1.369 | (125, 125, 128) / (124, 128, 132) (2.26) | (0, 0, -2, -2) / (0, 0, -8, -11) | -2.8 / -0.6 | – / – |
| button.borderedProminent.mini | dark | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.small | dark | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, -0, -0, -0) / – | 0 / – | – / – |
| button.borderedProminent.regular | dark | 225×103 / 232×102 | 50.21 / 49.72 | 37 / 37 | 3.657 / 3.65 | (0, 145, 255) / (0, 136, 255) (3.21) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | dark | 145×37 / – | – / – | 37 / – | 1.317 / – | – | (0, 0, 75, 95) / – | 0 / – | – / – |
| button.plain.small | dark | 145×37 / – | – / – | 37 / – | 1.317 / – | – | (0, 0, 75, 95) / – | 0 / – | – / – |
| button.plain.regular | dark | 145×37 / 146×37 | – / – | 37 / 37 | 1.317 / 1.365 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 75, 95) / (0, 0, 91, 114) | 0 / 0 | – / – |
| button.glass.destructive.mini | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.destructive.small | dark | 201×84 / – | 40.97 / – | 33 / – | 3.23 / – | – | (40, 32, 22, 9) / – | -2 / – | – / – |
| button.glass.destructive.regular | dark | 229×103 / 232×102 | 50.81 / 49.77 | 37 / 37 | 3.664 / 3.65 | (133, 133, 133) / (133, 133, 133) (0.06) | (37, 32, 22, 9) / (37, 32, 22, 9) | -2 / 0 | – / – |
| button.glass.disabled.mini | dark | 201×84 / – | 40.97 / – | 31 / – | 3.112 / – | – | (40, 32, 22, 9) / – | -2 / – | 0.673 / – |
| button.glass.disabled.small | dark | 201×84 / – | 40.97 / – | 31 / – | 3.112 / – | – | (40, 32, 22, 9) / – | -2 / – | 0.673 / – |
| button.glass.disabled.regular | dark | 229×103 / 232×102 | 50.81 / 49.77 | 36 / 36 | 3.615 / 3.636 | (133, 133, 133) / (133, 133, 133) (0.06) | (37, 32, 22, 9) / (37, 32, 22, 9) | -2 / 0 | 0.677 / 0.676 |
| button.glassProminent.disabled.mini | dark | 201×84 / – | 40.94 / – | 31 / – | 3.112 / – | – | (39, 31, 21, 9) / – | -2 / – | 0.137 / – |
| button.glassProminent.disabled.small | dark | 201×84 / – | 40.94 / – | 31 / – | 3.112 / – | – | (39, 31, 21, 9) / – | -2 / – | 0.137 / – |
| button.glassProminent.disabled.regular | dark | 229×103 / 232×102 | 50.79 / 49.77 | 36 / 36 | 3.615 / 3.636 | (137, 137, 137) / (133, 133, 133) (1.39) | (36, 32, 22, 9) / (37, 32, 22, 9) | -2 / 0 | 0.131 / 0.098 |
| button.glass.large | dark | 277×151 / 278×150 | 75.04 / 74.5 | 37 / 37 | 3.657 / 3.664 | (133, 133, 133) / (133, 133, 133) (0.09) | (29, 32, 24, 12) / (35, 32, 22, 9) | -2 / 0 | – / – |
| button.glass.extraLarge | dark | 277×151 / – | 75.04 / – | 37 / – | 3.657 / – | – | (29, 32, 24, 12) / – | -2 / – | – / – |
| button.glassProminent.large | dark | 277×151 / 278×150 | 74.92 / 74.34 | 37 / 37 | 3.657 / 3.665 | (20, 151, 251) / (0, 136, 255) (5.34) | (26, 28, 21, 10) / (-1, -0, -0, -0) | -2 / 0 | – / – |
| button.glassProminent.extraLarge | dark | 277×151 / – | 74.92 / – | 37 / – | 3.657 / – | – | (26, 28, 21, 10) / – | -2 / – | – / – |
| button.bordered.large | dark | 146×37 / 145×37 | – / – | 37 / 37 | 1.326 / 1.367 | (125, 125, 128) / (124, 128, 132) (2.26) | (0, 0, -2, -2) / (0, 0, -7, -9) | -2.8 / -0.6 | – / – |
| button.bordered.extraLarge | dark | 146×37 / – | – / – | 37 / – | 1.326 / – | – | (0, 0, -2, -2) / – | -2.8 / – | – / – |
| button.borderedProminent.large | dark | 273×151 / 278×150 | 74.5 / 74.34 | 37 / 37 | 3.657 / 3.665 | (0, 145, 255) / (0, 136, 255) (3.21) | (1, 0, 0, 0) / (-1, -0, -0, -0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | dark | 273×151 / – | 74.5 / – | 37 / – | 3.657 / – | – | (1, 0, 0, 0) / – | 0 / – | – / – |
| button.plain.large | dark | 145×37 / 145×37 | – / – | 37 / 37 | 1.317 / 1.364 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 75, 95) / (0, 0, 82, 103) | 0 / 0 | – / – |
| button.plain.extraLarge | dark | 145×37 / – | – / – | 37 / – | 1.317 / – | – | (0, 0, 75, 95) / – | 0 / – | – / – |
| button.glass.destructive.large | dark | 277×151 / 278×150 | 75.04 / 74.5 | 37 / 37 | 3.657 / 3.664 | (133, 133, 133) / (133, 133, 133) (0.09) | (29, 32, 24, 12) / (35, 32, 22, 9) | -2 / 0 | – / – |
| button.glass.destructive.extraLarge | dark | 277×151 / – | 75.04 / – | 37 / – | 3.657 / – | – | (29, 32, 24, 12) / – | -2 / – | – / – |
| button.glass.disabled.large | dark | 277×151 / 278×150 | 75.04 / 74.5 | 36 / 36 | 3.653 / 3.661 | (133, 133, 133) / (133, 133, 133) (0.1) | (29, 32, 24, 12) / (35, 32, 22, 9) | -2 / 0 | 0.747 / 0.732 |
| button.glass.disabled.extraLarge | dark | 277×151 / – | 75.04 / – | 36 / – | 3.653 / – | – | (29, 32, 24, 12) / – | -2 / – | 0.747 / – |
| button.glassProminent.disabled.large | dark | 277×151 / 278×150 | 75.03 / 74.5 | 36 / 36 | 3.653 / 3.661 | (137, 137, 137) / (133, 133, 133) (1.54) | (28, 31, 24, 12) / (35, 32, 22, 9) | -2 / 0 | 0.111 / 0.074 |
| button.glassProminent.disabled.extraLarge | dark | 277×151 / – | 75.03 / – | 36 / – | 3.653 / – | – | (28, 31, 24, 12) / – | -2 / – | 0.111 / – |
| toggle.switch.off | dark | 189×84 / 189×84 | 40.9 / 41.76 | 56 / 56 | 22.28 / 21.989 | (255, 255, 255) / (255, 255, 255) (0) | (-97, -95, -95, -95) / (-104, -104, -105, -105) | 0 / -2.4 | – / – |
| toggle.switch.on | dark | 189×84 / 189×84 | 40.44 / 40.94 | 56 / 56 | 22.28 / 22.235 | (255, 255, 255) / (255, 255, 255) (0) | (-90, -89, -89, -89) / (-89, -89, -90, -90) | 0 / -2.4 | – / – |
| toggle.switch.disabled | dark | 189×84 / 189×84 | 40.73 / 41.27 | 56 / 56 | 22.282 / 22.095 | (192, 192, 192) / (179, 179, 179) (3.46) | (-45, -45, -45, -45) / (-35, -36, -36, -36) | 0 / -0.9 | 0.505 / 0.404 |
| slider | dark | 900×88 / 900×67 | – / – | 72 / 60 | 23.469 / 18.131 | (140, 140, 140) / (141, 141, 141) (0.39) | (-16, -16, -16, -17) / (-19, -22, 56, 72) | -0.9 / -0.3 | – / – |
| slider.disabled | dark | 900×72 / 900×63 | – / – | 72 / 60 | 24.674 / 18.576 | (134, 134, 134) / (134, 134, 134) (0) | (39, 54, 54, 56) / (43, 48, 44, 46) | -1 / -0.4 | 0.611 / 0.525 |
| picker.segmented | dark | 416×84 / 418×84 | – / – | 30 / 30 | 3.329 / 3.201 | (157, 157, 162) / (156, 156, 162) (0.57) | (-5, -1, 0, 0) / (-1, 0, 0, 1) | -2.8 / -2.8 | – / – |
| picker.segmented.disabled | dark | 416×84 / 418×84 | – / – | 29 / 28 | 3.182 / 2.599 | (143, 143, 146) / (138, 138, 142) (1.76) | (-2, -0, 0, 0) / (-0, 0, 0, 0) | -1.9 / -2.8 | 0.523 / 0.467 |
| picker.menu | dark | 240×47 / 238×47 | – / – | 47 / 47 | 1.59 / 1.676 | (128, 128, 128) / (128, 128, 128) (0) | (-4, -5, -5, -5) / (-7, -10, -10, -10) | 0 / 0 | – / – |
| picker.menu.disabled | dark | 240×47 / 238×47 | – / – | – / – | – / – | (144, 144, 146) / (145, 145, 146) (0.13) | (3, 8, 6, 7) / (3, 7, 5, 7) | 0 / 0 | 0.274 / 0.272 |
| stepper | dark | 279×96 / 289×96 | 49.18 / 46.82 | 39 / 32 | 4.666 / 4.293 | (136, 136, 137) / (133, 133, 133) (1.33) | (-0, -0, -0, -0) / (37, 32, 22, 9) | 0 / 0 | – / – |
| button.glass.cjk | dark | 279×102 / 283×102 | 50.14 / 49.79 | 46 / 46 | 3.33 / 3.337 | (133, 133, 133) / (133, 133, 133) (0.03) | (42, 31, 21, 9) / (37, 32, 22, 9) | -2 / 0 | – / – |
| textfield.roundedBorder | dark | 900×102 / 900×102 | 13.31 / 13.74 | 37 / 37 | 3.354 / 3.365 | (0, 0, 0) / (0, 0, 0) (0) | (51, 0, 0, 0) / (51, 0, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | dark | 900×102 / 900×102 | 13.31 / 13.74 | 37 / 37 | 3.516 / 3.469 | (0, 0, 0) / (0, 0, 0) (0) | (51, 0, 0, 0) / (51, 0, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | dark | 93×37 / – | – / – | 37 / – | 1.164 / – | – | (119, 127, 127, 127) / – | 0 / – | – / – |
| textfield.cjk | dark | 510×102 / 510×102 | 13.31 / 13.74 | 49 / 49 | 3.241 / 3.226 | (0, 0, 0) / (0, 0, 0) (0) | (51, 0, 0, 0) / (51, 0, 0, 0) | 0 / 0 | – / – |
| label.cjk | dark | 412×51 / 412×51 | – / – | 51 / 51 | 1.241 / 1.267 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 0, 75) / (0, 0, 0, 92) | 0 / 0 | – / – |
| glass.regular.rect | dark | 484×320 / 480×300 | 55.86 / 47.39 | 48 / 48 | 3.512 / 3.518 | (119, 119, 119) / (147, 147, 147) (10.27) | (0, 40, 28, 19) / (15, 26, 15, 4) | -5 / 0 | – / – |
| glass.clear.rect | dark | 484×300 / 480×300 | 47.39 / 47.39 | 39 / 39 | 3.395 / 3.422 | (154, 154, 154) / (147, 147, 147) (2.27) | (101, 101, 72, 30) / (15, 26, 15, 4) | 0 / 0 | – / – |
| glass.regular.capsule | dark | 484×132 / 484×132 | 65.35 / 64.8 | 47 / 47 | 3.392 / 3.391 | (133, 133, 133) / (133, 133, 133) (0.09) | (44, 31, 21, 9) / (37, 32, 22, 9) | -2 / 0 | – / – |
| glass.clear.capsule | dark | 484×132 / 484×132 | 65.37 / 64.8 | 47 / 47 | 3.386 / 3.391 | (154, 154, 154) / (133, 133, 133) (7.15) | (101, 101, 72, 30) / (37, 32, 22, 9) | 0 / 0 | – / – |
| glass.regular.circle | dark | 196×192 / 196×192 | 94.6 / 94.86 | – / – | – / – | (134, 134, 134) / (133, 133, 133) (0.19) | (22, 28, 24, 16) / (-8, 15, 18, 13) | -1.7 / 0 | – / – |
| glass.clear.circle | dark | 196×192 / 196×192 | 94.54 / 94.86 | – / – | – / – | (154, 154, 154) / (133, 133, 133) (7.15) | (61, 81, 78, 54) / (-8, 15, 18, 13) | 0 / 0 | – / – |
| glass.container.fusion | dark | 406×192 / 402×192 | 94.62 / 95.62 | – / – | – / – | (133, 133, 133) / (137, 137, 137) (1.37) | (18, 28, 25, 18) / (3, 9, 9, 5) | -0.9 / 0 | – / – |
| form.grouped | dark | 1110×549 / 1110×550 | 198.19 / 199.24 | 341 / 341 | 8.218 / 8.689 | (29, 29, 31) / (28, 28, 30) (0.13) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| toolbar.leading | dark | 136×132 / 136×132 | 64.42 / 64.8 | 60 / 44 | 5.064 / 6.09 | (133, 133, 133) / (133, 133, 133) (0.06) | (22, 28, 24, 14) / (-4, 15, 15, 12) | -1.7 / 0 | – / – |
| toolbar.trailing | dark | 312×132 / 280×132 | 65.35 / 64.8 | 64 / 50 | 4.66 / 4.398 | (133, 133, 133) / (133, 133, 133) (0.11) | (38, 32, 21, 9) / (37, 32, 22, 9) | -2 / 0 | – / – |
| searchbar | dark | 239×50 / 236×51 | – / – | 50 / 50 | 1.24 / 1.247 | (126, 126, 128) / (125, 125, 128) (0.68) | (0, 0, 0, 0) / (0, 0, 0, 0) | -1.9 / -2.8 | – / – |
| tabbar | dark | 1084×186 / 1084×210 | 92.76 / 104.01 | 111 / 97 | 6.797 / 3.417 | (125, 125, 125) / (136, 136, 136) (4.3) | (52, 39, 29, 17) / (34, 29, 19, 6) | -2 / 0 | – / – |
| sheet (sheet) | dark | 1158×1353 / 1158×1353 | 132.06 / 128.93 | 46 / 48 | 3.298 / 3.399 | (87, 87, 87) / (84, 84, 84) (0.97) | (36, 35, 23, 9) / (40, 28, 18, 6) | -7.5 / -7 | – / – |
| alert (alert) | dark | 960×456 / 960×456 | 99.46 / 101.92 | 280 / 302 | 5.648 / 5.109 | (93, 93, 93) / (94, 94, 94) (0.27) | (36, 23, 12, -1) / (30, 18, 8, -4) | -7.3 / -6.9 | – / – |
| dialog (dialog) | dark | 720×625 / 720×624 | – / 102.46 | 539 / 416 | 4.864 / 4.427 | (144, 144, 144) / (138, 138, 138) (2.1) | (20, 8, 0, 0) / (26, 14, 4, -8) | -14 / -13.7 | – / – |
| menu (menu) | dark | 750×753 / 750×753 | – / 104.14 | 721 / 363 | 3.385 / 3.431 | (116, 116, 116) / (122, 122, 122) (2.34) | (40, 28, 18, 6) / (40, 28, 18, 6) | -12.7 / -13.5 | – / – |
| press.button.glass | dark | 277×151 / 278×150 | 75.04 / 74.5 | 37 / 37 | 3.657 / 3.664 | (133, 133, 133) / (133, 133, 133) (0.09) | (29, 32, 24, 12) / (35, 32, 22, 9) | -2 / 0 | – / – |
| press.button.glassProminent | dark | 277×151 / 278×150 | 74.92 / 74.34 | 37 / 37 | 3.657 / 3.665 | (20, 151, 251) / (0, 136, 255) (5.34) | (26, 28, 21, 10) / (-1, -0, -0, -0) | -2 / 0 | – / – |
| press.toggle.switch | dark | 189×84 / 189×84 | 40.44 / 40.96 | 56 / 56 | 22.28 / 22.235 | (255, 255, 255) / (255, 255, 255) (0) | (-90, -89, -89, -89) / (-89, -89, -90, -90) | 0 / -2.4 | – / – |
| press.slider | dark | 900×88 / 900×67 | – / – | 72 / 60 | 23.469 / 18.132 | (140, 140, 140) / (141, 141, 141) (0.39) | (-16, -16, -16, -17) / (-19, -22, 56, 72) | -0.9 / -0.3 | – / – |
| press.segmented | dark | 416×84 / 418×84 | – / – | 30 / 30 | 3.329 / 3.201 | (157, 157, 162) / (156, 156, 162) (0.57) | (-5, -1, 0, 0) / (-1, 0, 0, 1) | -2.8 / -2.8 | – / – |
| press.button.glass (press.button.glass) | dark | 325×179 / 328×176 | 90.15 / 87.57 | 43 / 43 | 4.53 / 4.354 | (182, 182, 182) / (179, 179, 179) (1.01) | (-45, 16, 21, 16) / (-13, 16, 12, 5) | -2 / 0 | – / – |
| press.button.glassProminent (press.button.glassProminent) | dark | 325×179 / 328×176 | 90.03 / 87.53 | 43 / 43 | 4.503 / 4.4 | (91, 197, 255) / (96, 180, 255) (6.32) | (-42, 13, 18, 14) / (-22, -6, -6, -6) | -2 / 0 | – / – |
| press.toggle.switch (press.toggle.switch) | dark | 226×152 / 225×151 | 86.73 / 85.9 | 102 / 101 | 12.04 / 15.302 | (49, 192, 84) / (63, 209, 99) (4.52) | (-57, -60, -18, 2) / (-39, -35, 54, 44) | -3.5 / -4.1 | – / – |
| press.slider (drag.slider) | dark | 900×149 / 900×140 | – / – | 114 / 99 | 10.808 / 5.972 | (129, 129, 129) / (128, 128, 128) (0.63) | (-12, -37, -30, 5) / (-4, -4, -5, -6) | -0.9 / -0.8 | – / – |
| press.segmented (press.segmented) | dark | 416×157 / 418×156 | – / – | 136 / 133 | 3.63 / 2.742 | (123, 123, 125) / (124, 124, 125) (0.24) | (-30, -30, 0, 15) / (13, 91, 100, 87) | -3.8 / -4 | – / – |
| button.glass.mini | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.small | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.regular | light | 229×107 / 232×106 | 54.06 / 52.81 | 37 / 37 | 3.665 / 3.65 | (193, 193, 193) / (192, 192, 192) (0.33) | (-78, -89, 23, 26) / (-88, -88, 21, 25) | -2 / 0 | – / – |
| button.glassProminent.mini | light | 201×88 / – | 43.92 / – | 33 / – | 3.23 / – | – | (-3, -18, 38, 31) / – | -2 / – | – / – |
| button.glassProminent.small | light | 201×88 / – | 43.92 / – | 33 / – | 3.23 / – | – | (-3, -18, 38, 31) / – | -2 / – | – / – |
| button.glassProminent.regular | light | 229×107 / 232×106 | 53.6 / 52.81 | 37 / 37 | 3.659 / 3.65 | (0, 121, 231) / (0, 122, 255) (3.22) | (-1, -18, 36, 32) / (-2, -2, 0, 0) | -2 / 0 | – / – |
| button.bordered.mini | light | 130×33 / – | – / – | 33 / – | 1.358 / – | – | (0, 0, -9, -11) / – | -0.9 / – | – / – |
| button.bordered.small | light | 130×33 / – | – / – | 33 / – | 1.358 / – | – | (0, 0, -9, -11) / – | -0.9 / – | – / – |
| button.bordered.regular | light | 146×37 / 146×37 | – / – | 37 / 37 | 1.32 / 1.369 | (127, 127, 128) / (124, 128, 132) (2.35) | (0, 0, -7, -8) / (0, 0, -16, -20) | -0.9 / -0.6 | – / – |
| button.borderedProminent.mini | light | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.borderedProminent.small | light | 197×84 / – | 40.44 / – | 33 / – | 3.227 / – | – | (0, 0, 0, 0) / – | 0 / – | – / – |
| button.borderedProminent.regular | light | 225×103 / 232×106 | 50.21 / 52.81 | 37 / 37 | 3.657 / 3.65 | (0, 136, 255) / (0, 122, 255) (5.04) | (1, 0, 0, 0) / (-2, -2, 0, 0) | 0 / 0 | – / – |
| button.plain.mini | light | 145×37 / – | – / – | 37 / – | 1.325 / – | – | (0, 0, -76, -96) / – | 0 / – | – / – |
| button.plain.small | light | 145×37 / – | – / – | 37 / – | 1.325 / – | – | (0, 0, -76, -96) / – | 0 / – | – / – |
| button.plain.regular | light | 145×37 / 146×37 | – / – | 37 / 37 | 1.325 / 1.367 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, -76, -96) / (0, 0, -91, -115) | 0 / 0 | – / – |
| button.glass.destructive.mini | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.destructive.small | light | 201×88 / – | 44.32 / – | 33 / – | 3.228 / – | – | (-78, -89, 29, 26) / – | -2 / – | – / – |
| button.glass.destructive.regular | light | 229×107 / 232×106 | 54.06 / 52.81 | 37 / 37 | 3.665 / 3.655 | (193, 193, 193) / (192, 192, 192) (0.33) | (-78, -89, 23, 26) / (-88, -88, 21, 25) | -2 / 0 | – / – |
| button.glass.disabled.mini | light | 201×88 / – | 44.32 / – | 32 / – | 3.196 / – | – | (-78, -89, 29, 26) / – | -2 / – | 0.874 / – |
| button.glass.disabled.small | light | 201×88 / – | 44.32 / – | 32 / – | 3.196 / – | – | (-78, -89, 29, 26) / – | -2 / – | 0.874 / – |
| button.glass.disabled.regular | light | 229×107 / 232×106 | 54.06 / 52.81 | 36 / 36 | 3.618 / 3.644 | (193, 193, 193) / (192, 192, 192) (0.33) | (-78, -89, 23, 26) / (-88, -88, 21, 25) | -2 / 0 | 0.882 / 0.882 |
| button.glassProminent.disabled.mini | light | 201×88 / – | 44.41 / – | 32 / – | 3.204 / – | – | (-62, -67, 31, 27) / – | -2 / – | 0.391 / – |
| button.glassProminent.disabled.small | light | 201×88 / – | 44.41 / – | 32 / – | 3.204 / – | – | (-62, -67, 31, 27) / – | -2 / – | 0.391 / – |
| button.glassProminent.disabled.regular | light | 229×107 / 232×106 | 54.17 / 52.81 | 36 / 36 | 3.581 / 3.644 | (180, 180, 180) / (192, 192, 192) (3.15) | (-62, -67, 26, 28) / (-88, -88, 21, 25) | -2 / 0 | 0.392 / 0.481 |
| button.glass.large | light | 277×155 / 278×154 | 78.38 / 77.23 | 37 / 37 | 3.658 / 3.665 | (194, 194, 194) / (192, 192, 192) (0.47) | (-78, -88, -9, 22) / (-88, -88, 17, 25) | -2 / 0 | – / – |
| button.glass.extraLarge | light | 277×155 / – | 78.38 / – | 37 / – | 3.658 / – | – | (-78, -88, -9, 22) / – | -2 / – | – / – |
| button.glassProminent.large | light | 277×155 / 278×154 | 77.92 / 77.2 | 37 / 37 | 3.657 / 3.665 | (0, 121, 231) / (0, 122, 255) (3.22) | (1, -14, 20, 31) / (-1, -2, -1, -0) | -2 / 0 | – / – |
| button.glassProminent.extraLarge | light | 277×155 / – | 77.92 / – | 37 / – | 3.657 / – | – | (1, -14, 20, 31) / – | -2 / – | – / – |
| button.bordered.large | light | 146×37 / 145×37 | – / – | 37 / 37 | 1.32 / 1.367 | (127, 127, 128) / (124, 128, 132) (2.35) | (0, 0, -7, -8) / (0, 0, -13, -16) | -0.9 / -0.6 | – / – |
| button.bordered.extraLarge | light | 146×37 / – | – / – | 37 / – | 1.32 / – | – | (0, 0, -7, -8) / – | -0.9 / – | – / – |
| button.borderedProminent.large | light | 273×151 / 278×154 | 74.5 / 77.2 | 37 / 37 | 3.657 / 3.665 | (0, 136, 255) / (0, 122, 255) (5.04) | (3, 0, 0, 0) / (-1, -2, -1, -0) | 0 / 0 | – / – |
| button.borderedProminent.extraLarge | light | 273×151 / – | 74.5 / – | 37 / – | 3.657 / – | – | (3, 0, 0, 0) / – | 0 / – | – / – |
| button.plain.large | light | 145×37 / 145×37 | – / – | 37 / 37 | 1.325 / 1.364 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, -76, -96) / (0, 0, -82, -104) | 0 / 0 | – / – |
| button.plain.extraLarge | light | 145×37 / – | – / – | 37 / – | 1.325 / – | – | (0, 0, -76, -96) / – | 0 / – | – / – |
| button.glass.destructive.large | light | 277×155 / 278×154 | 78.38 / 77.23 | 37 / 37 | 3.658 / 3.67 | (194, 194, 194) / (192, 192, 192) (0.47) | (-78, -88, -9, 22) / (-88, -88, 17, 25) | -2 / 0 | – / – |
| button.glass.destructive.extraLarge | light | 277×155 / – | 78.38 / – | 37 / – | 3.658 / – | – | (-78, -88, -9, 22) / – | -2 / – | – / – |
| button.glass.disabled.large | light | 277×155 / 278×154 | 78.38 / 77.23 | 36 / 36 | 3.66 / 3.668 | (194, 194, 194) / (192, 192, 192) (0.47) | (-78, -88, -9, 22) / (-88, -88, 17, 25) | -2 / 0 | 0.93 / 0.929 |
| button.glass.disabled.extraLarge | light | 277×155 / – | 78.38 / – | 36 / – | 3.66 / – | – | (-78, -88, -9, 22) / – | -2 / – | 0.93 / – |
| button.glassProminent.disabled.large | light | 277×155 / 278×154 | 78.46 / 77.23 | 36 / 36 | 3.66 / 3.668 | (181, 181, 181) / (192, 192, 192) (2.99) | (-63, -67, -1, 24) / (-88, -88, 17, 25) | -2 / 0 | 0.401 / 0.489 |
| button.glassProminent.disabled.extraLarge | light | 277×155 / – | 78.46 / – | 36 / – | 3.66 / – | – | (-63, -67, -1, 24) / – | -2 / – | 0.401 / – |
| toggle.switch.off | light | 189×84 / 189×84 | 41.63 / 41.56 | 56 / 56 | 22.28 / 22.21 | (255, 255, 255) / (255, 255, 255) (0) | (-146, -147, -147, -147) / (-143, -143, -144, -144) | 0 / -2.4 | – / – |
| toggle.switch.on | light | 189×84 / 189×84 | 40.44 / 40.94 | 56 / 56 | 22.28 / 22.234 | (255, 255, 255) / (255, 255, 255) (0) | (-98, -95, -95, -95) / (-95, -96, -96, -97) | 0 / -2.4 | – / – |
| toggle.switch.disabled | light | 189×84 / 189×84 | 40.76 / 41.33 | 56 / 56 | 22.281 / 22.329 | (192, 192, 192) / (179, 179, 179) (3.46) | (-49, -48, -48, -48) / (-38, -38, -38, -39) | 0 / -0.9 | 0.502 / 0.403 |
| slider | light | 900×88 / 900×67 | – / – | 72 / 60 | 24.491 / 21.222 | (115, 115, 115) / (116, 116, 116) (0.44) | (6, 6, 6, 6) / (6, 3, 89, 110) | -0.9 / -0.5 | – / – |
| slider.disabled | light | 900×72 / 899×62 | – / – | 72 / 60 | 27.495 / 21.921 | (122, 122, 122) / (122, 122, 122) (0.03) | (51, 66, 67, 68) / (58, 65, 65, 68) | -1 / -0.4 | 0.607 / 0.539 |
| picker.segmented | light | 416×84 / 418×84 | – / – | 84 / 84 | 3.215 / 2.892 | (126, 126, 127) / (126, 126, 128) (0.6) | (101, 121, 123, 124) / (118, 125, 125, 125) | -1.9 / -1.9 | – / – |
| picker.segmented.disabled | light | 416×84 / 418×84 | – / – | 84 / 84 | 3.485 / 2.025 | (127, 127, 128) / (126, 126, 128) (0.69) | (52, 61, 62, 62) / (50, 53, 54, 54) | -0.9 / -1.9 | 0.503 / 0.409 |
| picker.menu | light | 240×47 / 238×47 | – / – | 47 / 47 | 1.59 / 1.676 | (128, 128, 128) / (128, 128, 128) (0) | (-7, -10, -10, -10) / (-13, -19, -17, -18) | 0 / 0 | – / – |
| picker.menu.disabled | light | 240×47 / 238×47 | – / – | – / – | – / – | (118, 118, 119) / (117, 117, 118) (0.2) | (-2, -7, -6, -5) / (-2, -7, -5, -6) | 0 / 0 | 0.158 / 0.165 |
| stepper | light | 279×96 / 289×100 | 50.39 / 49.84 | 39 / 32 | 4.666 / 4.294 | (122, 122, 123) / (192, 192, 192) (21.97) | (0, 0, 0, 0) / (-88, -88, 21, 25) | 0 / 0 | – / – |
| button.glass.cjk | light | 279×106 / 283×106 | 53.5 / 52.81 | 47 / 72 | 3.334 / 3.314 | (194, 194, 194) / (192, 192, 192) (0.37) | (-79, -90, 33, 26) / (-88, -88, 21, 25) | -2 / 0 | – / – |
| textfield.roundedBorder | light | 900×102 / 900×102 | 13.31 / 13.91 | 37 / 37 | 3.354 / 3.365 | (255, 255, 255) / (255, 255, 255) (0) | (-51, 0, 0, 0) / (-51, 0, 0, 0) | 0 / 0 | – / – |
| textfield.roundedBorder.placeholder | light | 900×102 / 900×102 | 13.31 / 13.91 | 37 / 37 | 3.515 / 3.498 | (255, 255, 255) / (255, 255, 255) (0) | (-51, 0, 0, 0) / (-51, 0, 0, 0) | 0 / 0 | – / – |
| textfield.automatic | light | 93×37 / – | – / – | 37 / – | 1.17 / – | – | (-119, -128, -128, -128) / – | 0 / – | – / – |
| textfield.cjk | light | 510×102 / 510×102 | 13.31 / 13.91 | 49 / 49 | 3.241 / 3.226 | (255, 255, 255) / (255, 255, 255) (0) | (-51, 0, 0, 0) / (-51, 0, 0, 0) | 0 / 0 | – / – |
| label.cjk | light | 412×51 / 412×51 | – / – | 51 / 51 | 1.243 / 1.271 | (128, 128, 128) / (128, 128, 128) (0) | (0, 0, 0, -75) / (0, 0, 0, -75) | 0 / 0 | – / – |
| glass.regular.rect | light | 484×304 / 480×300 | 51.17 / 47.39 | 48 / 48 | 3.512 / 3.524 | (198, 198, 198) / (147, 147, 147) (14.57) | (-85, -95, 30, 22) / (15, 26, 15, 4) | -5 / 0 | – / – |
| glass.clear.rect | light | 484×300 / 480×300 | 47.39 / 47.39 | 39 / 39 | 3.396 / 3.422 | (154, 154, 154) / (147, 147, 147) (2.27) | (101, 101, 72, 30) / (15, 26, 15, 4) | 0 / 0 | – / – |
| glass.regular.capsule | light | 484×136 / 484×136 | 68.62 / 67.69 | 47 / 47 | 3.388 / 3.392 | (194, 194, 194) / (192, 192, 192) (0.46) | (-80, -90, 35, 25) / (-88, -88, 21, 25) | -2 / 0 | – / – |
| glass.clear.capsule | light | 484×132 / 484×136 | 65.37 / 67.69 | 47 / 47 | 3.387 / 3.392 | (154, 154, 154) / (192, 192, 192) (10.81) | (101, 101, 72, 30) / (-88, -88, 21, 25) | 0 / 0 | – / – |
| glass.regular.circle | light | 196×196 / 196×196 | 97.8 / 97.73 | – / – | – / – | (194, 194, 194) / (192, 192, 192) (0.57) | (-77, -87, -38, -13) / (-80, -85, -66, -26) | -1.6 / 0 | – / – |
| glass.clear.circle | light | 196×192 / 196×196 | 94.54 / 97.73 | – / – | – / – | (154, 154, 154) / (192, 192, 192) (10.81) | (61, 81, 78, 54) / (-80, -85, -66, -26) | 0 / 0 | – / – |
| glass.container.fusion | light | 406×196 / 402×192 | 97.81 / 95.62 | 132 / – | 2.068 / – | (194, 194, 194) / (137, 137, 137) (16.94) | (-75, -86, -49, -18) / (3, 9, 9, 5) | -0.9 / 0 | – / – |
| form.grouped | light | 1110×549 / 1110×549 | 198.23 / 197.97 | 341 / 341 | 6.685 / 5.589 | (254, 254, 254) / (255, 255, 255) (0.06) | (0, 0, 0, 0) / (0, 0, 0, 0) | 0 / 0 | – / – |
| toolbar.leading | light | 136×136 / 136×136 | 67.65 / 67.69 | 60 / 46 | 4.889 / 6.087 | (193, 193, 193) / (192, 192, 192) (0.31) | (-77, -86, -37, -12) / (-82, -86, -60, -25) | -1.6 / 0 | – / – |
| toolbar.trailing | light | 312×136 / 280×136 | 68.62 / 67.69 | 64 / 50 | 4.567 / 4.394 | (194, 194, 194) / (192, 192, 192) (0.49) | (-79, -90, 26, 26) / (-88, -88, 21, 25) | -2 / 0 | – / – |
| searchbar | light | 239×50 / 236×51 | – / – | 50 / 50 | 5.796 / 5.607 | (127, 127, 128) / (126, 126, 128) (0.69) | (0, 0, 0, 0) / (0, 0, 0, 0) | -0.9 / -1.9 | – / – |
| tabbar | light | 1084×190 / 1084×214 | 96.07 / 106.89 | 112 / 98 | 6.59 / 3.619 | (188, 188, 188) / (189, 189, 190) (0.54) | (-74, -84, 41, 31) / (-85, -85, 24, 28) | -2 / 0 | – / – |
| sheet (sheet) | light | 1158×1353 / 1158×1353 | 129.6 / 103.34 | 46 / 48 | 3.298 / 3.399 | (184, 184, 184) / (188, 188, 188) (1.21) | (18, 23, 14, 5) / (28, 20, 12, 4) | -27.5 / -27.9 | – / – |
| alert (alert) | light | 960×456 / 960×456 | 97.95 / 78.05 | 280 / 302 | 3.196 / 3.294 | (179, 179, 179) / (176, 176, 176) (0.74) | (42, 33, 26, 16) / (40, 32, 24, 16) | -27.4 / -27.5 | – / – |
| dialog (dialog) | light | 720×625 / 720×624 | 97.76 / 66.64 | 417 / 416 | 4.856 / 5.925 | (185, 185, 185) / (180, 180, 180) (1.22) | (48, 39, 31, 22) / (48, 40, 32, 24) | -32.2 / -34.3 | – / – |
| menu (menu) | light | 750×753 / 750×753 | 163.85 / 69.92 | 363 / 363 | 3.395 / 3.436 | (203, 203, 203) / (199, 199, 199) (0.97) | (30, 22, 14, 5) / (36, 28, 20, 12) | -31.3 / -33.6 | – / – |
| press.button.glass | light | 277×155 / 278×154 | 78.38 / 77.23 | 37 / 37 | 3.658 / 3.665 | (194, 194, 194) / (192, 192, 192) (0.47) | (-78, -88, -9, 22) / (-88, -88, 17, 25) | -2 / 0 | – / – |
| press.button.glassProminent | light | 277×155 / 278×154 | 77.92 / 77.2 | 37 / 37 | 3.657 / 3.665 | (0, 121, 231) / (0, 122, 255) (3.22) | (1, -14, 20, 31) / (-1, -2, -1, -0) | -2 / 0 | – / – |
| press.toggle.switch | light | 189×84 / 189×84 | 40.44 / 40.97 | 56 / 56 | 22.28 / 22.234 | (255, 255, 255) / (255, 255, 255) (0) | (-98, -95, -95, -95) / (-95, -96, -96, -97) | 0 / -2.4 | – / – |
| press.slider | light | 900×88 / 900×67 | – / – | 72 / 60 | 24.491 / 21.223 | (115, 115, 115) / (116, 116, 116) (0.44) | (6, 6, 6, 6) / (6, 3, 89, 110) | -0.9 / -0.5 | – / – |
| press.segmented | light | 416×84 / 418×84 | – / – | 84 / 84 | 3.215 / 2.892 | (126, 126, 127) / (126, 126, 128) (0.6) | (101, 121, 123, 124) / (118, 125, 125, 125) | -1.9 / -1.9 | – / – |
| press.button.glass (press.button.glass) | light | 325×181 / 328×180 | 91.12 / 90.19 | 43 / 43 | 4.114 / 4.077 | (223, 223, 223) / (220, 220, 220) (0.73) | (-112, -102, -10, 15) / (-115, -116, -29, 12) | -2 / 0 | – / – |
| press.button.glassProminent (press.button.glassProminent) | light | 325×181 / 328×180 | 90.66 / 90.19 | 43 / 43 | 4.438 / 4.398 | (84, 176, 255) / (112, 180, 255) (3.17) | (-66, -68, -0, 18) / (-67, -68, -29, -6) | -2 / 0 | – / – |
| press.toggle.switch (press.toggle.switch) | light | 219×145 / 217×143 | 80.41 / 78.98 | 97 / 97 | 9.476 / 11.521 | (58, 202, 95) / (69, 202, 102) (1.05) | (-67, -71, -27, -6) / (-34, -30, 63, 48) | -4.1 / -4.3 | – / – |
| press.slider (drag.slider) | light | 900×142 / 900×114 | – / – | 114 / 97 | 13.629 / 5.694 | (127, 127, 127) / (117, 117, 117) (3.84) | (-11, -35, -28, 7) / (5, 113, 124, 86) | -1.2 / -0.9 | – / – |
| press.segmented (press.segmented) | light | 416×157 / 418×156 | – / – | 136 / 133 | 3.491 / 2.865 | (124, 124, 124) / (124, 124, 125) (0.56) | (-31, -30, -0, 14) / (13, 90, 99, 87) | -3.8 / -4 | – / – |
