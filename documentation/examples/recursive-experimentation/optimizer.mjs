export function evolve({baseline,train,holdout,score,operators,iterations=12,budget=60,guard=()=>true,seed=1}) {
  if (!Number.isInteger(iterations)||iterations<1||!Number.isInteger(budget)||budget<1||!Number.isInteger(seed)||!train.length||!holdout.length||!operators.length) throw new Error("Invalid evaluation configuration");
  const clone=x=>JSON.parse(JSON.stringify(x));
  const measure=(p,rows)=>{const v=score(p,rows);if(!Number.isFinite(v))throw new Error("Invalid score");return v};
  if(!guard(baseline))throw new Error("Invalid baseline");
  let state=seed>>>0;
  const random=()=>{state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296};
  const stats=operators.map(o=>({name:o.name,trials:0,reward:0}));
  let best=clone(baseline),bestScore=measure(best,train),used=0;
  const initialTrain=bestScore, history=[];
  for(let i=0;i<iterations&&used<budget;i++){
    const index=stats.findIndex(s=>s.trials===0);
    const chosen=index>=0?index:random()<0.2?Math.floor(random()*operators.length):stats.reduce((a,s,j)=>s.reward/Math.max(1,s.trials)>stats[a].reward/Math.max(1,stats[a].trials)?j:a,0);
    const s=stats[chosen],candidate=operators[chosen].apply(clone(best),random);s.trials++;used++;
    if(!guard(candidate)){history.push({iteration:i+1,operator:s.name,accepted:false,reason:"constraint"});continue}
    const value=measure(candidate,train),reward=Math.max(0,value-bestScore);
    s.reward+=reward;
    const accepted=value>bestScore+1e-12;
    if(accepted){best=clone(candidate);bestScore=value}
    history.push({iteration:i+1,operator:s.name,accepted,score:value});
  }
  const baseHoldout=measure(baseline,holdout),candidateHoldout=measure(best,holdout);
  return {schemaVersion:1,baseline:clone(baseline),candidate:best,training:{baseline:initialTrain,candidate:bestScore},holdout:{baseline:baseHoldout,candidate:candidateHoldout},recommended:bestScore>initialTrain+1e-12&&candidateHoldout>baseHoldout+1e-12,approvalRequired:true,evaluations:used,history,operatorStats:stats};
}

export function experimentEffect(r, comparisons=1) {
  const {controlN,controlSuccess,variantN,variantSuccess}=r;
  if(![controlN,controlSuccess,variantN,variantSuccess,comparisons].every(Number.isInteger)||comparisons<1||controlN<100||variantN<100||controlSuccess<0||variantSuccess<0||controlSuccess>controlN||variantSuccess>variantN)return null;
  const p=controlSuccess/controlN,q=variantSuccess/variantN;
  if(Math.min(controlSuccess,controlN-controlSuccess,variantSuccess,variantN-variantSuccess)<10)return null;
  // Chebyshev bound on independent sample proportions, Bonferroni across comparisons.
  // Conservative normal-free approximate plug-in interval, not a formal exact test.
  // Hoeffding instead: distribution-free two-sided simultaneous bound.
  const radius=Math.sqrt(0.5*(1/controlN+1/variantN)*Math.log(2*comparisons/0.05));
  return {effect:q-p,lower:q-p-radius,upper:q-p+radius};
}

export function experimentScore(weights,rows) {
  const groups=new Map();
  for(const r of rows){if(!groups.has(r.group))groups.set(r.group,[]);groups.get(r.group).push(r)}
  let sum=0;
  for(const group of groups.values()){
    const ranked=group.filter(r=>Object.hasOwn(weights,r.kind)&&r.accessible===true&&r.brandApproved===true).sort((a,b)=>weights[b.kind]-weights[a.kind]||a.id.localeCompare(b.id));
    const e=ranked.length?experimentEffect(ranked[0],rows.length):null;
    sum+=e?Math.max(0,e.lower):0;
  }
  return sum/groups.size;
}

export function experimentDemo(){
  const baseline={layout:1,copy:1,cta:1};
  const fixture=(prefix,shift)=>Array.from({length:4},(_,i)=>["layout","copy","cta"].map((kind,j)=>({id:`${prefix}-${i}-${j}`,group:`${prefix}-${i}`,kind,controlN:10000,controlSuccess:1000,variantN:10000,variantSuccess:[1000,1050,1700][j]+shift+i*5,accessible:true,brandApproved:true}))).flat();
  return evolve({baseline,train:fixture("train",0),holdout:fixture("holdout",-50),score:experimentScore,operators:Object.keys(baseline).map(k=>({name:k,apply:p=>({...p,[k]:p[k]+1})})),guard:p=>Object.keys(baseline).every(k=>Number.isInteger(p[k])&&p[k]>=1&&p[k]<=20)});
}
