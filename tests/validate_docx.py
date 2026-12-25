from pathlib import Path
from docx import Document

root = Path(__file__).resolve().parent / 'out'
for name, lang, required in [
    ('sample-en.docx', 'en', ['Zhiyuan Lin', 'Education', 'Publications', 'Citations']),
    ('sample-zh.docx', 'zh', ['林知远', '教育经历', '代表性成果', '总引用']),
]:
    path = root / name
    document = Document(path)
    text = '\n'.join(paragraph.text for paragraph in document.paragraphs)
    for needle in required:
        assert needle in text, f'{name}: missing {needle!r}'
    assert len(document.paragraphs) > 20, f'{name}: too few paragraphs ({len(document.paragraphs)})'
    assert document.sections, f'{name}: no sections'
    section = document.sections[0]
    assert abs(section.page_width.twips - 11906) < 20, f'{name}: unexpected page width'
    print(f'{name}: OK, {len(document.paragraphs)} paragraphs, {len(text)} characters, page width {section.page_width.twips} twips')
    print('  first lines:', ' | '.join(p.text for p in document.paragraphs[:6] if p.text))
