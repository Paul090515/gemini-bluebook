from pathlib import Path
import json,csv,re,base64,zipfile,xml.etree.ElementTree as ET
from html.parser import HTMLParser
root=Path(__file__).resolve().parent.parent
name='Gemini使用说明蓝皮书'
def read(n):return (root/n).read_text(encoding='utf-8-sig')
def rows(n):return list(csv.DictReader(read('practice/'+n).splitlines()))
html=read('index.html')
assert html==read(name+'.html')
book=json.loads(read('book.json'))
manifest=json.loads(read('manifest.json'))
md=read(name+'.md')
assert len(book['chapters'])==manifest['chapters']==20
assert manifest['coverIcon']=='assets/brand.svg'
icon=(root/manifest['coverIcon']).read_bytes()
assert base64.b64encode(icon).decode() in html and 'assets/brand.svg' in md
assert manifest['figures']==20 and manifest['prompts']==html.count('class="prompt"')
assert '<!--FIG-->' not in html+md and '/Users/' not in html+md
assert not re.search(r'(?:src|href)="(?:file:|assets/|practice/)',html)
class Parser(HTMLParser):
 def __init__(self):
  super().__init__();self.ids=set();self.local=[];self.downloads=[];self.urls=set()
 def handle_starttag(self,tag,attrs):
  kv=dict(attrs)
  if 'id' in kv:
   assert kv['id'] not in self.ids
   self.ids.add(kv['id'])
  if tag!='a':return
  u=kv.get('href','')
  if u.startswith('#'):self.local.append(u[1:])
  if u.startswith('https://'):self.urls.add(u)
  if 'download' in kv:
   f=kv['download']
   p=root/'可编辑稿与配图.zip' if f.endswith('.zip') else root/'practice'/f
   assert base64.b64decode(u.split(',',1)[1],validate=True)==p.read_bytes()
   self.downloads.append(f)
parser=Parser();parser.feed(html)
assert not set(parser.local)-parser.ids
assert len(set(parser.downloads))==5
assert parser.urls==set(json.loads(read('sources.json'))['urls'])
for i,c in enumerate(book['chapters'],1):
 s=read('chapters/'+c['file'])
 assert s.count('<!--FIG-->')==1 and s.count('## 官方参考')==1 and '```text' in s
 assert c['title'] in html and c['title'] in md and 'task-'+str(i) in parser.ids
 ET.parse(root/f'assets/guide-{i:02}.svg')
for path in re.findall(r'\]\(((?:assets|practice)/[^)]+)\)',md):assert (root/path).is_file(),path
with zipfile.ZipFile(root/'可编辑稿与配图.zip') as z:
 assert z.testzip() is None and len(z.namelist())==26
 assert all(z.read(n)==(root/n).read_bytes() for n in z.namelist())
assert manifest['prompts']==23 and 'class="prompt example"' not in html
assert all(s in read('practice/06-活动变更.txt') for s in ['19:10','19:30','21:00','南门平台','40 人','尚未批准'])
data=rows('07-渠道统计.csv')
assert len(data)==4
for channel,counts in [('公众号',[200,20,15]),('社群',[100,16,12]),('',[300,36,27])]:
 actual=[sum(int(r[f]) for r in data if not channel or r['渠道']==channel) for f in ['访问人次','确认人数','到场人数']]
 assert actual==counts and actual[2]*4==actual[1]*3
assert read('assets/guide-08.svg')==read('assets/poster-proof.svg')
assert all(s in read('assets/guide-08.svg') for s in ['19:00 至 21:00','北门草坪','限 60 人'])
assert (root/'practice/08-海报校样.pdf').read_bytes().startswith(b'%PDF')
print('通过网页、练习与可编辑包核验',len(parser.urls),'个官方链接')
