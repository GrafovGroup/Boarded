"""Exercise actual browser multipart bytes with external transports intercepted."""
from pathlib import Path
import json
import os
import sys
import tempfile
from unittest.mock import patch
from werkzeug.test import Client
from werkzeug.wrappers import Request, Response
from PIL import Image

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import delivery

origin = 'https://boarded.ca'
data = sys.stdin.buffer.read()
ctype,service,lang = sys.argv[1:]
fr = lang == 'fr'
headers = {'Origin':origin, 'X-Boarded-Request':'quote'}
recipient = 'sample@example.org'
with tempfile.TemporaryDirectory() as tmp, patch.dict(os.environ, BOARDED_STATE=tmp), \
        patch('requests.sessions.Session.send') as send, patch('smtplib.SMTP') as smtp, patch('smtplib.SMTP_SSL') as secure:
    client = Client(delivery.create_app(), Response)
    def post(h=headers):
        return client.post('/api/requests', base_url=origin, data=data, content_type=ctype, headers=h)

    assert client.get('/preview.js',base_url=origin).text == 'window.boardedDelivery=true'
    assert post({}).status_code == 403
    assert post({**headers,'Origin':'https://example.org'}).status_code == 403
    assert not send.called
    res = send.return_value
    res.status_code = 429
    assert post().status_code == 429
    res.status_code = 200
    res.json.return_value = {'errors':[{'message':'test'}]}
    assert post().status_code == 502
    db = delivery.database()
    assert not db.execute('SELECT * FROM requests').fetchone()
    res.json.return_value = {'ok': True, 'next':'/thanks'}
    result = post()
    assert result.status_code == 201, result.status_code
    ref = result.json['reference']
    assert post().json == result.json and send.call_count == 3
    request = send.call_args.args[0]
    assert request.url == 'https://formspree.io/f/xvkrdnbr'
    assert request.headers['Accept'] == 'application/json'
    parsed = Request.from_values(method='POST',data=request.body,content_type=request.headers['Content-Type'])
    fields = parsed.form
    assert fields['service'] == delivery.OFFERINGS[service]
    assert fields['language'] == lang+'-CA' and fields['_language'] == lang
    callback = not fr or service == 'emergency-board-up'
    assert fields.get('email') == (recipient if fr else None)
    assert fields.get('phone') == ('5145550111' if callback else None)
    assert fields['preferred_contact'] == ('phone' if callback else 'email')
    assert '_autoresponse' not in fields and '_cc' not in fields
    assert fields['city'] and ref in fields['subject'] and fields['name'] == 'Test'
    assert fields['source'].startswith(origin+'/') and fields['source'].endswith('.html')
    assert 'Été 2030' in fields['message'] and 'private.jpg' not in fields['message']
    assert ('URGENT' in fields['subject']) == (service=='emergency-board-up')
    photos = parsed.files.getlist('photos')
    assert len(photos) == int(fields['photo_count']) == (0 if service=='backyard-hockey-rinks' else 2), (len(photos),len(data),fields['photo_count'])
    for upload in photos:
        with Image.open(upload) as img:
            assert not img.getexif()
            img.verify()
    assert db.execute('SELECT status FROM requests').fetchall()[0][0]=='sent'
    assert not smtp.called and not secure.called
    db.close()
    print(json.dumps(result.json))
