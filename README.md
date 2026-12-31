# Blog

Plain HTML and CSS. There is no framework and no build step. Two small scripts write the read times and the tags for shared links. You run them after you change an article.

## Look at it on your computer

Open `index.html` in a browser. If the fonts look different on an article page, run `python3 -m http.server` in this folder and open `http://localhost:8000`.

## Add an article

1. Copy `_template/article.html` to `articles/` and give the copy a short name, like `articles/my-article.html`.
2. Change the title, the date and the text in the copy. Each `<section class="sec">` holds one title and its text: the title shows on the left. Copy a section to add one. A smaller heading (`<h3>`) stays in the text.
3. In `index.html`, copy one `<article class="post">` block to the top of the list. Change its link, title, date and topic. The list has no description, only the title.
4. Run `python3 read-time.py`. It writes the read time on each article and in the list.
5. Run `python3 share-tags.py`. It writes the tags for shared links (see below).

The read time is 238 words per minute, in full minutes. Code, tables and lists count. The title and a last section with the heading "Sources" do not count. To use a different speed, change the number at the top of `read-time.py`.

For an article on another site, copy the Glider block in `index.html`. It has the year, the link, the topic and where the article is, and no read time.

## Shared links

When someone shares a link, the Open Graph tags give the title, the text and the picture. `python3 share-tags.py` writes them in every page. Run it after you add a page, or after you change a `<title>`, a description or a date.

- **Text:** the `<title>` and the description at the top of the page. Keep the `<title>` at 60 characters or less, because apps cut longer ones. It can be shorter than the headline of the article.
- **Picture:** `assets/img/share.png`. For an article with its own picture, add `assets/img/share-my-article.png` for `articles/my-article.html`. The size is 1200 x 630.
- **Picture at the top of an article:** the `<figure class="lead">` block below the title. You can leave it out.
- **X account:** the name is in `X_ACCOUNT` at the top of `share-tags.py`.
- **Domain:** it comes from `CNAME`. If the domain changes, change `CNAME` and run the script again.

## Code blocks

Write the language in the class, and the block gets its colors: `<pre><code class="language-rust">`. The languages are `rust`, `leo`, `python`, `vyper`, `solidity`, `yul`, `c`, `cpp`, `go`, `js`, `ts`, `llvm`, `bash`, `docker`, `yaml` and `json`. For program output or plain text, use no class. For long plain text, use `<pre class="wrap"><code>`.

The colors are the `--code-...` lines at the top of `assets/css/style.css`. The keyword lists are in `assets/js/code.js`.

## Add a project

`projects.html` has three sections: Projects (tools that you created), Contributions and Articles.

1. Copy one `<article class="item">` block in the correct section. Keep the newest one first.
2. Change the name, your role, the year, the text and the links.
3. When an article about a project is out, add a link to it beside "Code".

## Links

A link opens in a new tab when it has `target="_blank" rel="noopener"`. The template and the project blocks have this already. If you type a new link, add it: `<a href="https://example.com" target="_blank" rel="noopener">text</a>`. The top menu, the logo, your name, "All articles", jumps in a page and the email link open in the same tab.

## Change the look

- Colors, text size and line width are at the top of `assets/css/style.css`.
- Your logo is `assets/img/logo.jpg`. If your logo has a different name, change that name in each HTML file.
- `assets/js/lines.js` keeps each line of text to 10 words or fewer. `assets/js/code.js` colors the code and wraps long lines of code on small screens.
- Code blocks are wider than the text, so that long lines fit. Pictures and tables are as wide as the text.
- The icons of the sidebar links are `github.svg`, `x.svg` and `email.svg` in `assets/img/`. The GitHub and X marks are from Simple Icons (CC0). Their color is in each file.
- The sidebar and the top links are in each HTML file. If you change them, change every file.
- Browsers keep the old look for about 10 minutes. To show a change at once, raise the number after `?v=` in each HTML file.

## What is not on the website

GitHub Pages publishes this repo at the address in `CNAME`. It does not publish the `_template` folder, and `_config.yml` keeps this file, `read-time.py` and `share-tags.py` off the website.
