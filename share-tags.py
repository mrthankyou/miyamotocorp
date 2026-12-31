#!/usr/bin/env python3
"""Writes the Open Graph tags in each page. A shared link then shows a title, a text and a picture.

Run it after you add or change a page:  python3 share-tags.py

- The web address comes from the file CNAME. If the domain changes, change CNAME and run this again.
- The title and the text come from <title> and <meta name="description"> in the page.
- The picture is assets/img/share-NAME.png for articles/NAME.html. If there is no such file, it is
  assets/img/share.png. The size of a picture is 1200 x 630.
"""
import re
import struct
from html import escape, unescape
from pathlib import Path

SITE = 'thankyou'
X_ACCOUNT = '@_mr_thank_you_'
MAX_TITLE = 60  # search engines and apps cut longer titles
HERE = Path(__file__).resolve().parent
START, END = '  <!-- share tags: made by share-tags.py -->\n', '  <!-- end of share tags -->\n'
OLD = re.compile(re.escape(START) + '.*?' + re.escape(END), re.S)


def find(pattern, page):
    m = re.search(pattern, page, re.S)
    return unescape(m[1]).strip() if m else ''


def tags(path, page, base):
    name = path.relative_to(HERE).as_posix()
    article = name.startswith('articles/')
    title = find(r'<title>(.*?)</title>', page).removesuffix(f', {SITE}')
    length = len(find(r'<title>(.*?)</title>', page))
    if length > MAX_TITLE:
        print(f'{name}: the <title> has {length} characters, more than {MAX_TITLE}. Make it shorter.')
    text = find(r'<meta name="description" content="([^"]*)"', page)
    picture = HERE / 'assets/img' / f'share-{path.stem}.png'
    if not (article and picture.exists()):
        picture, alt = HERE / 'assets/img/share.png', f'{SITE}, security researcher and engineer'
    else:
        alt = find(r'<figure class="lead">\s*<img[^>]* alt="([^"]*)"', page) or title
    width, height = struct.unpack('>II', picture.read_bytes()[16:24])
    out = [
        ('property', 'og:type', 'article' if article else 'website'),
        ('property', 'og:site_name', SITE),
        ('property', 'og:title', title),
        ('property', 'og:description', text),
        ('property', 'og:url', base + ('' if name == 'index.html' else name)),
        ('property', 'og:image', base + picture.relative_to(HERE).as_posix()),
        ('property', 'og:image:width', width),
        ('property', 'og:image:height', height),
        ('property', 'og:image:alt', alt),
    ]
    if article:
        out.append(('property', 'article:published_time', find(r'<time datetime="([^"]+)"', page)))
    out += [
        ('name', 'twitter:card', 'summary_large_image'),
        ('name', 'twitter:site', X_ACCOUNT),
        ('name', 'twitter:creator', X_ACCOUNT),
    ]
    for _, key, value in out:
        if not value:
            print(f'{name}: no value for {key}')
    return ''.join(f'  <meta {a}="{k}" content="{escape(str(v))}">\n' for a, k, v in out if v)


def main():
    base = f"https://{(HERE / 'CNAME').read_text(encoding='utf-8').strip()}/"
    for path in sorted([*HERE.glob('*.html'), *(HERE / 'articles').glob('*.html')]):
        old = path.read_text(encoding='utf-8')
        page = OLD.sub('', old)
        page = page.replace('</head>', START + tags(path, page, base) + END + '</head>', 1)
        if page != old:
            path.write_text(page, encoding='utf-8')
        print(f'{path.relative_to(HERE)}: tags for {base}')


if __name__ == '__main__':
    main()
