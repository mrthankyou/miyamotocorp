# Blog

Plain HTML and CSS. There is no framework and no build step. The read times come from one small script that you run after you change an article.

## Look at it on your computer

Open `index.html` in a browser. If the fonts look different on an article page, run `python3 -m http.server` in this folder and open `http://localhost:8000`.

## Add an article

1. Copy `_template/article.html` to `articles/` and give the copy a short name, like `articles/my-article.html`.
2. Change the title, the date and the text in the copy.
3. In `index.html`, copy one `<article class="post">` block to the top of the list. Change its link, title, date and topic. The list has no description, only the title.
4. Run `python3 read-time.py`. It writes the read time on each article and in the list.

The read time is 238 words per minute, in full minutes. Code, tables and lists count. The title and a last section with the heading "Sources" do not count. To use a different speed, change the number at the top of `read-time.py`.

## Add a project

1. In `projects.html`, copy one `<section class="job">` block and keep the newest project first.
2. Change the year, the name, the short line, the text and the links.
3. For a small project, use `<section class="job small">`. It shows as an indented note.
4. When an article about a project is out, replace its `<span>` line with a link to the article.

## Change the look

- Colors, text size and line width are at the top of `assets/css/style.css`.
- Your logo is `assets/img/logo.jpg`. If your logo has a different name, change that name in each HTML file.
- `assets/js/lines.js` keeps each line of text to 10 words or fewer.
- The sidebar and the top links are in each HTML file. If you change them, change every file.

## What is not on the website

GitHub Pages publishes this repo at the address in `CNAME`. It does not publish the `_template` folder, and `_config.yml` keeps this file and `read-time.py` off the website.
