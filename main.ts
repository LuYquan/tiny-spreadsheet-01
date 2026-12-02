import{readFileSync as R,mkdirSync as M,readdirSync as D,writeFileSync as W}from'node:fs';
const v0={e:'#DIV/0!'},v1={e:'#VALUE!'},v2={e:'#REF!'},v3={e:'#NAME?'},v4={e:'#N/A'},v5={e:'#NUM!'},v6={e:'#CIRC!'};
const J=v=>v&&typeof v=='object'&&v.e,T=e=>{throw e};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(v===+v)return v;if(v===null)return 0;if(J(v))T(v);if(typeof v=='boolean')return+v;const[,n,p]=NR.exec(v)||[];if(!n)T(v1);return p?+n/100:+n};
const X=v=>{if(typeof v=='string')return v;if(v===null)return'';if(J(v))T(v);if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)};
const Y=v=>{if(typeof v=='boolean')return v;if(J(v))T(v);if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();if(u=='TRUE')return true;if(u=='FALSE')return false;T(v1)};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,bl=(v,w)=>v??(typeof w=='number'?0:typeof w=='string'?'':false);
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return(a>b)-(a<b)};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function tk(s){const o=[];let a=0;while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)T(0);a=TR.lastIndex;o.push(m[1]!==undefined?['l',+m[1]]:m[2]!==undefined?['l',m[2].slice(1,-1)]:m[3]!==undefined?['r',m[3].replaceAll('$','')]:m[4]!==undefined?['w',m[4].toUpperCase()]:['o',m[5]])}return o}
function ps(s){const t=tk(s);let i=0;const isO=v=>t[i]?.[0]=='o'&&t[i][1]==v,ex=v=>{if(!isO(v))T(0);i++},bn=(nx,ops)=>()=>{let a=nx();while(t[i]?.[0]=='o'&&ops.includes(t[i][1])){const o=t[i++][1];a=['b',o,a,nx()]}return a};
const pm=()=>{const x=t[i++];if(x[0]=='l')return x;if(x[0]=='r'){const q=x[1].split(':').flatMap(s=>[s.charCodeAt(0)-64,+s.slice(1)]);return['r',q[0],q[1],q[2]??q[0],q[3]??q[1]]}if(x[0]=='w'){if(isO('(')){i++;const A=[];while(!isO(')')){A.push(cp());if(isO(','))i++}ex(')');return['f',x[1],A]}if(x[1]=='TRUE'||x[1]=='FALSE')return['l',x[1]=='TRUE'];return['n',x[1]]}if(x[1]=='('){const e=cp();ex(')');return e}T(0)};
const un=()=>{let a=isO('-')?(i++,['u','-',un()]):pm();while(isO('%')){i++;a=['u','%',a]}return a},pw=bn(un,'^'),pr=bn(pw,'*/'),sm=bn(pr,'+-'),cc=bn(sm,'&'),cp=bn(cc,'<=<>='),z=cp();if(i<t.length)T(0);return z}
function nm(n,G){if(n[0]=='r')G.push(n);else if(n[0]=='f')for(const a of n[2])nm(a,G);else if(n[0]=='b'||n[0]=='u'){nm(n[2],G);if(n[0]=='b')nm(n[3],G)}}
const D0=Date.UTC(1899,11,30);
const cO=s=>s[0]=="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
const fm=v=>J(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?`"${v}"`:''+v;
function mk(cells){const at={};for(const c of cells){const f=c.content[0]=='=';c.formula=f;c.ast=f?ps(c.content.slice(1)):null;c.value=f?undefined:cO(c.content);at[c.r*32+c.c]=c}const fs=Object.values(at).filter(x=>x.formula);
for(const f of fs){const G=[];nm(f.ast,G);const o=[];for(const q of G)for(const g of fs)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.push(g);f.deps=o}
const ci=new Set();for(const f of fs){const s=new Set([f]),q=[...f.deps];while(q.length){const w=q.pop();if(w===f){ci.add(f);break}if(!s.has(w)){s.add(w);q.push(...w.deps)}}}
const fn=x=>Number.isFinite(x)?x:v5;
const V=(c,r)=>{const x=at[r*32+c];if(!x||!x.formula)return x?x.value:null;if(ci.has(x))return v6;if(x.value===undefined)try{x.value=ev(x.ast)??0}catch(e){x.value=e}return x.value};
const Q=n=>n[0]=='r'?n:null;
const C=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=Q(x);if(q)for(const v of C(q)){if(J(v))return v;if(v===+v)o.push(v)}else o.push(N(ev(x)))}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||J(x)||J(v)||rk(x)!==rk(v))continue;const o=ord(x,v);if(o==0&&!t)return k;if(t){if(o>0)break;f=k}}return f};
const gx=x=>Math.trunc(N(ev(x)));
const sd=(a,l)=>{const t=X(ev(a[0])),n=a.length==2?gx(a[1]):1;return l?t.slice(0,n):t.slice(-n)};
const pt=(a,k)=>{const s=new Date(D0+Math.floor(N(ev(a[0])))*864e5).toISOString();return[+s.slice(0,4),+s.slice(5,7),+s.slice(8,10)][k]};
const lv=a=>{const v=ev(a[0]);if(J(v))T(v);const q=Q(a[1]);return[v,q]};
const ag=(a,f)=>{const x=ns(a);return J(x)?x:f(x)};
const FN={SUM:a=>ag(a,x=>fn(x.reduce((s,v)=>s+v,0))),AVERAGE:a=>ag(a,x=>fn(x.reduce((s,v)=>s+v,0)/x.length)),MIN:a=>ag(a,x=>x.length&&Math.min(...x)),MAX:a=>ag(a,x=>x.length&&Math.max(...x)),COUNT:a=>{let n=0;for(const x of a){const q=Q(x);if(q){for(const v of C(q))if(v===+v)n++;continue}const v=ev(x);if(v===+v||typeof v=='boolean'||typeof v=='string'&&NR.exec(v))n++}return n},IF:a=>Y(ev(a[0]))?ev(a[1]):ev(a[2]),
VLOOKUP:a=>{const[v,q]=lv(a);const c=gx(a[2]),p=a.length==4?Y(ev(a[3])):true;if(c>q[3]-q[1]+1)T(v2);const k=lk(v,C(['r',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)T(v4);return V(q[1]+c-1,q[2]+k)},
INDEX:a=>{const q=Q(a[0]);let r=gx(a[1]),c=1;if(a.length==3)c=gx(a[2]);if(r<1)T(v1);if(r>q[4]-q[2]+1)T(v2);return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const[v,q]=lv(a);let t=1;if(a.length==3)t=Math.sign(gx(a[2]));const k=lk(v,C(q),t);return k<0?v4:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?C(q):[ev(x)])s+=X(v)}return s},LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),LEN:a=>X(ev(a[0])).length,
DATE:a=>{const p=a.map(gx);if(p[0]<1900||p[0]>9999)T(v5);const s=(Date.UTC(p[0],p[1]-1,p[2])-D0)/864e5;return s>=61&&s<=2958465?s:v5},YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'r':return n[1]==n[3]&&n[2]==n[4]?V(n[1],n[2]):v1;case'n':return v3;case'u':{const x=N(ev(n[2]));return n[1]=='%'?x/100:-x}case'f':return(FN[n[1]]||(()=>v3))(n[2]);case'b':return bin(n[1],ev(n[2]),ev(n[3]))}}
function bin(op,a,b){if(op=='&')return X(a)+X(b);if('<=>'.includes(op[0])){if(J(a))return a;if(J(b))return b;const o=ord(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=N(a),y=N(b);if(op!='^')return op=='/'?(y==0?v0:fn(x/y)):fn(op=='+'?x+y:op=='-'?x-y:x*y);return fn(x==0?(y==0?v5:y<0?v0:0):x**y)}
return V}
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(const id of D(I)){const text=R(I+'/'+id+'/workbook.txt','utf8'),cells=[];for(const line of text.split('\n'))if(line){const p=line.split('\t'),r=p[0];cells.push({ref:r,c:r.charCodeAt(0)-64,r:+r.slice(1),content:p[1]})}const sh=mk(cells);let o='';for(const c of cells)if(c.formula)o+=c.ref+'\t'+fm(sh(c.c,c.r))+'\n';const d=O+'/'+id;M(d,{recursive:true});W(d+'/values.txt',o)}

