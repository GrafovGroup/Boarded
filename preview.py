"""Private loopback preview for Boarded.ca. Run with Python 3.12+."""
import argparse
import json
import os
import re
import shutil
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from threading import Lock
from PIL import Image, ImageOps
from werkzeug.exceptions import HTTPException
from werkzeug.serving import run_simple, WSGIRequestHandler
from werkzeug.utils import send_from_directory
from werkzeug.wrappers import Request, Response

SITE = (Path(__file__).resolve().parent / 'site').resolve()
DEFAULT_INBOX = Path.home() / 'Library/Application Support/Boarded.ca/Preview requests'
OFFERINGS = {
    'emergency-board-up': 'Emergency board-up',
    'vacant-property-protection': 'Vacant property protection',
    'construction-hoarding': 'Construction hoarding',
    'backyard-hockey-rinks': 'Backyard hockey rinks',
    'custom-cutting-boards': 'Custom cutting boards',
}
SERVICES = tuple(OFFERINGS)
LIMIT = 10_000_000
write_lock = Lock()


class QuietHandler(WSGIRequestHandler):
    def log(self, *args):
        pass


def require(ok):
    if not ok:
        raise ValueError('invalid')


def validate(info):
    require(isinstance(info, dict))
    fields = {'id':36, 'language':5, 'service':60, 'source':160, 'name':80, 'phone':26,
              'email':254, 'city':90, 'nearby':100, 'notes':900, 'contact':5, 'date':10,
              'kind':50, 'qty':6, 'width':6, 'height':6, 'wood':1, 'frequency':1, 'engraving':30}
    require(set(info)==set(fields)|{'urgent','options','summary'})
    for key, size in fields.items():
        require(isinstance(info[key], str) and len(info[key])<=size and '\0' not in info[key])
    require(re.fullmatch(r'[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}',info['id']))
    require(info['service'] in SERVICES and info['language'] in ('en-CA','fr-CA'))
    require(re.fullmatch(r'[a-z0-9-]+\.html',info['source']) and (SITE/info['source']).is_file())
    require(info['city'].strip() and info['name'].strip())
    require(isinstance(info['urgent'],bool) and (not info['urgent'] or info['service']==SERVICES[0]))
    require(info['contact'] in ('phone','email') and info[info['contact']])
    require(not info['urgent'] or info['contact']=='phone')
    if info['phone']:
        require(re.fullmatch(r'1?[0-9]{10}',re.sub(r'[+() .-]', '',info['phone'])))
    if info["email"]:
        require(re.fullmatch(r"[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+",info['email']))
    for key in ('qty','width','height'):
        if info[key]:
            require(re.fullmatch(r'[1-9][0-9]{0,5}',info[key]))
    if info['date']:
        datetime.strptime(info['date'],'%Y-%m-%d')
    require(info['wood'] in ('','0','1') and info['frequency'] in ('','0','1','2'))
    options=info['options']
    require(isinstance(options,list) and len(options)<=4)
    require(all(type(n) is int and 0<=n<(4 if info['service']==SERVICES[0] else 3) for n in options))
    require(isinstance(info['summary'],list) and len(info['summary'])<=32)
    for pair in info['summary']:
        require(isinstance(pair,list) and len(pair)==2 and all(isinstance(v,str) and len(v)<=1600 for v in pair))


def photo(upload, folder, number):
    upload.stream.seek(0, os.SEEK_END)
    require(0 < upload.stream.tell() <= LIMIT)
    upload.stream.seek(0)
    try:
        with Image.open(upload.stream, formats=['JPEG','PNG','WEBP']) as src:
            require(src.width*src.height<=50_000_000 and not getattr(src,'is_animated',False))
            picture=ImageOps.exif_transpose(src)
            alpha='A' in picture.getbands() or 'transparency' in picture.info
            clean=picture.convert('RGBA' if alpha else 'RGB')
            clean.info.clear()
            name=f'photo-{number}.'+('png' if alpha or src.format=='PNG' else 'jpg')
            clean.save(folder/name,quality=94)
            return name
    except (Image.DecompressionBombError, OSError, SyntaxError, TypeError, OverflowError) as exc:
        raise ValueError('photo') from exc


def parse_request(request):
    require(request.mimetype=='multipart/form-data' and request.content_length)
    require(set(request.form)=={'request'} and len(request.form.getlist('request'))==1)
    require(set(request.files)<={'photos'})
    uploads=request.files.getlist('photos')
    require(len(uploads)<=4)
    info=json.loads(request.form['request'])
    validate(info)
    return info, uploads


def receive(request, inbox):
    info,uploads=parse_request(request)
    target=inbox/info['id']
    with write_lock:
        if not target.exists():
            temp=Path(tempfile.mkdtemp(dir=inbox,prefix='.incoming-'))
            try:
                info['received']=datetime.now(timezone.utc).isoformat()
                info['photos']=[photo(f,temp,k) for k,f in enumerate(uploads,1)]
                (temp/'request.json').write_text(json.dumps(info,ensure_ascii=False,indent=2),encoding='utf-8')
                temp.rename(target)
            finally:
                if temp.exists():
                    shutil.rmtree(temp)
    return Response(json.dumps({'reference':info['id'][:8].upper()}),mimetype='application/json',status=201)


def create_app(port,inbox):
    host=f'127.0.0.1:{port}'
    inbox=inbox.expanduser().resolve()
    if inbox==SITE or SITE in inbox.parents:
        raise ValueError('Choose a private folder outside site/')
    inbox.mkdir(parents=True,mode=0o700,exist_ok=True)

    @Request.application
    def serve(req):
        req.max_content_length=4*LIMIT+120_000
        req.max_form_memory_size=128_000
        req.max_form_parts=5
        try:
            if req.host!=host:
                return Response(status=403)
            if req.method=='POST' and req.path=='/preview/requests':
                if req.headers.get('Origin')!='http://'+host or req.headers.get('X-Boarded-Preview')!='local':
                    return Response(status=403)
                result=receive(req,inbox)
            elif req.method in ('GET','HEAD'):
                if req.path=='/preview.js':
                    result=Response('window.localIntake=true',mimetype='application/javascript')
                else:
                    result=send_from_directory(SITE,req.path[1:] or 'index.html',req.environ)
            else:
                return Response(status=405)
        except HTTPException as err:
            result=Response(status=err.code)
        except (ValueError,TypeError,KeyError,RecursionError):
            result=Response(status=422)
        except OSError:
            result=Response(status=503)
        result.headers['Cache-Control']='no-store'
        result.headers['X-Content-Type-Options']='nosniff'
        return result
    return serve


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--port',type=int,default=49762)
    parser.add_argument('--inbox',type=Path,default=DEFAULT_INBOX)
    args=parser.parse_args()
    os.umask(0o077)
    run_simple('127.0.0.1',args.port,create_app(args.port,args.inbox),threaded=True,request_handler=QuietHandler)
