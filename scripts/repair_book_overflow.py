"""Repair existing PDF code panels, preserving vector artwork and selectable text.

Requires pymupdf. Usage: python repair_book_overflow.py input.pdf output.pdf qa-dir
"""
import json
import subprocess
import sys
import textwrap
from pathlib import Path

import pymupdf as pdf


def repair(source_path, output_path, qa_path):
    source = pdf.open(source_path)
    output = pdf.open()
    font_path = subprocess.check_output(
        ['fc-match', '-f', '%{file}', 'DejaVu Sans Mono'], text=True
    ).strip()
    font = pdf.Font(fontfile=font_path)
    qa = Path(qa_path)
    qa.mkdir(parents=True, exist_ok=True)
    report = []
    for number, page in enumerate(source):
        original = pdf.Rect(page.rect)
        # Extract complete lines, including characters originally outside the page.
        page.set_mediabox(pdf.Rect(0, 0, 2200, original.height))
        blocks = page.get_text('dict')['blocks']
        panels = [d for d in page.get_drawings()
                  if d['fill'] and 300 < d['rect'].width < 340
                  and d['rect'].y0 > 40]
        fixes = []
        for drawing in panels:
            rect = drawing['rect']
            lines = [line for block in blocks if 'lines' in block
                     for line in block['lines']
                     if rect.y0 < line['bbox'][1] < rect.y1]
            if not lines or not any(line['bbox'][2] > rect.x1 - 6 for line in lines):
                continue
            if not all('Mono' in span['font'] for line in lines for span in line['spans']):
                # Normal two-column tables have different text inset and already wrap.
                if any(line['bbox'][2] > rect.x1 for line in lines):
                    raise ValueError(f'Mixed-content overflow on page {number + 1}')
                continue
            size = 7.2
            limit = int((rect.width - 16) / font.text_length('M', fontsize=size))
            wrapped = []
            for line in lines:
                text = ''.join(span['text'] for span in line['spans'])
                # Large leading spacing came from the source's two-column reading order.
                if len(text) - len(text.lstrip()) > 12:
                    text = '  ' + text.lstrip()
                wrapped.extend(textwrap.wrap(
                    text, width=limit, subsequent_indent='  ',
                    replace_whitespace=False, drop_whitespace=False,
                    break_long_words=True, break_on_hyphens=False,
                ) or [''])
            height = max(rect.height, len(wrapped) * 9.6 + 16)
            fixes.append((rect, wrapped, height, drawing['fill'], drawing['color']))
            page.add_redact_annot(pdf.Rect(rect.x0 + 1, rect.y0 + 1, 2200, rect.y1 - 1), fill=drawing['fill'])
        if not fixes:
            page.set_mediabox(original)
            output.insert_pdf(source, from_page=number, to_page=number)
            continue
        page.apply_redactions(images=0, graphics=0)
        page.set_mediabox(original)
        fixes.sort(key=lambda item: item[0].y0)
        extra = sum(height - rect.height for rect, _, height, _, _ in fixes)
        # Keep footer positions unchanged; gently scale only the expanded body if needed.
        body_top, body_end = 40, 554
        last_content = max(b['bbox'][3] for b in blocks
                           if body_top < b['bbox'][1] < body_end)
        scale = min(1, (body_end - body_top) / (last_content - body_top + extra + 2))
        target = output.new_page(width=original.width, height=original.height)
        bg = page.get_drawings()[0]['fill']
        target.draw_rect(target.rect, color=bg, fill=bg)
        def copy_band(start, end, shift=0):
            if end <= start:
                return
            clip = pdf.Rect(0, start, original.width, end)
            dest = pdf.Rect(0, body_top + (start - body_top + shift) * scale,
                            original.width, body_top + (end - body_top + shift) * scale)
            target.show_pdf_page(dest, source, number, clip=clip, keep_proportion=False)
        target.show_pdf_page(pdf.Rect(0, 0, original.width, body_top), source, number,
                             clip=pdf.Rect(0, 0, original.width, body_top))
        cursor, shift = body_top, 0
        target.insert_font(fontname='BookMono', fontfile=font_path)
        for rect, lines, height, fill, border in fixes:
            copy_band(cursor, rect.y0, shift)
            y = body_top + (rect.y0 - body_top + shift) * scale
            new_rect = pdf.Rect(rect.x0, y, rect.x1, y + height * scale)
            target.draw_rect(new_rect, fill=fill, color=border, width=0.4)
            for index, line in enumerate(lines):
                target.insert_text((rect.x0 + 8, y + (8 + font.ascender * 7.2 + index * 9.6) * scale),
                                   line, fontsize=7.2 * scale, fontname='BookMono',
                                   color=(0.898, 0.918, 0.949))
            shift += height - rect.height
            cursor = rect.y1
        copy_band(cursor, body_end, shift)
        target.show_pdf_page(pdf.Rect(0, body_end, original.width, original.height), source, number,
                             clip=pdf.Rect(0, body_end, original.width, original.height))
        report.append({'page': number + 1, 'panels': len(fixes), 'body_scale': round(scale, 3)})
    output.save(output_path, garbage=4, deflate=True)
    # Render every page for visual review, plus readable individual revised pages.
    for index, page in enumerate(output):
        page.get_pixmap(matrix=pdf.Matrix(0.55, 0.55)).save(str(qa / f'page-{index+1:03}.png'))
        if any(entry['page'] == index + 1 for entry in report):
            page.get_pixmap(matrix=pdf.Matrix(1.8, 1.8)).save(str(qa / f'fixed-{index+1:03}.png'))
    (qa / 'report.json').write_text(json.dumps(report, indent=2))
    print(json.dumps({'pages': len(output), 'revised_pages': report}, indent=2))


if __name__ == '__main__':
    repair(*sys.argv[1:4])