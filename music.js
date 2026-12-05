/* Invitation Studio — original music, composed and synthesised in the browser */
window.MUSIC=(()=>{
const SR=48000;
const rng=s=>{s=(s%2147483646)+1;return()=>(s=(s*16807)%2147483647)/2147483647};
const SC={yaman:[0,2,4,6,7,9,11],major:[0,2,4,5,7,9,11],khamaj:[0,2,4,5,7,9,10],minor:[0,2,3,5,7,8,10],bhairavi:[0,1,3,5,7,8,10],penta:[0,2,4,7,9]};
const TRACKS=[
 {id:'shehnai',title:'Shubh Aarambh',sub:'Shehnai · tanpura · tabla',cat:['Traditional','Wedding'],bpm:72,root:146.83,scale:'yaman',prog:[0,0,4,4,3,3,4,0],lead:'shehnai',leadOct:1,comp:'pad',perc:'tabla',drone:1,rhythm:'slow',seed:11,c:['#7a1f2b','#e2b55a']},
 {id:'mehendi',title:'Mehendi Ki Raat',sub:'Sitar · tabla · shaker',cat:['Festive','Traditional'],bpm:98,root:220,scale:'khamaj',prog:[0,0,3,4,0,6,3,4],lead:'sitar',leadOct:0,comp:'strum',perc:'tabla',drone:1,rhythm:'busy',seed:23,c:['#2f6a34','#f2c14e']},
 {id:'royal',title:'Royal Entry',sub:'Strings · brass · dhol',cat:['Wedding','Grand'],bpm:84,root:196,scale:'major',prog:[0,4,5,3,0,4,3,4],lead:'brass',leadOct:0,comp:'pad',perc:'royal',bass:1,bells:1,rhythm:'march',seed:37,c:['#1d2a48','#d6b46a']},
 {id:'vows',title:'Forever Vows',sub:'Piano · soft strings',cat:['Romantic','Wedding'],bpm:72,root:174.61,scale:'major',prog:[0,4,5,3,0,4,3,4],lead:'piano',leadOct:1,comp:'arp',perc:'none',bass:1,bells:1,rhythm:'slow',seed:41,c:['#c98a96','#fff2f4']},
 {id:'sangeet',title:'Sangeet Nights',sub:'Dhol · bass · synth',cat:['Dance','Festive'],bpm:112,root:164.81,scale:'minor',prog:[0,0,5,6,0,0,3,4],lead:'synth',leadOct:1,comp:'stab',perc:'bhangra',bass:1,rhythm:'busy',seed:53,c:['#14203a','#ff8fb8']},
 {id:'haldi',title:'Haldi Sunshine',sub:'Pluck · bells · claps',cat:['Festive','Happy'],bpm:106,root:261.63,scale:'penta',prog:[0,0,3,3,0,0,3,4],lead:'pluck',leadOct:0,comp:'strum',perc:'pop',bass:1,bells:1,rhythm:'busy',seed:67,c:['#d99a1e','#fff3b0']},
 {id:'bansuri',title:'Lakeside Bansuri',sub:'Flute · drone · chimes',cat:['Calm','Traditional'],bpm:64,root:146.83,scale:'penta',prog:[0,0,3,3,4,4,0,0],lead:'flute',leadOct:1,comp:'pad',perc:'soft',drone:1,bells:1,rhythm:'slow',seed:79,c:['#2a5a98','#bfe0ee']},
 {id:'musicbox',title:'Little Love Story',sub:'Music box · pad',cat:['Romantic','Calm'],bpm:88,root:220,scale:'major',prog:[0,5,3,4,0,5,3,4],lead:'mbox',leadOct:1,comp:'pad',perc:'none',bass:0,rhythm:'busy',seed:83,c:['#b65a70','#fbe2e8']},
 {id:'bhairavi',title:'Vidaai Bhairavi',sub:'Sarangi feel · tanpura',cat:['Calm','Traditional'],bpm:60,root:138.59,scale:'bhairavi',prog:[0,0,3,3,4,4,0,0],lead:'shehnai',leadOct:0,comp:'pad',perc:'soft',drone:1,rhythm:'slow',seed:97,c:['#4a2b3a','#e7849a']},
 {id:'baraat',title:'Baraat Beats',sub:'Dhol · brass · claps',cat:['Dance','Festive'],bpm:120,root:196,scale:'khamaj',prog:[0,0,3,4,0,0,4,0],lead:'brass',leadOct:0,comp:'stab',perc:'bhangra',bass:1,rhythm:'busy',seed:101,c:['#c2501b','#ffd24a']}
];
function ir(ctx,sec){const len=Math.floor(sec*ctx.sampleRate),b=ctx.createBuffer(2,len,ctx.sampleRate),R=rng(5);for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<len;i++)d[i]=(R()*2-1)*Math.pow(1-i/len,3.2)}return b}
function noiseBuf(ctx){const b=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),d=b.getChannelData(0),R=rng(7);for(let i=0;i<d.length;i++)d[i]=R()*2-1;return b}
function bus(E,pan,wet,vol=1){const g=E.ctx.createGain();g.gain.value=vol;const p=E.ctx.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(E.master);const w=E.ctx.createGain();w.gain.value=wet;p.connect(w);w.connect(E.rs);return g}
function osc(E,type,f,t,t1,dest,detune=0){const o=E.ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(detune)o.detune.value=detune;o.connect(dest);o.start(t);o.stop(t1);return o}
function envG(E,dest,t,a,v,d,rel){const g=E.ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+a+Math.max(0,d-a));g.gain.exponentialRampToValueAtTime(.0001,t+d+rel);g.connect(dest);return g}
function filt(E,type,f,q,dest){const b=E.ctx.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;b.connect(dest);return b}
function vib(E,o,t,f,rate,depth,delay=.18){const l=E.ctx.createOscillator(),g=E.ctx.createGain();l.frequency.value=rate;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(f*depth,t+delay+.25);l.connect(g);g.connect(o.frequency);l.start(t);l.stop(t+8)}
function noise(E,t,d,dest){const s=E.ctx.createBufferSource();s.buffer=E.nb;s.connect(dest);s.start(t,Math.random()*.5);s.stop(t+d)}
/* instruments */
const INS={
 piano(E,b,t,f,d,v){const g=E.ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(v*.32,t+.45);g.gain.exponentialRampToValueAtTime(.0001,t+d+1.4);const lp=filt(E,'lowpass',3800,.5,b);g.connect(lp);const e=t+d+1.5;osc(E,'sine',f,t,e,g);const h=E.ctx.createGain();h.gain.value=.22;h.connect(g);osc(E,'triangle',f*2,t,e,h);const h3=E.ctx.createGain();h3.gain.value=.06;h3.connect(g);osc(E,'sine',f*3.01,t,e,h3)},
 sitar(E,b,t,f,d,v){const g=E.ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.9,d+.8));const bp=filt(E,'bandpass',f*3,1.2,b);const lp=filt(E,'lowpass',f*8,6,bp);lp.frequency.setValueAtTime(f*14,t);lp.frequency.exponentialRampToValueAtTime(f*3,t+.35);g.connect(lp);g.connect(filt(E,'lowpass',f*4,.7,b));const o=osc(E,'sawtooth',f,t,t+d+1,g);o.frequency.setValueAtTime(f*.985,t);o.frequency.exponentialRampToValueAtTime(f,t+.06);osc(E,'sawtooth',f*2.003,t,t+d+1,g)},
 pluck(E,b,t,f,d,v){const g=E.ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+.55);const lp=filt(E,'lowpass',f*6,1,b);lp.frequency.setValueAtTime(f*10,t);lp.frequency.exponentialRampToValueAtTime(f*1.5,t+.3);g.connect(lp);osc(E,'triangle',f,t,t+.6,g);osc(E,'square',f*2,t,t+.6,(()=>{const k=E.ctx.createGain();k.gain.value=.15;k.connect(g);return k})())},
 flute(E,b,t,f,d,v){const g=envG(E,filt(E,'lowpass',f*5,.4,b),t,.12,v,d,.28);const o=osc(E,'sine',f,t,t+d+.4,g);o.frequency.setValueAtTime(f*.97,t);o.frequency.exponentialRampToValueAtTime(f,t+.09);vib(E,o,t,f,5.2,.006,.3);const h=E.ctx.createGain();h.gain.value=.12;h.connect(g);osc(E,'triangle',f*2,t,t+d+.4,h);const n=envG(E,filt(E,'bandpass',f*2.2,1.2,b),t,.06,v*.14,d,.2);noise(E,t,d+.3,n)},
 shehnai(E,b,t,f,d,v,pf){const lp=filt(E,'lowpass',3400,.7,b),bp=filt(E,'peaking',1250,1.6,lp);bp.gain.value=9;const g=envG(E,bp,t,.06,v*.55,d,.18);const o=osc(E,'sawtooth',pf||f,t,t+d+.3,g);if(pf)o.frequency.exponentialRampToValueAtTime(f,t+.12);vib(E,o,t,f,6,.009,.25);const k=E.ctx.createGain();k.gain.value=.35;k.connect(g);const o2=osc(E,'square',pf||f,t,t+d+.3,k,6);if(pf)o2.frequency.exponentialRampToValueAtTime(f,t+.12)},
 brass(E,b,t,f,d,v){const lp=filt(E,'lowpass',900,1.5,b);lp.frequency.setValueAtTime(700,t);lp.frequency.linearRampToValueAtTime(2600,t+.09);lp.frequency.linearRampToValueAtTime(1600,t+d);const g=envG(E,lp,t,.05,v*.6,d,.16);const o=osc(E,'sawtooth',f,t,t+d+.3,g);vib(E,o,t,f,5,.004,.35);osc(E,'sawtooth',f,t,t+d+.3,g,9)},
 synth(E,b,t,f,d,v){const lp=filt(E,'lowpass',2400,4,b);lp.frequency.setValueAtTime(4200,t);lp.frequency.exponentialRampToValueAtTime(1100,t+.25);const g=envG(E,lp,t,.01,v*.42,Math.min(d,.35),.2);osc(E,'sawtooth',f,t,t+d+.3,g,-8);osc(E,'square',f,t,t+d+.3,g,8)},
 mbox(E,b,t,f,d,v){const g=E.ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+1.4);g.connect(b);osc(E,'sine',f,t,t+1.5,g);const k=E.ctx.createGain();k.gain.value=.25;k.connect(g);osc(E,'sine',f*4,t,t+1.5,k);const k2=E.ctx.createGain();k2.gain.value=.12;k2.connect(g);osc(E,'sine',f*6.9,t,t+.5,k2)},
 bell(E,b,t,f,d,v){const g=E.ctx.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+3);g.connect(b);for(const[m,a]of[[1,1],[2.76,.35],[5.4,.12],[8.93,.05]]){const k=E.ctx.createGain();k.gain.value=a;k.connect(g);osc(E,'sine',f*m,t,t+3.1,k)}},
 pad(E,b,t,fs,d,v){const lp=filt(E,'lowpass',1500,.6,b);const g=envG(E,lp,t,.7,v,d,1.6);for(const f of fs)for(const dt of[-9,0,9])osc(E,'sawtooth',f,t,t+d+1.7,g,dt)},
 bass(E,b,t,f,d,v){const lp=filt(E,'lowpass',520,1,b);const g=envG(E,lp,t,.01,v,d*.8,.15);osc(E,'sine',f,t,t+d+.2,g);const k=E.ctx.createGain();k.gain.value=.4;k.connect(g);osc(E,'triangle',f,t,t+d+.2,k)}
};
/* percussion */
const PC={
 ge(E,b,t,v){const g=envG(E,b,t,.004,v,.05,.55);const o=osc(E,'sine',130,t,t+.7,g);o.frequency.exponentialRampToValueAtTime(78,t+.22)},
 na(E,b,t,v){const g=envG(E,b,t,.002,v*.7,.02,.32);osc(E,'sine',540,t,t+.4,g);osc(E,'sine',1080,t,t+.2,(()=>{const k=E.ctx.createGain();k.gain.value=.25;k.connect(g);return k})());const n=envG(E,filt(E,'bandpass',3200,1,b),t,.001,v*.35,.01,.05);noise(E,t,.08,n)},
 tin(E,b,t,v){const g=envG(E,b,t,.002,v*.55,.02,.2);osc(E,'sine',640,t,t+.3,g)},
 dholB(E,b,t,v){const g=envG(E,b,t,.003,v*1.1,.03,.42);const o=osc(E,'sine',84,t,t+.5,g);o.frequency.exponentialRampToValueAtTime(48,t+.14);const n=envG(E,filt(E,'lowpass',500,1,b),t,.001,v*.5,.01,.08);noise(E,t,.1,n)},
 dholT(E,b,t,v){const n=envG(E,filt(E,'bandpass',2300,1.4,b),t,.001,v*.8,.01,.09);noise(E,t,.12,n);const g=envG(E,b,t,.001,v*.35,.01,.07);osc(E,'triangle',420,t,t+.1,g)},
 kick(E,b,t,v){const g=envG(E,b,t,.002,v,.02,.32);const o=osc(E,'sine',150,t,t+.4,g);o.frequency.exponentialRampToValueAtTime(44,t+.1)},
 clap(E,b,t,v){const f=filt(E,'bandpass',1600,.9,b);for(const k of[0,.011,.022]){const g=envG(E,f,t+k,.001,v*.7,.004,k===.022?.16:.02);noise(E,t+k,.2,g)}},
 hat(E,b,t,v){const n=envG(E,filt(E,'highpass',7500,.5,b),t,.001,v*.35,.005,.04);noise(E,t,.06,n)},
 shaker(E,b,t,v){const n=envG(E,filt(E,'highpass',5200,.6,b),t,.025,v*.22,.03,.06);noise(E,t,.14,n)},
 timp(E,b,t,v){const g=envG(E,b,t,.004,v,.05,1.3);const o=osc(E,'sine',98,t,t+1.5,g);o.frequency.exponentialRampToValueAtTime(90,t+.6);const n=envG(E,filt(E,'lowpass',300,1,b),t,.001,v*.4,.01,.2);noise(E,t,.25,n)}
};
const PAT={// per bar, eighth-note slots [inst,vol]
 tabla:[[['ge',.9],['na',.6]],[['tin',.4]],[['na',.6]],[['tin',.45]],[['na',.55]],[['tin',.35],['ge',.4]],[['ge',.8],['na',.55]],[['na',.5]]],
 soft:[[['ge',.5]],[['shaker',.6]],[['tin',.25]],[['shaker',.5]],[['ge',.3]],[['shaker',.6]],[['tin',.25]],[['shaker',.5]]],
 bhangra:[[['dholB',1],['kick',.8]],[['dholT',.5],['hat',.5]],[['dholT',.7],['clap',.7]],[['dholB',.8],['hat',.5]],[['kick',.8],['dholT',.4]],[['dholB',.9],['hat',.5]],[['dholT',.8],['clap',.7]],[['dholT',.5],['hat',.6]]],
 pop:[[['kick',.8]],[['shaker',.7]],[['clap',.6],['shaker',.5]],[['shaker',.7]],[['kick',.7]],[['kick',.5],['shaker',.6]],[['clap',.6]],[['shaker',.7]]],
 royal:[[['timp',.9],['dholB',.6]],[],[['dholT',.4]],[['dholT',.3]],[['dholB',.6]],[],[['timp',.5]],[['dholT',.45]]],
 none:[]
};
const RHY={slow:[[0,2],[2,1],[3,1],[4,3],[7,1]],busy:[[0,.5],[.5,.5],[1,1],[2,.5],[2.5,.5],[3,1],[4,1],[5,.5],[5.5,.5],[6,2]],march:[[0,1.5],[1.5,.5],[2,1],[3,1],[4,2],[6,1],[7,1]]};
function phrase(T){const R=rng(T.seed),N=SC[T.scale].length,rh=RHY[T.rhythm],out=[];let cur=N+2;
 const make=(bars,prev)=>{const notes=[];for(const[bt,dur]of rh){const bar=bars+Math.floor(bt/4),ch=T.prog[bar%T.prog.length];let deg;
   if(bt%2===0){const tones=[ch,ch+2,ch+4,ch+N,ch+N+2,ch-N+4];deg=tones.reduce((a,b)=>Math.abs(b-cur)<Math.abs(a-cur)?b:a);if(R()<.3)deg=tones[(R()*tones.length)|0]}else deg=cur+(R()<.5?1:-1)*(R()<.8?1:2);
   deg=Math.max(N-3,Math.min(2*N+3,deg));cur=deg;notes.push({b:bars*4+bt,d:dur,deg})}return notes};
 const A=make(0),B=make(2),Cc=make(4),D=make(6);const last=D[D.length-1];last.deg=N+T.prog[7%T.prog.length];
 return[...A,...B,...Cc,...D]}
const freq=(T,deg,oct=0)=>{const s=SC[T.scale],N=s.length,o=Math.floor(deg/N),i=((deg%N)+N)%N;return T.root*Math.pow(2,(s[i]+12*(o-1+oct))/12)};
async function render(id,secs){const T=TRACKS.find(t=>t.id===id)||TRACKS[0];secs=Math.max(4,secs);const ctx=new OfflineAudioContext(2,Math.ceil(secs*SR),SR);
 const comp=ctx.createDynamicsCompressor();comp.threshold.value=-16;comp.ratio.value=3;comp.connect(ctx.destination);
 const master=ctx.createGain();master.gain.value=.0001;master.connect(comp);master.gain.exponentialRampToValueAtTime(.85,1.2);master.gain.setValueAtTime(.85,Math.max(1.3,secs-2.4));master.gain.linearRampToValueAtTime(0,secs);
 const rev=ctx.createConvolver();rev.buffer=ir(ctx,2.6);rev.connect(comp);const rs=ctx.createGain();rs.gain.value=.9;rs.connect(rev);
 const E={ctx,master,rs,nb:noiseBuf(ctx)};
 const bt=60/T.bpm,bar=bt*4,nb=Math.ceil(secs/bar)+1,N=SC[T.scale].length;
 const bL=bus(E,.05,.35,.9),bC=bus(E,-.2,.42,.55),bB=bus(E,0,.08,.75),bP=bus(E,.12,.14,.7),bD=bus(E,0,.3,.35),bBell=bus(E,.3,.55,.28);
 if(T.drone){const pa=T.root*.75,sa=T.root;for(let t=0;t<secs;t+=2.4)[[pa,0],[sa,.6],[sa,1.2],[sa/2,1.8]].forEach(([f,o])=>{if(t+o<secs)INS.sitar(E,bD,t+o,f/2,1.6,.5)})}
 const mel=phrase(T);let pf=null;
 for(let b=0;b<nb;b++){const t0=b*bar;if(t0>secs)break;const ch=T.prog[b%T.prog.length],tones=[ch,ch+2,ch+4].map(d=>freq(T,d,0));
  if(T.comp==='pad')INS.pad(E,bC,t0,tones,bar*.95,.06);
  else if(T.comp==='arp'){const ar=[0,1,2,1,3,2,1,2].map(k=>k===3?tones[0]*2:tones[k]);ar.forEach((f,k)=>INS.piano(E,bC,t0+k*bt/2,f,bt*.6,.18));INS.pad(E,bC,t0,tones,bar,.025)}
  else if(T.comp==='strum'){[0,1.5,2,3.5].forEach(k=>tones.forEach((f,j)=>INS[T.lead==='sitar'?'pluck':'pluck'](E,bC,t0+k*bt+j*.018,f,.3,.11)))}
  else if(T.comp==='stab'){[.5,1.5,2.5,3.5].forEach(k=>tones.forEach(f=>INS.synth(E,bC,t0+k*bt,f,.12,.07)));INS.pad(E,bC,t0,tones,bar,.025)}
  if(T.bass){const f=freq(T,ch,-1);INS.bass(E,bB,t0,f,bt*1.6,.5);INS.bass(E,bB,t0+2*bt,T.perc==='bhangra'?f*1.5:f,bt*1.4,.42)}
  const pat=PAT[T.perc]||[];if(b>=1||T.perc==='bhangra')pat.forEach((slot,k)=>slot.forEach(([nm,v])=>PC[nm](E,bP,t0+k*bt/2,v*.8)));
  if(T.bells&&b%4===2)INS.bell(E,bBell,t0+bt*3,freq(T,ch+N*1+4,1),1,.32);
  if(b>=2){const pb=(b-2)%8,round=Math.floor((b-2)/8);for(const m of mel){if(Math.floor(m.b/4)!==pb)continue;const t=t0+(m.b%4)*bt;if(t>secs-.3)continue;const f=freq(T,m.deg+(round%2&&T.rhythm!=='slow'?0:0),T.leadOct);INS[T.lead](E,bL,t,f,m.d*bt*.95,T.lead==='piano'||T.lead==='mbox'?.3:.34,pf);pf=f}}
 }
 const out=await ctx.startRendering();let pk=0,ss=0;const d0=out.getChannelData(0),d1=out.getChannelData(1);for(let i=0;i<d0.length;i+=4){const v=Math.abs(d0[i]);if(v>pk)pk=v;ss+=d0[i]*d0[i]}const rms=Math.sqrt(ss/(d0.length/4))||1,k=Math.min(.16/rms,.95/(pk||1));for(let i=0;i<d0.length;i++){d0[i]*=k;d1[i]*=k}return out}
return{tracks:TRACKS,render}})();
