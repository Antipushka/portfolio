"""Import original Figma exports from a local folder or the read-only REST API."""

import argparse
import csv
import json
import os
import tempfile
import time
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / 'src/assets/projects'
MANIFEST = ROOT / 'src/data/project-frames.json'


def fetch(request):
    for attempt in range(4):
        try:
            return urlopen(request, timeout=90)
        except HTTPError as error:
            if error.code not in (429, 500, 502, 503, 504) or attempt == 3:
                raise
            retry_after = error.headers.get('Retry-After', '')
            time.sleep(min(int(retry_after), 120) if retry_after.isdigit() else 2 ** attempt)
        except URLError:
            if attempt == 3:
                raise
            time.sleep(2 ** attempt)


def export_urls(file_key, frames, token):
    query = urlencode({'ids': ','.join(frame['nodeId'] for frame in frames), 'format': 'png', 'scale': 1})
    endpoint = f'https://api.figma.com/v1/images/{quote(file_key, safe="")}?{query}'
    with fetch(Request(endpoint, headers={'X-Figma-Token': token})) as response:
        images = json.load(response)['images']
    return images


def write_webp(source, target):
    with tempfile.NamedTemporaryFile(dir=target.parent, suffix='.webp') as temporary:
        with Image.open(source) as image:
            if image.format not in ('PNG', 'WEBP') or image.width < 1920:
                raise ValueError('Expected a PNG or WebP export at 1920 px wide or above')
            size = image.size
            image.load()
            image.save(temporary.name, format='WEBP', quality=93, method=5, icc_profile=image.info.get('icc_profile'))
        with Image.open(temporary.name) as result:
            if result.size != size or result.format != 'WEBP':
                raise ValueError('WebP verification failed')
            result.load()
        target.write_bytes(Path(temporary.name).read_bytes())
    return size


def import_frame(frame, source_dir, urls, source_error):
    target = ASSETS / frame['project'] / frame['filename']
    row = dict(frame, path=str(target.relative_to(ROOT)), resolution='', bytes='', status='')
    try:
        if source_error:
            raise ValueError(source_error)
        target.parent.mkdir(parents=True, exist_ok=True)
        if source_dir:
            path = source_dir / frame['project'] / frame['filename']
            width, height = write_webp(path if path.is_file() else path.with_suffix('.png'), target)
        else:
            url = urls.get(frame['nodeId'])
            if not url or not url.startswith('https://'):
                raise ValueError('Figma returned no export URL')
            with fetch(url) as response, tempfile.TemporaryFile() as image:
                while chunk := response.read(1024 * 1024):
                    image.write(chunk)
                image.seek(0)
                width, height = write_webp(image, target)
        row.update(resolution=f'{width}×{height}', bytes=target.stat().st_size, status='verified')
    except HTTPError as error:
        row['status'] = f'HTTP {error.code}'
    except URLError as error:
        row['status'] = f'Connection failed ({type(error.reason).__name__})'
    except (OSError, ValueError) as error:
        row['status'] = str(error)
    return row


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--from-dir', type=Path, help='Folder with project subfolders and named PNG or WebP exports')
    parser.add_argument('--report', type=Path, required=True, help='Destination for the CSV export report')
    args = parser.parse_args()
    token = os.environ.get('FIGMA_TOKEN')
    if not args.from_dir and not token:
        parser.error('Configure FIGMA_TOKEN in the environment or provide --from-dir')

    groups = {}
    for frame in json.loads(MANIFEST.read_text()):
        groups.setdefault(frame['fileKey'], []).append(frame)

    rows = []
    for file_key, frames in groups.items():
        urls, source_error = {}, None
        if not args.from_dir:
            try:
                urls = export_urls(file_key, frames, token)
            except HTTPError as error:
                source_error = f'Figma API HTTP {error.code}'
            except (URLError, ValueError, KeyError):
                source_error = 'Unable to retrieve Figma export URLs'
        rows.extend(import_frame(frame, args.from_dir, urls, source_error) for frame in frames)

    args.report.parent.mkdir(parents=True, exist_ok=True)
    with args.report.open('w', newline='', encoding='utf-8') as output:
        writer = csv.DictWriter(output, fieldnames=rows[0].keys())
        writer.writeheader()
        writer.writerows(rows)
    return int(any(row['status'] != 'verified' for row in rows))


if __name__ == '__main__':
    raise SystemExit(main())
