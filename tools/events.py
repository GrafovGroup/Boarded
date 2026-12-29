"""Summarize Boarded.ca event requests from an Apache combined access log on stdin."""
import collections,csv,re,sys
pattern=re.compile(r'\[([0-9]{2}/[A-Za-z]{3}/[0-9]{4}):[^\]]+\] "GET /assets/event\.svg\?e=(call|start|review|accepted|error)\.(en|fr)\.(home|directory|guide|local|service|product)\.(emergency-board-up|vacant-property-protection|construction-hoarding|backyard-hockey-rinks|custom-cutting-boards|general) HTTP/[^"]+" 200 ')
counts=collections.Counter(m.groups() for line in sys.stdin if (m:=pattern.search(line)))
out=csv.writer(sys.stdout)
out.writerow(['day','action','language','page_type','offering','count'])
for key,n in sorted(counts.items()):out.writerow([*key,n])
