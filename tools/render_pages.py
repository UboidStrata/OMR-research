"""Regenerate document previews. Install PyMuPDF and Pillow before running."""

from pathlib import Path

import fitz
from PIL import Image


def render(assets: Path, document: str, source: str, width: int) -> None:
    destination = assets / document
    destination.mkdir(exist_ok=True)
    with fitz.open(assets / source) as pdf:
        for number, page in enumerate(pdf, start=1):
            scale = width / page.rect.width
            pixmap = page.get_pixmap(matrix=fitz.Matrix(scale, scale), alpha=False)
            image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
            image.save(destination / f"{number:02d}.webp", quality=91, method=6)
        print(f"{source}: rendered {len(pdf)} pages")


if __name__ == "__main__":
    assets = Path(__file__).resolve().parents[1] / "assets"
    render(assets, "paper", "omr-paper.pdf", 1300)
    render(assets, "slides", "omr-slides.pdf", 1440)
