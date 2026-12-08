#!/bin/sh
# Screenshots the HTML pages from build-showcase.mjs into docs/img.
R=logo-design/scripts/render_png.py
python $R docs/header-light.html -o docs/img/header-light.png --width 1280 --height 360
python $R docs/header-dark.html  -o docs/img/header-dark.png  --width 1280 --height 360
python $R docs/specimen.html     -o docs/img/specimen.png     --width 1280 --height 1076
python $R docs/sizes.html        -o docs/img/sizes.png        --width 1280 --height 526
