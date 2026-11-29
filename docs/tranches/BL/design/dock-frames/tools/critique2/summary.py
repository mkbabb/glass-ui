# summary.py <probe.json>: the critic probe's readings per tree, one line per morph.
import json,sys
d=json.load(open(sys.argv[1]))
for t,c in d['cells'].items():
    print('=====',t)
    cpu=c.get('cpu',{})
    if 'error' in cpu: print('cpu error',cpu['error'])
    rows=[]
    for m in cpu.get('morphs',[]):
        for k in ('open','close'):
            r=m[k]
            if not r: print(m['k'],k,'none'); continue
            print(m['k'],k,'dts',r['dts'],'ms',r['ms'],'sMax',r['sMax']['max'],r['sMax']['dt'],'seal',r['seal']['max'],r['seal']['dt'],'plate',r['plate']['maxShare'],'both',r['both'])
            rows.append((k,max(r['sMax']['max'],r['seal']['max'])))
    for k in ('open','close'):
        v=[x for kk,x in rows if kk==k]
        if v: print(k,'largest face step per morph:',v,'>0.4:',sum(1 for x in v if x>0.4),'of',len(v))
    rv=c.get('reverse',{})
    if 'error' in rv: print('reverse error',rv['error'])
    for k in ('openReversed','closeReversed'):
        x=rv.get(k)
        if x and x.get('read'): print(k,'fired',x['fired'],'ms',x['read']['ms'],'sMax',x['read']['sMax'],'seal',x['read']['seal'],'both',x['read']['both'],'seatDrift',x['seatDrift'])
    ins=c.get('insert',{})
    print('insert add',{k:ins.get('add',{}).get(k) for k in ('lowest','framesUnder','msUnder')},'remove',{k:ins.get('remove',{}).get(k) for k in ('lowest','framesUnder','msUnder')})
