"""Python 3.9+，仅使用标准库。"""
from pathlib import Path
import json,re
root=Path(__file__).resolve().parent
def read(name):
    return (root/'src'/name).read_text(encoding='utf-8-sig')
data=json.loads(read('catalog.json'))
assert len(data)==169 and all(not item['files'] for item in data)
js='\n;\n'.join(read(f) for f in ['patch.js','io.js','match.js','board.js','app.js'])
values={'/*__STYLE__*/':'\n'+read('style.css')+'\n','/*__JS__*/':'\n'+js+'\n','/*__DATA__*/':json.dumps(data,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c').replace('\u2028',r'\u2028').replace('\u2029',r'\u2029')}
text=re.sub('|'.join(map(re.escape,values)),lambda m:values[m[0]],read('template.html'))
(root/'index.html').write_bytes(text.encode('utf-8'))
