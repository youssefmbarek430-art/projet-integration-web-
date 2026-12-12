"""Crée les variantes WebP des photos de chaussures (les PNG d'origine ne changent pas).

Usage : python tools/optimiser_images.py   (nécessite : pip install pillow)
"""
from pathlib import Path
from PIL import Image

dossier = Path(__file__).resolve().parent.parent / "img"
NOMS = "air air2 jordan jordan2 blazer blazer2 crater hippie hippie2".split()

for nom in NOMS:
    image = Image.open(dossier / f"{nom}.png").convert("RGBA")
    for largeur in sorted({min(400, image.width), image.width}):
        hauteur = round(image.height * largeur / image.width)
        image.resize((largeur, hauteur), Image.LANCZOS).save(
            dossier / f"{nom}-{largeur}.webp", quality=82
        )
    print("ok", nom)
