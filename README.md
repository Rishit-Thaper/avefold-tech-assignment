# Rishit Thaper · Profile Card

A responsive profile card built with plain HTML, CSS, and JavaScript. It presents three areas of experience from Rishit’s résumé across full-stack development, geospatial software, and applied AI.

## Open the page

1. Keep `index.html`, `styles.css`, and `script.js` together in the same folder.
2. Open `index.html` in a modern browser. The page works offline and requires no dependencies or build step.

To serve it over HTTP, run the following from the project folder with Python 3 installed.

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open [the local preview](http://127.0.0.1:8000/). Use `Ctrl+C` in the terminal to stop the server.

## Use the card

- Select an expertise tab to see the skills for that domain. With a keyboard, use `Tab` to enter the tab row, `←` and `→` to switch tabs, and `Home` or `End` to jump to the first or last tab.
- Use **Dark mode** to switch themes. The card starts with your system preference and remembers your selection when browser storage is available.
- The card floats gently on load for a few seconds. It skips the animation when your system requests reduced motion.

## Edit the page

| File | Use |
| --- | --- |
| `index.html` | Edit the name, role, summary, and skill lists. |
| `styles.css` | Adjust the layout, colors, and animation. |
| `script.js` | Change tab behavior or theme preferences. |
