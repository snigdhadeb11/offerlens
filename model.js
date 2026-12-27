const samples=[
 {name:'Bengaluru',fixed:1000000,variable:200000,rent:20000,travel:4000,other:4000,joining:0,move:60000},
 {name:'Hyderabad',fixed:900000,variable:100000,rent:8000,travel:2000,other:2000,joining:0,move:0}
]
function calculate(x,pct){
 const cost=x.rent+x.travel+x.other
 const paid=Math.round(x.variable*pct/100)
 const later=x.fixed+paid-12*cost
 return {...x,cost,paid,target:x.fixed+x.variable,later,first:later+x.joining-x.move}
}
function compare(items,pct,period){
 const values=items.map((x,i)=>({...calculate(x,pct),i}))
 const order=[...values].sort((a,b)=>b[period]-a[period])
 const gap=order[0][period]-order[1][period]
 return {values,order,gap,monthly:Math.ceil(gap/12)}
}
if(typeof module!=='undefined')module.exports={compare,calculate,samples}
