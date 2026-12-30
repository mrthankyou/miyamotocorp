#!/usr/bin/env python3
"""Works out the read time of each article and writes it on the article and in the list.

Run it after you add or change an article:  python3 read-time.py

It counts the words in the article text: headings, lists, tables, picture notes and code too.
It does not count the title, or a last section with the heading "Sources" or "References".
"""
import math, re
from html.parser import HTMLParser
from pathlib import Path

WORDS_PER_MINUTE = 238  # average speed for silent reading in English
STOP = {'sources', 'references'}
HERE = Path(__file__).resolve().parent
READ = re.compile(r'<span class="read">[^<]*</span>')
VOID = {'img', 'br', 'hr', 'input', 'source', 'wbr'}
INLINE = {'a', 'abbr', 'b', 'code', 'em', 'i', 'kbd', 'mark', 'span', 'strong', 'sub', 'sup', 'u'}


class Text(HTMLParser):
    """Collects the text inside <div class="text">."""
    def __init__(self):
        super().__init__()
        self.depth, self.parts, self.heading, self.stop = 0, [], None, False

    def handle_starttag(self, tag, attrs):
        if self.depth and tag not in VOID:
            self.depth += 1
        elif tag == 'div' and 'text' in (dict(attrs).get('class') or '').split():
            self.depth = 1
        if tag not in INLINE:
            self.parts.append(' ')
        if self.depth and tag == 'h2':
            self.heading = len(self.parts)

    def handle_endtag(self, tag):
        if tag == 'h2' and self.heading is not None:
            if ''.join(self.parts[self.heading:]).strip().lower() in STOP:
                del self.parts[self.heading:]
                self.stop = True
            self.heading = None
        if self.depth and tag not in VOID:
            self.depth -= 1
        if tag not in INLINE:
            self.parts.append(' ')

    def handle_data(self, data):
        if self.depth and not self.stop:
            self.parts.append(data)


def words(page):
    t = Text()
    t.feed(page)
    # a word has at least one letter or digit, so signs such as { or = do not count
    return sum(1 for w in ''.join(t.parts).split() if re.search(r'\w', w))


def write(path, old, new):
    if new != old:
        path.write_text(new, encoding='utf-8')


def main():
    label = {}
    for f in sorted((HERE / 'articles').glob('*.html')):
        page = f.read_text(encoding='utf-8')
        n = words(page)
        minutes = max(1, math.ceil(n / WORDS_PER_MINUTE))
        label[f'articles/{f.name}'] = f'<span class="read">{minutes} min read</span>'
        write(f, page, READ.sub(label[f'articles/{f.name}'], page, count=1))
        note = '' if READ.search(page) else '  (no <span class="read"> on this page)'
        print(f'{f.name}: {n} words, {minutes} min read{note}')

    index = HERE / 'index.html'
    page = index.read_text(encoding='utf-8')

    def post(m):
        link = re.search(r'href="(articles/[^"#?]+)"', m[0])
        return READ.sub(label[link[1]], m[0]) if link and link[1] in label else m[0]

    write(index, page, re.sub(r'<article class="post.*?</article>', post, page, flags=re.S))


if __name__ == '__main__':
    main()
