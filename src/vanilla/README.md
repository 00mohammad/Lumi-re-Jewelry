# Vanilla storefront

The root `index.html` remains the static site entry point and loads this app's
JavaScript and CSS only. Keep browser-native ES modules and relative asset paths;
do not import anything from `src/react`.

The current storefront has two JavaScript features and one page stylesheet.
Add files to the other directories only when a concrete responsibility needs
them; their READMEs describe the intended boundaries.
