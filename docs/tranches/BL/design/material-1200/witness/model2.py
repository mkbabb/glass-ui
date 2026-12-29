from model import *
def oklab(c):
    r,g,b=map(lin,c); l=(.4122214708*r+.5363325363*g+.0514459929*b)**(1/3); m=(.2119034982*r+.6806995451*g+.1073969566*b)**(1/3); s=(.0883024619*r+.2817188376*g+.6299787005*b)**(1/3)
    return (.2104542553*l+.793617785*m-.0040720468*s,1.9779984951*l-2.428592205*m+.4505937099*s,.0259040371*l+.7827717662*m-.808675766*s)
def unlab(L,a,b):
    l=(L+.3963377774*a+.2158037573*b)**3; m=(L-.1055613458*a-.0638541728*b)**3; s=(L-.0894841775*a-1.2914855480*b)**3
    return tuple(enc(v) for v in (4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.7076147010*s))
def mix(a,b,t): return unlab(*[x*(1-t)+y*t for x,y in zip(oklab(a),oklab(b))])
def hx(c): return '#'+''.join('%02x'%round(x*255) for x in c)
def dE(a,b): return math.dist(oklab(a),oklab(b))
W=(1,1,1); lm=hsl(30,26,35); muted=hsl(34,16,72)
if __name__=='__main__':
    page=hsl(48,12,98) ; dpage=(11/255,10/255,9/255)
    dcard=hsl(26,22,17); lcard=hsl(30,85,97); lfg=hsl(24,10,10); dfg=hsl(30,14,90)
    dstrong=oklch(.835,.0117,78.27); amber=oklch(.813,.109,78.2)
    print('now light well',hx(hsl(36,40,92)),oklab(hsl(36,40,92)))
    for t in (.04,.05,.06,.08):
        p=mix(lcard,lfg,t); k=(0,0,0); pl=over(lcard,.892,k)
        print('L',t,hx(p),'C %.3f'%math.hypot(*oklab(p)[1:]),'on black',round(cr(over(p,.892,k),lm),2),'in plate/black',round(cr(over(p,.892,pl),lm),2),'on card',hx(over(p,.892,lcard)),round(cr(over(p,.892,lcard),lm),2),'dE card',round(dE(over(p,.892,lcard),lcard),3))
    for b in (.873,.88):
        pl=over(dcard,b,W); row=over(amber,.12,pl)
        print('dark',b,'strong .835 rest',round(cr(pl,dstrong),2),'row',round(cr(row,dstrong),2),'muted',round(cr(pl,muted),2),'fg',round(cr(pl,dfg),2))
        for t in (.08,.16,.24):
            p=mix(dcard,dpage,t); print('  D well',t,hx(p),'on card',hx(over(p,b,dcard)),'dE',round(dE(over(p,b,dcard),dcard),3),'placeholder over white',round(cr(over(p,b,W),muted),2),'plate/white',round(cr(over(p,b,pl),muted),2))
    for L in (.78,.8,.82,.84,.86):
        for C in (.1,.12):
            q=oklch(L,C,318.1); pl=over(dcard,.88,W); row=over(amber,.12,pl); print('primary',L,C,round(cr(pl,q),2),round(cr(row,q),2),end=' | ')
    print()
    for L,C in ((.8,.12),(.87,.08),(.79,.12)):
        q=oklch(L,C,27.5); print('red',L,round(cr(pl,q),2),round(cr(row,q),2))
