// Import only explicitly supported fields. A file cannot supply UI text or HTML.
export function readBackup(raw){
  function requireValid(ok){if(!ok)throw new Error('Sauvegarde SOLÉA invalide')}
  const validNumber=(v,max)=>Number.isInteger(v)&&v>=0&&v<=max
  function cleanConfig(c){
    requireValid(c && validNumber(c.kind,6))
    requireValid(c.kind<3?[1,5,8,10].includes(c.minutes):c.minutes===[1,1,3,10][c.kind-3])
    return {kind:c.kind,minutes:c.minutes,gentle:c.gentle===true}
  }
  const file=JSON.parse(raw)
  requireValid(file?.format==='solea-journal-1'&&Array.isArray(file.history))
  const history=file.history.map(row=>{
    requireValid(validNumber(row.date,8640000000000000)&&validNumber(row.actual,Number.MAX_SAFE_INTEGER)&&typeof row.complete==='boolean')
    const result={config:cleanConfig(row.config),date:row.date,actual:row.actual,complete:row.complete}
    for(const k of ['feel','effort','pain']){
      if(row[k]===undefined)continue
      requireValid(validNumber(row[k],k==='pain'?1:2))
      result[k]=row[k]
    }
    return result
  })
  let plan=null
  if(file.plan!==null){
    requireValid(validNumber(file.plan.done,6)&&Array.isArray(file.plan.items)&&file.plan.items.length===6)
    plan={done:file.plan.done,items:file.plan.items.map((c,slot)=>{
      const item=cleanConfig(c)
      requireValid(item.kind<3 && item.minutes>1)
      return {...item,slot}
    })}
  }
  return {history,plan}
}

export function weekStats(history,now=new Date()){
  const start=new Date(now)
  start.setHours(0,0,0,0)
  start.setDate(start.getDate()-(start.getDay()+6)%7)
  const days=[]
  for(let i=0;i<7;i++){
    const next=new Date(start)
    next.setDate(start.getDate()+1)
    const entries=history.filter(x=>x.date>=+start&&x.date<+next)
    days.push({time:entries.reduce((a,x)=>a+x.actual,0),count:entries.filter(x=>x.complete).length,today:start.toDateString()===now.toDateString()})
    start.setDate(next.getDate())
  }
  return days
}
