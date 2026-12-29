"""Add the household mix to site/places.js offline. Read the extracted 98100240.csv from StatCan 98-10-0240-01 on stdin."""
import sys,csv,json
from pathlib import Path
source=Path('site/places.js')
places=json.loads(source.read_text().split('=',1)[1].strip().rstrip(';'))
ids={'1327034':'1307022','1331069':'1310032','1329050':'1301006','1327036':'1307045'}
areas={}
for row in csv.reader(sys.stdin):
 if len(row)>8 and row[2].startswith('2021A0005') and row[3:6]==['Total - Household size','Total - Number of bedrooms','Number of private households']:
  areas.setdefault(row[2][9:],{})[row[7].split('.')[-1]]=int(row[8] or 0)
for c in places:
 key=ids.get(c['id'],c['id'])
 units=[key]+{'5915001':['5915002'],'5915046':['5915051']}.get(key,[])
 sums=[sum(areas[u][k] for u in units) for k in ['1','2','3','5','6','8','9']]
 total,detached,high,duplex,low,rows,semi=sums
 assert total>0
 c['housing']=[round(100*v/total) for v in (detached,high+low+duplex,rows+semi)]
source.write_text('const places = [\n'+',\n'.join(json.dumps(c,ensure_ascii=False,separators=(',',':')) for c in places)+'\n]\n')
