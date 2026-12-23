"""Verify the self-contained build, browser evidence and local rollback copy; do not include browser profiles."""
from pathlib import Path
import json, hashlib, zipfile
base=Path(__file__).resolve().parents[1]
def sha(data): return hashlib.sha256(data).hexdigest()
def get(name): return json.loads((base/'实测'/name).read_text(encoding='utf-8'))
app=sha((base/'固原二中-V3.4.html').read_bytes())
assert sha((base/'基线/固原二中-V3.3.html').read_bytes())=='813cda0f8854b50891f12ec14ea2aec9af78c6a118023356d9f247b1d6c0e0a5'
q=get('电脑与天气测试.json')
b=get('移动性能.json')
video=get('试玩录制.json')
assert q['pass'] and b['valid'] and q['sha256']==app==b['hash']==video['sourceHTML']
assert sha((base/'第一人称试玩.mp4').read_bytes())==video['sha256']
assert len(q['particles'])==22 and len(q['cameras'])==57 and q['layout']==38
for name,entry in q['gallery'].items():
    assert entry['sha256']==sha((base/'实测'/(name+'.jpg')).read_bytes())
assert len(get('自动轮换.json')['data'])>=10 and get('触屏测试.json')['horizontal']['weather']=='snow'
assert all(t[-1] is not None for t in get('通行测试.json')['points'])
files=[p for folder in ('基线','实测','src') for p in (base/folder).rglob('*') if p.is_file()]
files.extend(base/f for f in ['固原二中-V3.4.html','第一人称试玩.mp4','HANDOFF.md','实测与限制.md'])
items={p.relative_to(base).as_posix():sha(p.read_bytes()) for p in sorted(files)}
(base/'SHA256.json').write_text(json.dumps(items,ensure_ascii=False,indent=2),encoding='utf-8')
target=base/'固原二中-V3.4可玩版.zip'
with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,compresslevel=5) as archive:
    for name in [*items,'SHA256.json']:
        archive.write(base/name,'固原二中-V3.4/'+name)
with zipfile.ZipFile(target) as z:
    assert z.testzip() is None and len(z.namelist())==len(items)+1
    for f,d in items.items(): assert sha(z.read('固原二中-V3.4/'+f))==d
print(len(items)+1, target.stat().st_size,sha(target.read_bytes()))
