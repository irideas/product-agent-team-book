"""Author's workstation only. The regular site build consumes reviewed, fixed outputs."""
from functools import lru_cache
from io import BytesIO
import json
from pathlib import Path
import subprocess

from PIL import Image, ImageDraw, ImageFont
from pptx import Presentation
from pptx.util import Inches
from reportlab.pdfgen import canvas
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.cidfonts import UnicodeCIDFont

from edition_book import SOURCE, TALK, read_book, manifest, slides

INK = '#113344'
TEAL = '#07695f'
COPPER = '#a84d20'
MILK = '#f7f8f4'


@lru_cache
def face(size, bold=False):
    return ImageFont.truetype('C:/Windows/Fonts/msyh' + ('bd' if bold else '') + '.ttc', size)


def draw_paragraph(draw, x, y, text, width, size, colour=INK, bold=False):
    font = face(size, bold)
    line = ''
    for char in text:
        if font.getlength(line + char) > width and char not in '。！、，；？）」》':
            draw.text((x, y), line, font=font, fill=colour)
            y += round(size * 1.52)
            line = ''
        line += char
    draw.text((x, y), line, font=font, fill=colour)
    return y + round(size * 1.45)


def address(target):
    slug, marker, anchor = target.partition('#')
    path = '' if slug == 'index' else slug+'.html'
    return 'https://product-agent-team.irideas.pro/2.0/' + path + marker + anchor


def page(row, number, count):
    key, title, target, lead, *body = row
    im = Image.new('RGB', (1600, 900), MILK)
    d = ImageDraw.Draw(im)
    d.rectangle((0, 0, 1599, 10), fill=TEAL)
    d.text((78, 41), 'PRODUCT AGENT TEAM     /     2.0     +     软件产品开发', font=face(24, True), fill=TEAL)
    d.text((1520, 41), f'{number:02}    /    {count:02}', font=face(25, True), fill=TEAL, anchor='ra')
    assert draw_paragraph(d, 75, 94, title, 1450, 58, INK, True) < 200, title
    if len(body) == 2:
        img = Image.open('build/lecture-figures/' + body[1] + '.png')
        img.thumbnail((955, 600), Image.Resampling.LANCZOS)
        im.paste(img, (70 + (955-img.width)//2, 197 + (600-img.height)//2))
        end = draw_paragraph(d, 1075, 242, lead, 420, 36, TEAL, True)
        d.rectangle((1077, end + 22, 1146, end + 26), fill=COPPER)
        end = draw_paragraph(d, 1075, end + 57, body[0], 424, 30)
        assert end < 800, key
    else:
        end = draw_paragraph(d, 80, 206, lead, 1420, 36, TEAL, True)
        assert end < 320, key
        for i, text in enumerate(body):
            y = 330 + i*155
            d.line((80, y, 1520, y), fill='#bccdc7', width=2)
            d.text((80, y+31), f'0{i+1}', font=face(35, True), fill=COPPER)
            end = draw_paragraph(d, 195, y+27, text, 1290, 36)
            assert end < y+151, text
    d.rectangle((0, 820, 1599, 899), fill=INK)
    d.text((80, 842), '教学推演     /     点击本页查阅正文', font=face(24), fill='#eef6ef')
    d.text((1520, 842), address(target).removeprefix('https://'), anchor='ra', font=face(23), fill='#aee4d3')
    return im


def main():
    subprocess.run(['node', 'scripts/edition_figures.cjs'], check=True)
    (TALK / 'slides').mkdir(exist_ok=True, parents=True)
    pdfmetrics.registerFont(UnicodeCIDFont('STSong-Light'))
    pdf = canvas.Canvas(str(TALK/'presentation.pdf'), pagesize=(960, 540), invariant=1)
    pdf.setTitle('Product Agent Team 2.0 · 能通知同事出发吗？')
    deck = Presentation()
    deck.slide_width, deck.slide_height = Inches(40/3), Inches(7.5)
    rows = slides()
    for number, row in enumerate(rows, 1):
        im = page(row, number, len(rows))
        url = address(row[2])
        note = '\n'.join([row[1], *row[3:(5 if len(row)==6 else None)], url])
        im.save(TALK / 'slides' / f'{number:02}.webp', quality=94, method=5)
        out = BytesIO()
        im.save(out, 'PNG')
        raw = out.getvalue()
        slide = deck.slides.add_slide(deck.slide_layouts[6])
        pic = slide.shapes.add_picture(BytesIO(raw), 0, 0, deck.slide_width, deck.slide_height)
        pic.click_action.hyperlink.address = url
        slide.notes_slide.notes_text_frame.text = note
        pdf.drawImage(ImageReader(BytesIO(raw)), 0, 0, 960, 540)
        pdf.linkURL(url, (0, 0, 960, 540), relative=0)
        pdf.bookmarkPage(row[0])
        pdf.addOutlineEntry(row[1], row[0])
        txt = pdf.beginText(38, 449)
        txt.setFont('STSong-Light', 11)
        txt.setTextRenderMode(3)
        txt.textLines(note)
        pdf.drawText(txt)
        pdf.showPage()
    deck.save(TALK/'lecture.pptx')
    pdf.save()
    data = manifest(read_book())
    (TALK/'manifest.json').write_bytes((json.dumps(data, ensure_ascii=False, indent=2)+'\n').encode())
    print(len(rows), 'review slides, both files and their links before adoption')


if __name__ == '__main__':
    main()
