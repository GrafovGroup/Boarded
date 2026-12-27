"""Production-only WSGI routes. The private preview never imports this module."""
import logging
import os
import sqlite3
import tempfile
import time
from contextlib import closing
from pathlib import Path

import requests
from werkzeug.exceptions import HTTPException
from werkzeug.wrappers import Request, Response

from preview import OFFERINGS, SITE, LIMIT, parse_request, photo, require

FORMSPREE = 'https://formspree.io/f/xvkrdnbr'
HOSTS = {'boarded.ca', 'www.boarded.ca'}
LOG = logging.getLogger('boarded.delivery')


def forward(info, images, origin):
    """Use the Formspree AJAX field conventions, preserving multipart uploads."""
    ref = info['id'][:8].upper()
    language = info['language'][:2]
    service = OFFERINGS[info['service']]
    priority = 'URGENT · ' if info['urgent'] else ''
    fields = {
        'subject': f'Boarded.ca · {priority}{service} · {language.upper()} · {ref}',
        'name': info['name'],
        'preferred_contact': info['contact'], 'city': info['city'],
        'service': service, 'language': info['language'], '_language': language,
        'source': origin+'/'+info['source'], 'reference': ref,
        'photo_count': str(len(images)),
        'message': '\n'.join(f'{k}: {v}' for k, v in info['summary'] if k != 'Photos')
    }
    for key in ("phone", "email"):
        if info[key]:
            fields[key] = info[key]
    parts = [(key, (None, value)) for key, value in fields.items()]
    for path in images:
        mime = 'image/png' if path.suffix == '.png' else 'image/jpeg'
        parts.append(('photos', (path.name, path.read_bytes(), mime)))
    try:
        res = requests.post(FORMSPREE, files=parts, timeout=(6, 35), allow_redirects=False,
                            headers={'Accept': 'application/json', 'Origin': origin})
        if res.status_code == 429:
            return 429
        if not 200 <= res.status_code < 300:
            LOG.warning('Formspree returned HTTP %s for %s', res.status_code, ref)
            return 502
        data = res.json()
        if (isinstance(data, dict) and not data.get('errors') and not data.get('error')
                and data.get('ok') is not False and data.get('success') is not False
                and (data.get('ok') is True or data.get('success') is True or data.get('next'))):
            return 201
    except (requests.RequestException, ValueError):
        pass
    LOG.warning('Unconfirmed Formspree response for %s', ref)
    return 502


def database():
    folder = Path(os.environ['BOARDED_STATE']).expanduser().resolve()
    require(folder != SITE and SITE not in folder.parents)
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    db = sqlite3.connect(folder / 'submissions.sqlite', timeout=5)
    db.row_factory = sqlite3.Row
    db.execute("""CREATE TABLE IF NOT EXISTS requests (
        id TEXT PRIMARY KEY, contact TEXT, created INTEGER, status TEXT)""")
    db.execute('CREATE INDEX IF NOT EXISTS request_time ON requests(created)')
    return db


def reserve(db, info):
    now = int(time.time())
    with db:
        db.execute('BEGIN IMMEDIATE')
        db.execute("DELETE FROM requests WHERE status='sent' AND created<?", (now-7*86400,))
        db.execute("UPDATE requests SET contact=NULL WHERE status='sent' AND created<? AND contact IS NOT NULL",
                   (now-3600,))
        row = db.execute('SELECT status FROM requests WHERE id=?', (info['id'],)).fetchone()
        if row:
            return 409 if row['status'] == 'uploading' else 201
        contact = info['email'] if info['contact']=='email' else ''.join(
            ch for ch in info['phone'] if ch.isdigit())[-10:]
        count = db.execute('SELECT count(*) FROM requests WHERE contact=? COLLATE NOCASE AND created>?',
                           (contact, now-3600)).fetchone()[0]
        if count >= 5:
            return 429
        db.execute("INSERT INTO requests (id,contact,created,status) VALUES (?,?,?,'uploading')",
                   (info['id'], contact, now))
    return None


def accept(req, origin):
    req.max_content_length = 4*LIMIT+120_000
    req.max_form_memory_size = 128_000
    req.max_form_parts = 5
    info, uploads = parse_request(req)
    success = Response(
        '{"reference":"'+info['id'][:8].upper()+'"}', status=201, mimetype='application/json')
    with tempfile.TemporaryDirectory() as tmp, closing(database()) as db:
        images = [Path(tmp)/photo(f, Path(tmp), n) for n, f in enumerate(uploads, 1)]
        require(all(p.stat().st_size <= 25_000_000 for p in images))
        status = reserve(db, info)
        if status is not None:
            return success if status == 201 else Response(status=status)
        status = forward(info, images, origin)
        with db:
            if status != 201:
                db.execute('DELETE FROM requests WHERE id=?', (info['id'],))
                return Response(status=status)
            db.execute("UPDATE requests SET status='sent' WHERE id=?", (info['id'],))
        return success


def create_app():
    database().close()

    @Request.application
    def serve(req):
        if req.host not in HOSTS:
            return Response(status=403)
        origin = 'https://'+req.host
        if req.method in ('GET', 'HEAD') and req.path == '/preview.js':
            result = Response('window.boardedDelivery=true', mimetype='application/javascript')
        elif req.method == 'POST' and req.path == '/api/requests':
            if req.headers.get('Origin') != origin or req.headers.get('X-Boarded-Request') != 'quote':
                return Response(status=403)
            try:
                result = accept(req, origin)
            except HTTPException as exc:
                result = Response(status=exc.code)
            except (ValueError, TypeError, KeyError, RecursionError):
                result = Response(status=422)
            except (OSError, sqlite3.Error):
                result = Response(status=503)
        else:
            return Response(status=404)
        result.headers['Cache-Control'] = 'no-store'
        result.headers['X-Content-Type-Options'] = 'nosniff'
        return result
    return serve
