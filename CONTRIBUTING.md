# Adding a template

A new template should start from an idea none of the others use. A recoloured version of an existing one is better as a note in your own fork.

1. Create `templates/showstoppers/your-idea/index.html` or `templates/professional/your-idea/index.html`.
2. Load the data before your own script:

   ```html
   <script src="../../../resume.js"></script>
   <script src="../../../shared.js"></script>
   ```

3. Read everything from `CV.R`, and pass all text through `CV.esc` and all links through `CV.href`.
4. Add a 1280 by 800 screenshot to `previews/`, then list the template in `README.md` and `index.html`.

Animated templates should use the `MOTION` helpers in `shared.js`. `MOTION.follow` turns scrolling into a position, `MOTION.words` moves text with it, and `MOTION.run` pauses the drawing off screen and lowers quality on slow devices. If you need the resume as a list of scenes, use `CV.scenes()`, and call `MOTION.plain()` when the browser has no 3D graphics. Tie movement to the scrollbar, not to a timer, so fast scrolling never skips anything.

Before you open a pull request, check that it:

- works at 390 pixels wide with no sideways scrolling
- works with the keyboard, with focus you can see
- stays still when the system asks for reduced motion
- copes with one job, five jobs, no projects and a long name
- uses only art, fonts and code you have the right to share

Professional templates should also print cleanly on A4.
