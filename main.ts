import F from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',H=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const Z='DIV/0! VALUE! REF! NAME? N/A NUM! CIRC!'.split(' ').map(e=>({e:'#'+e})),e$=v=>v?.e!==undefined;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:e$(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:Z[1])(NT.exec(v));
const S=v=>v===null?'':typeof v=='number'?String(+v.toPrecision(15)):typeof v=='boolean'?(v?'TRUE':'FALSE'):v;
const B=v=>typeof v=='boolean'?v:e$(v)?v:v===null?false:typeof v=='number'?v!==0:({TRUE:true,FALSE:false})[v.toUpperCase()]??Z[1];
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const NS=(a,b)=>a===null?(b===null?null:[0,'',false][rk(b)]):a;
const O=(a,b)=>{const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;const p=x===1?a.toLowerCase():+a,q=x===1?b.toLowerCase():+b;return p<q?-1:p>q?1:0;};
const rc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const K=s=>s.split(/(\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?|[A-Z]+|<>|<=|>=|[-+*/^&=<>%(),])/).filter(t=>t).map(t=>+t==t?[0,+t]:t[0]=='"'?[0,t.slice(1,-1).replace(/""/g,'"')]:/\d/.test(t)?[2,t.replace(/\$/g,'')]:/^[A-Z]/.test(t)?[3,t]:t);
const LV=['<><=>=','&','+-','*/','^'];
function ps(s){const ts=K(s);let i=0;const io=v=>ts[i]===v;const pr=()=>{const t=ts[i++];if(t[0]===0)return[0,t[1]];if(t[0]===2){const p=t[1].split(':'),A=rc(p[0]);if(p.length===1)return[1,A[0],A[1]];const Q=rc(p[1]);return[2,A[0],A[1],Q[0],Q[1]];}if(t[0]===3){if(io('(')){i++;const a=[];if(!io(')')){a.push(lv(0));while(io(',')){i++;a.push(lv(0));}}i++;return[4,t[1],a];}return t[1]==='TRUE'?[0,true]:t[1]==='FALSE'?[0,false]:[6,t[1]];}const e=lv(0);i++;return e;};const un=()=>io('-')?(i++,[7,un()]):io('+')?(i++,un()):pr();const lv=d=>{let a=d===5?un():lv(d+1);while(d===5?io('%'):LV[d].includes(ts[i])){if(d===5){i++;a=[8,a];}else{const o=ts[i++];a=[5,o,a,lv(d+1)];}}return a;};return lv(0);}
function wb(text){
 const at={},fs=[];
 for(const line of text.split('\n')){if(!line)continue;const[rf,s]=line.split('\t');const[c,r]=rc(rf),x={c,r};if(s[0]==='='){x.f=1;x.a=ps(s.slice(1));x.k=rf;fs.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:+s==s?+s:s;at[x.r*32+x.c]=x;}
 const V=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x.f||x.v!==undefined)return x.v;if(x.g)return Z[6];x.g=1;const v=Y(x.a);x.g=0;return x.v=v===null?0:v;};
 const R=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
 const A=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o;};
 const U=a=>{const o=[];for(const x of a){const q=R(x);if(q!==null){for(const v of A(q)){if(e$(v))return v;if(typeof v=='number')o.push(v);}}else{const v=N(Y(x));if(e$(v))return v;o.push(v);}}return o;};
 const L=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e$(x)||rk(x)!==rk(v))continue;const o=O(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
 const IA=x=>{const v=N(Y(x));return e$(v)?v:v|0;};
 const ag=(a,k)=>{const x=U(a);if(e$(x))return x;const s=x.reduce((p,y)=>p+y,0);return k===0?s:k===1?x.length?s/x.length:Z[0]:x.length?(k===2?Math.min(...x):Math.max(...x)):0;};
 const G={
  SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
  COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q!==null){for(const v of A(q))if(typeof v=='number')n++;continue;}const v=Y(x);if(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&NT.test(v)))n++;}return n;},
  IF:a=>{const c=B(Y(a[0]));return e$(c)?c:c?Y(a[1]):a.length===3?Y(a[2]):false;},
  VLOOKUP:a=>{const v=Y(a[0]);if(e$(v))return v;if(v===null)return Z[4];const q=R(a[1]),f=[2,q[1],q[2],q[1],q[4]];const p=a.length===4?B(Y(a[3])):true;if(e$(p))return p;return Y([4,'INDEX',[a[1],[4,'MATCH',[a[0],f,[0,p?1:0]]],a[2]]]);},
  INDEX:a=>{const q=R(a[0]);let r=IA(a[1]);if(e$(r))return r;let c=a.length===3?IA(a[2]):1;if(e$(c))return c;if(a.length===2&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return r<1||c<1?Z[1]:Z[2];return V(q[1]+c-1,q[2]+r-1);},
  MATCH:a=>{const v=Y(a[0]);if(e$(v))return v;if(v===null)return Z[4];const q=R(a[1]);let t=a.length===3?IA(a[2]):1;if(e$(t))return t;const k=L(v,A(q),t);return k<0?Z[4]:k+1;},
  CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q!==null?A(q):[Y(x)]){const t=S(v);if(e$(t))return t;s+=t;}}return s;},
  LEFT:a=>J(a,1),RIGHT:a=>J(a,0),
  LEN:a=>{const t=S(Y(a[0]));return e$(t)?t:t.length;},
  DATE:a=>{const p=a.map(IA);for(const v of p)if(e$(v))return v;const[y,m,d]=p;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)return Z[5];return s;},
  YEAR:a=>Q(a,0),MONTH:a=>Q(a,1),DAY:a=>Q(a,2)};
 function J(a,l){const t=S(Y(a[0]));if(e$(t))return t;const n=a.length===2?IA(a[1]):1;if(e$(n))return n;if(n<0)return Z[1];return l?t.slice(0,n):t.slice(t.length-n);}
 function Q(a,k){let n=N(Y(a[0]));if(e$(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Z[5];return new Date((n-25569)*864e5).toJSON().slice(0,10).split('-').map(Number)[k];}
 function Y(n){switch(n[0]){case 0:return n[1];case 1:return V(n[1],n[2]);case 2:return Z[1];case 6:return Z[3];case 7:case 8:{const x=N(Y(n[1]));return e$(x)?x:n[0]===7?-x:x/100;}case 4:{const f=G[n[1]];return f===undefined?Z[3]:f(n[2]);}case 5:return W(n[1],Y(n[2]),Y(n[3]));}}
 function W(op,a,b){if(op==='&')return((s,t)=>e$(s)?s:e$(t)?t:s+t)(S(a),S(b));if('=<>'.includes(op[0])){if(e$(a))return a;if(e$(b))return b;a=NS(a,b);b=NS(b,a);const o=O(a,b);return o===0?op==='='||op[1]==='=':o<0?op[0]==='<':op[0]==='>'||op==='<>';}const x=N(a);if(e$(x))return x;const y=N(b);if(e$(y))return y;if(op==='/')return y===0?Z[0]:x/y;if(op==='^'){if(x===0)return y===0?Z[5]:y<0?Z[0]:0;const p=Math.pow(x,y);return Number.isNaN(p)?Z[5]:p;}return op==='+'?x+y:op==='-'?x-y:x*y;}
 const M=v=>e$(v)?v.e:typeof v=='string'?JSON.stringify(v):S(v);
 return fs.map(x=>x.k+'\t'+M(V(x.c,x.r))+'\n').join('');
}
for(const id of F.readdirSync(I)){F.mkdirSync(H+'/'+id,{recursive:true});F.writeFileSync(H+'/'+id+'/values.txt',wb(F.readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
