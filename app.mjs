import { readFileSync } from 'node:fs'

function analyze({pattern,runs}) {
  if(typeof pattern!=='string'||!/^[?#.]{1,18}$/.test(pattern)||!Array.isArray(runs)||
     runs.some(n=>!Number.isInteger(n)||n<1||n>18))
    throw new Error('Invalid row or clue')
  const n=pattern.length
  const solutions=[]
  function place(i,prefix) {
    if(i===runs.length) {
      const row=prefix.padEnd(n,'.')
      if([...pattern].every((c,j)=>c==='?'||c===row[j]))solutions.push(row)
      return
    }
    const remaining=runs.slice(i).reduce((a,b)=>a+b,0)+runs.length-i-1
    const width=runs[i]
    for(let start=prefix.length;start+remaining<=n;start++) {
      const next=prefix.padEnd(start,'.')+'#'.repeat(width)+(i+1<runs.length?'.':'')
      if([...next].every((c,j)=>pattern[j]==='?'||pattern[j]===c))place(i+1,next)
    }
  }
  place(0,'')
  const forced=solutions.length?[...solutions[0]].map((c,i)=>solutions.every(row=>row[i]===c)?c:'?').join(''):null
  return {count:solutions.length,forced,examples:solutions.slice(0,5)}
}

try {
  if (process.argv.length !== 3) throw new Error('Usage: node app.mjs input.json')
  console.log(JSON.stringify(analyze(JSON.parse(readFileSync(process.argv[2], 'utf8')))))
} catch (error) {
  console.error(error.message)
  process.exitCode = 2
}
