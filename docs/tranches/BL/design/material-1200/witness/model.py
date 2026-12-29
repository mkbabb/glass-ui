import colorsys
def hsl(h,s,l): r,g,b=colorsys.hls_to_rgb(h/360,l/100,s/100); return (r,g,b)
def lin(c): return c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4
def Y(c): return .2126*lin(c[0])+.7152*lin(c[1])+.0722*lin(c[2])
def cr(a,b): a,b=sorted((Y(a),Y(b)),reverse=True); return (a+.05)/(b+.05)
def over(f,a,b): return tuple(x*a+y*(1-a) for x,y in zip(f,b))
if __name__=="__main__":
    card=hsl(26,22,17); muted=hsl(34,16,72); strong=hsl(36,13,81); W=(1,1,1)
    for a in (.77,.86,.87,.873,.88,.89,.9): print(a,[round(cr(over(card,a,W),i),2) for i in (muted,strong)])
    lc=hsl(30,85,97); lm=hsl(30,26,35)
    for a in (.88,.892,.9): print('light',a,round(cr(over(lc,a,(0,0,0)),lm),2))
import math
def enc(c): c=max(0,min(1,c)); return 12.92*c if c<=.0031308 else 1.055*c**(1/2.4)-.055
def oklch(L,C,h):
    a=C*math.cos(math.radians(h)); b=C*math.sin(math.radians(h))
    l=(L+.3963377774*a+.2158037573*b)**3; m=(L-.1055613458*a-.0638541728*b)**3; s=(L-.0894841775*a-1.2914855480*b)**3
    return tuple(enc(v) for v in (4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.7076147010*s))
if __name__=="__main__":
    inks={'fg':hsl(30,14,90),'muted':muted,'primary':oklch(.739,.134,318.1),'red':oklch(.702,.184,27.5),'success':oklch(.805,.186,151.6),'warning':oklch(.809,.15,76.6),'info':oklch(.713,.138,259.5),'amber':oklch(.813,.109,78.2)}
    amber=inks['amber']
    print('dark over white'); 
    for a in (.873,.88,.89,.9,.91,.92,.93): 
        p=over(card,a,W); print(a,{k:round(cr(p,v),2) for k,v in inks.items()},'row12%',{k:round(cr(over(amber,.12,p),v),2) for k,v in inks.items()},'perim .55/.6',round(cr(over(inks['fg'],.55,p),p),2),round(cr(over(inks['fg'],.6,p),p),2))
    p=card; print('card',{k:round(cr(p,v),2) for k,v in inks.items()})
    li={'fg':hsl(24,10,10),'muted':lm,'red':oklch(.48,.19,27.5),'success':oklch(.6,.192,149.5),'warning':oklch(.635,.165,70.6),'info':oklch(.626,.186,259.6)}
    for a in (.892,.928,.964,1):
        p=over(lc,a,(0,0,0)); print('light',a,{k:round(cr(p,v),2) for k,v in li.items()},'perim .55',round(cr(over(li['fg'],.55,p),p),2))
    # wells
    page=(11/255,10/255,9/255)
    print([round(x*255) for x in over(card,.873,page)], [round(x*255) for x in card])
