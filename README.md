# Awesome resume templates

Resume websites that look nothing like each other. You write your details once, in `resume.js`, and every template fills itself in.

There is nothing to install and no build step. Each template is one HTML file.

**[Try them all in your browser](https://mehulkumars.github.io/awesome-resume-templates/)**

## Showstoppers

For portfolios, creative roles and anyone who'd rather be remembered than skimmed.

[![A wall of 3D blocks spelling a name](previews/pin-board.jpg)](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/pin-board/)

**[Pin board](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/pin-board/)** ([code](templates/showstoppers/pin-board))<br>Your name in thousands of 3D pins that react to the cursor and re-form as you scroll.

| | |
|---|---|
| [![Maquette](previews/maquette.jpg)](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/maquette/)<br>**[Maquette](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/maquette/)** ([code](templates/showstoppers/maquette))<br>Your career as an architect's model. Each job is a storey, as tall as the time you spent there, and the day passes as you scroll. | [![Glass](previews/glass.jpg)](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/glass/)<br>**[Glass](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/glass/)** ([code](templates/showstoppers/glass))<br>Poured glass drifts over your name and projects, bending and splitting what's printed underneath. |
| [![Silk](previews/silk.jpg)](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/silk/)<br>**[Silk](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/silk/)** ([code](templates/showstoppers/silk))<br>Printed banners on simulated cloth. Push them with the cursor; a new one drops in for each project. | [![Marbling](previews/marbling.jpg)](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/marbling/)<br>**[Marbling](https://mehulkumars.github.io/awesome-resume-templates/templates/showstoppers/marbling/)** ([code](templates/showstoppers/marbling))<br>Comb the ink with your cursor and watch it move through your name. Every project gets its own sheet. |

## Professional

For applications, recruiters and printers. No animation.

| | | |
|---|---|---|
| [![Quiet page](previews/quiet-page.jpg)](https://mehulkumars.github.io/awesome-resume-templates/templates/professional/quiet-page/)<br>**[Quiet page](https://mehulkumars.github.io/awesome-resume-templates/templates/professional/quiet-page/)** ([code](templates/professional/quiet-page))<br>One serif typeface, black on white. | [![Side column](previews/side-column.jpg)](https://mehulkumars.github.io/awesome-resume-templates/templates/professional/side-column/)<br>**[Side column](https://mehulkumars.github.io/awesome-resume-templates/templates/professional/side-column/)** ([code](templates/professional/side-column))<br>Contact and skills on the left, history on the right. | [![Wide grid](previews/wide-grid.jpg)](https://mehulkumars.github.io/awesome-resume-templates/templates/professional/wide-grid/)<br>**[Wide grid](https://mehulkumars.github.io/awesome-resume-templates/templates/professional/wide-grid/)** ([code](templates/professional/wide-grid))<br>Big type on a strict grid. |

Tara Iyer, her jobs and her projects are invented.

## Make one yours

1. Get the code:

   ```sh
   git clone https://github.com/MehulKumars/awesome-resume-templates.git
   cd awesome-resume-templates
   ```

2. Open `index.html` in your browser and pick a template.

3. Edit `resume.js` and refresh the page. Leave out anything you don't have; templates skip empty lists.

4. Copy your chosen template into a folder of its own. This step needs [Node.js](https://nodejs.org) 18 or newer:

   ```sh
   node scripts/export.mjs maquette
   ```

   Your site is now in `my-site`. To do it by hand, copy the template's `index.html`, `resume.js` and `shared.js` into one folder and remove every `../../../` from the HTML.

## Put it online

`my-site` is a folder of plain files, so any static host will take it. For GitHub Pages:

1. Create a repository and upload the contents of `my-site`.
2. Open **Settings**, then **Pages**.
3. Under **Branch**, choose `main` and save.

## What goes in `resume.js`

| Field | What it holds |
|---|---|
| `name`, `role`, `summary`, `location`, `email` | Text |
| `links` | `label`, `url` |
| `work` | `company`, `role`, `start`, `end`, `summary`, `points` |
| `projects` | `name`, `kind`, `text`, `stack`, `url`, and `art` for the pin board |
| `openSource` | `name`, `text`, `url` |
| `skills` | `group`, `items` |
| `education` | `school`, `course`, `start`, `end` |

Write dates as `'2024-02'`. Leave out `end` for something you still do.

## Good to know

- Anything in `resume.js` is public once your site is online. Leave out your phone number and home address.
- Templates fill in with JavaScript. If a job site only accepts a document, open Quiet page or Side column, print it and save as PDF.
- Fonts load from Google Fonts. Pin board, Maquette and Silk also load [three.js](https://threejs.org) from cdnjs.
- The showstoppers draw in real time with WebGL. They stay still for visitors who ask for reduced motion, and the text is ordinary HTML that screen readers and search engines can read.
- The pin board spells only your first name if any part of your name has more than 10 letters, so it stays readable.

## Add a template

New designs are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) has the few rules.

## Licence

[MIT](LICENSE)
