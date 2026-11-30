export const monthIndex = s => Number(s.slice(0,4))*12+Number(s.slice(5,7))-1;
export function shiftMonth(s,n){const x=monthIndex(s)+n;return `${Math.floor(x/12)}-${String(x%12+1).padStart(2,'0')}`;}
export function occurrence(entry,month){const i=monthIndex(month)-monthIndex(entry.date);if(i<0)return null; if(entry.mode==='once'&&i!==0)return null;if(entry.mode!=='once'&&entry.duration!==null&&i>=entry.duration)return null;const amount=entry.mode==='installment'?Math.floor(entry.amount/entry.duration)+(i<entry.amount%entry.duration?1:0):entry.amount;const day=Math.min(Number(entry.date.slice(8,10)),new Date(Date.UTC(Number(month.slice(0,4)),Number(month.slice(5,7)),0)).getUTCDate());return {...entry,amount,date:`${month}-${String(day).padStart(2,'0')}`,part:entry.mode==='installment'?`${i+1}/${entry.duration}`:null};}
export function summarize(entries,month,rate,contributions){const rows=entries.map(e=>occurrence(e,month)).filter(Boolean);const income=rows.filter(e=>e.kind==='income').reduce((a,e)=>a+e.amount,0);const expense=rows.filter(e=>e.kind==='expense').reduce((a,e)=>a+e.amount,0);const saved=contributions.filter(e=>e.date.startsWith(month)).reduce((a,e)=>a+e.amount,0);const target=Math.round(income*rate/100);return {rows,income,expense,saved,target,balance:income-expense,free:income-expense-saved,afterTarget:income-expense-target};}
export function money(cents){return (cents/100).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});}

// Alterar a meta não altera o saldo nem os registros financeiros.
export function updateGoal(state,id,name,target){
 if(!state.goals.some(g=>g.id===id))return state;
 return {...state,goals:state.goals.map(g=>g.id===id?{...g,name,target}:g)};
}
// Exclusão definitiva: a interface exige confirmação antes de chamar.
export function removeGoal(state,id){
 if(!state.goals.some(g=>g.id===id))return state;
 return {...state,goals:state.goals.filter(g=>g.id!==id),contributions:state.contributions.filter(c=>c.goalId!==id)};
}
