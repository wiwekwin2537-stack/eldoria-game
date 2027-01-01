"""เปิด zip ใหญ่บนเว็บโดยดึงเฉพาะไฟล์ที่ต้องการ (HTTP range)"""
import io,urllib.request,zipfile,ssl,os
CA=os.path.expanduser('~/.ccr/ca-bundle.crt')
class Remote(io.RawIOBase):
    def __init__(s,url,blk=1<<20):
        s.url=url;s.blk=blk;s.pos=0;s.c={};s.ctx=ssl.create_default_context(cafile=CA) if os.path.exists(CA) else None
        r=urllib.request.urlopen(urllib.request.Request(url,headers={'Range':'bytes=0-0'}),context=s.ctx,timeout=60);s.real=r.geturl();s.size=int(r.headers['Content-Range'].split('/')[1])
    def seekable(s):return True
    def readable(s):return True
    def tell(s):return s.pos
    def seek(s,o,w=0):s.pos=o if w==0 else s.pos+o if w==1 else s.size+o;return s.pos
    def _b(s,i):
        if i not in s.c:
            a=i*s.blk;b=min(s.size,a+s.blk)-1
            for k in range(3):
                try:s.c[i]=urllib.request.urlopen(urllib.request.Request(s.real if k==0 else s.url,headers={'Range':f'bytes={a}-{b}'}),context=s.ctx,timeout=90).read();break
                except Exception as e:
                    if k==2:raise
            if len(s.c)>60:s.c.pop(next(iter(s.c)))
        return s.c[i]
    def read(s,n=-1):
        if n<0:n=s.size-s.pos
        n=min(n,s.size-s.pos);o=b''
        while n>0:
            i=s.pos//s.blk;d=s._b(i)[s.pos-i*s.blk:][:n];o+=d;s.pos+=len(d);n-=len(d)
        return o
    def readinto(s,b):d=s.read(len(b));b[:len(d)]=d;return len(d)
def openzip(u):return zipfile.ZipFile(Remote(u))
