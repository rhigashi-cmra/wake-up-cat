"""Makes the first-draft sounds (needs numpy). Replace any .wav in assets/sound to upgrade it.
Music files are exactly one bar: 4 beats at the bpm in assets/manifest.js."""
import os,wave,numpy as np
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','sound');R=22050;B=.6
rng=np.random.default_rng(2)
T=lambda d:np.arange(int(R*d))/R
def tone(f0,f1,d,v=.5,shape='sin',vib=0):
    t=T(d);f=np.geomspace(f0,f1,len(t))*(1+vib*np.sin(2*np.pi*7*t));p=2*np.pi*np.cumsum(f)/R
    s=np.sin(p) if shape=='sin' else sum(np.sin(k*p)/k for k in range(1,8))*.6
    return v*s*np.minimum(1,t/.006)*np.exp(-3.5*t/d)*np.minimum(1,(d-t)/.01)
def noise(d,v=.4,w=6,k=5):
    t=T(d);return v*np.convolve(rng.standard_normal(len(t)),np.ones(w)/w**.5,'same')*.5*np.exp(-k*t/d)*np.minimum(1,(d-t)/.01)
def mix(d,*parts):
    o=np.zeros(int(R*d))
    for at,s in parts:
        i=int(at*R);s=s[:len(o)-i];o[i:i+len(s)]+=s
    return o
def save(n,s):
    s=np.clip(s,-1,1);w=wave.open(os.path.join(O,n+'.wav'),'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(R);w.writeframes((s*32000).astype('<i2').tobytes());w.close()
kick=lambda v=.6:tone(160,50,.22,v)
ding=lambda v=.4:tone(880,880,.4,v)+tone(1320,1320,.4,v*.5)
tick=lambda v=.18:noise(.05,v,1)
def bar(bass,mel,boss):
    p=[(0,kick(.75 if boss else .55)),(B,ding(.42)),(B,noise(.12,.5,2)),(2*B,tick(.3)),(3*B,tick(.3))]
    p+=[(i*B/2 if boss else i*B,tone(f,f,.28 if boss else .5,.3 if boss else .22,'buzz' if boss else 'sin')) for i,f in enumerate(bass)]
    p+=[(i*B/2,tone(f,f,.3,.09)) for i,f in enumerate(mel) if f]
    if boss:p.append((2*B,kick(.5)))
    return mix(4*B,*p)
save('music-sleep-a',bar([131,196,165,196],[0,0,0,523,659,0,587,523],0))
save('music-sleep-b',bar([110,165,131,196],[0,0,0,440,523,0,494,392],0))
save('music-boss-a',bar([82,82,98,82,110,82,98,92],[],1))
save('music-boss-b',bar([82,82,98,82,123,110,98,92],[],1))
save('throw',noise(.18,.35,4,3)); save('hit',mix(.3,(0,tone(320,80,.2,.6)),(0,noise(.22,.7,5))))
save('splat',mix(.4,(0,noise(.35,.8,14)),(0,tone(200,60,.25,.5)),(.08,tone(300,520,.1,.2))))
save('bawk',mix(.75,(0,tone(420,520,.09,.4,'buzz')),(.13,tone(420,520,.09,.4,'buzz')),(.27,tone(480,900,.14,.5,'buzz')),(.4,tone(900,500,.3,.5,'buzz'))))
save('snore',mix(1.0,(0,noise(.5,.3,30,1.5)*(1+np.sin(2*np.pi*26*T(.5)))/2),(.55,tone(520,300,.4,.1))))
save('huh',mix(.4,(0,tone(420,760,.3,.35,'buzz',.03))))
save('growl',mix(1.3,(0,tone(130,70,1.2,.7,'buzz',.12)),(0,noise(1.1,.4,20,2)),(.1,tone(700,300,.9,.25,'buzz',.05))))
save('meow',mix(.7,(0,tone(520,860,.22,.4,'buzz')),(.18,tone(860,420,.5,.4,'buzz',.02))))
save('win',mix(2.2,*[(i*.14,tone(f,f,.5,.35)) for i,f in enumerate([523,659,784,1047,784,1047])],(.84,tone(1319,1319,1.2,.3)),(.84,tone(523,523,1.2,.3))))
