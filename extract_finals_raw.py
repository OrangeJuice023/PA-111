from pypdf import PdfReader
r = PdfReader(r'D:\Documents\PA 111\source-materials\finals\PA 111 finals_raw notes.pdf')
text = []
for i,p in enumerate(r.pages):
    text.append(f'===PAGE {i+1}===\n' + (p.extract_text() or ''))
with open(r'D:\Documents\PA 111\docs\finals\FINALS_RAW_EXTRACT.txt','w',encoding='utf-8') as f:
    f.write('\n\n'.join(text))
print(len(r.pages))
