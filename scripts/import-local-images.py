"""Import the approved local PNGs without modifying originals (requires Pillow)."""
import argparse
import hashlib
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path, help='Local Portfolio directory')
    args = parser.parse_args()
    frames = json.loads((ROOT / 'src/data/local-project-images.json').read_text())
    total_in = total_out = 0
    for frame in frames:
        source = args.source / frame['source']
        original = source.read_bytes()
        if hashlib.sha256(original).hexdigest() != frame['sha256']:
            raise ValueError(f'Source changed: {source}')
        target = ROOT / 'src/assets/projects' / frame['project'] / frame['filename']
        target.parent.mkdir(parents=True, exist_ok=True)
        with Image.open(source) as image:
            image.load()
            size = image.size
            options = {'icc_profile': image.info['icc_profile']} if image.info.get('icc_profile') else {}
            image.save(target, 'WEBP', quality=93, method=6, **options)
        with Image.open(target) as result:
            result.load()
            assert result.format == 'WEBP' and result.size == size, target
        assert hashlib.sha256(source.read_bytes()).hexdigest() == frame['sha256'], source
        total_in += len(original)
        total_out += target.stat().st_size
    print(f'{len(frames)} images verified; PNG {total_in:,} bytes → WebP {total_out:,} bytes')


if __name__ == '__main__':
    main()
