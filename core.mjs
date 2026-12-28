export const units = {g:{group:'mass',factor:1},kg:{group:'mass',factor:1000},ml:{group:'volume',factor:1},L:{group:'volume',factor:1000},item:{group:'count',factor:1}};
export const groupUnit = {mass:'kg',volume:'L',count:'item'};
export function qty(value,unit){const u=units[unit];const base=Number(value)*u?.factor;if(!u||!Number.isFinite(base)||base<=0||Math.abs(base-Math.round(base))>1e-6||base>1e7)throw Error('Enter a positive amount with whole grams, millilitres or items (max 10,000 kg/L).');return Math.round(base);}
export function money(value){let n=Number(value);if(!Number.isFinite(n)||n<0||n>10000000||Math.abs(n*100-Math.round(n*100))>1e-5)throw Error('Enter a valid price (up to two decimals).');return Math.round(n*100);}
export function offerMetrics(o){const count=Number(o.packs);if(!Number.isInteger(count)||count<1||count>100)throw Error('Pack count must be an integer from 1–100.');const total=qty(o.size,o.unit)*count;if(total>1e7)throw Error('Deal size is too large.');const cost=money(o.price);return {total,cost,rate:cost/total*(units[o.unit].group==='count'?1:1000)/100};}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a;}
// Exact unbounded whole-deal combinations; only whole quantity units and two-decimal money.
export function optimize(offers,target,max){
 if(!offers.length)return null;
 const options=offers.map((offer,i)=>({...offerMetrics(offer),i}));
 const factor=options.reduce((g,o)=>gcd(g,o.total),0), min=Math.ceil(target/factor), end=Math.floor(max/factor);
 if(end<min)return null;if(end>100000)throw Error('Comparison too large: reduce the target or use larger pack sizes.');
 const costs=new Float64Array(end+1).fill(Infinity), prev=new Int32Array(end+1).fill(-1);costs[0]=0;
 for(let i=0;i<=end;i++)if(Number.isFinite(costs[i]))for(const o of options){const j=i+o.total/factor;if(j<=end&&costs[i]+o.cost<costs[j]){costs[j]=costs[i]+o.cost;prev[j]=o.i;}}
 let best=-1;for(let i=min;i<=end;i++)if(Number.isFinite(costs[i])&&(best===-1||costs[i]<costs[best]))best=i;
 if(best<0)return null;
 let cur=best;const counts=offers.map(()=>0);while(cur>0){const i=prev[cur];if(i<0)throw Error('Invalid combination');counts[i]++;cur-=options[i].total/factor;}
 return {cost:costs[best],quantity:best*factor,counts};
}
// First-entered offer represents the shopper's regular purchase; repeat full deals.
export function baseline(offer,target){let m=offerMetrics(offer),n=Math.ceil(target/m.total);return {cost:m.cost*n,quantity:m.total*n,counts:[n]};}
export function csvCell(value){let s=String(value??'');if(/^[=+\-@\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"';}
