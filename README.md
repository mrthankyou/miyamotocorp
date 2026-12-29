# Blog

Plain HTML and CSS. There is no framework and no build step.

## Look at it on your computer

Open `index.html` in a browser. If the fonts look different on an article page, run `python3 -m http.server` in this folder and open `http://localhost:8000`.

## Add an article

1. Copy `articles/template.html` and give the copy a short name, like `articles/my-article.html`.
2. Change the title, the date and the text in the copy.
3. In `index.html`, copy one `<article class="post">` block to the top of the list. Change its link, title, date and summary.

## Add a project

1. In `projects.html`, change one `<section class="job">` block: the year, the name, the short line and the text.
2. Put the link to the project on its name. Put your links on **Code** and **Article**, or delete the ones that you do not need.
3. Copy the block for each new project, and keep the newest project first. Delete the sample blocks and the line "These projects are samples."

## Change the look

- Colors, text size and line width are at the top of `assets/css/style.css`.
- Your logo is `assets/img/logo.jpg`. If your logo has a different name, change that name in each HTML file.
- `assets/js/lines.js` keeps each line of text to 10 words or fewer.
- The sidebar and the top links are in each HTML file. If you change them, change every file.
