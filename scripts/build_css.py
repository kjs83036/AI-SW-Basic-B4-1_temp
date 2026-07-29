#!/usr/bin/env python3
"""
build_css.py
개발 환경의 모듈화된 CSS 파일들을 단일 style.min.css 번들 파일로 통합하는 빌드 스크립트.
"""
import os
import re

CSS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'css')
OUTPUT_FILE = os.path.join(CSS_DIR, 'style.min.css')

CSS_FILES_ORDER = [
    os.path.join(CSS_DIR, 'base', 'variables.css'),
    os.path.join(CSS_DIR, 'base', 'reset.css'),
    os.path.join(CSS_DIR, 'layout', 'header.css'),
    os.path.join(CSS_DIR, 'layout', 'sections.css'),
    os.path.join(CSS_DIR, 'layout', 'footer.css'),
    os.path.join(CSS_DIR, 'components', 'hero.css'),
    os.path.join(CSS_DIR, 'components', 'about.css'),
    os.path.join(CSS_DIR, 'components', 'skills.css'),
    os.path.join(CSS_DIR, 'components', 'projects.css'),
    os.path.join(CSS_DIR, 'components', 'contact.css'),
    os.path.join(CSS_DIR, 'components', 'buttons.css'),
]

def build_css():
    combined_css = []
    combined_css.append("/* style.min.css - Bundled & Minified Production CSS */\n")
    
    for filepath in CSS_FILES_ORDER:
        if os.path.exists(filepath):
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
                # 주석 및 불필요한 연속 공백 정리
                content = re.sub(r'/\*[\s\S]*?\*/', '', content)
                content = re.sub(r'\s+', ' ', content).strip()
                combined_css.append(content)
        else:
            print(f"Warning: File not found {filepath}")

    final_css = "\n".join(combined_css)
    with open(OUTPUT_FILE, 'w', encoding='utf-8') as f:
        f.write(final_css)

    print(f"CSS build complete: {OUTPUT_FILE} ({len(final_css)} bytes)")

if __name__ == '__main__':
    build_css()
