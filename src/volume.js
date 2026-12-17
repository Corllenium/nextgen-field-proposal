export const fields = { eave:'Eave', peak:'Peak', length:'Length', width:'Width' }
export const sample = () => [
  {id:1, name:'House', eave:10, peak:16, length:40, width:30},
  {id:2, name:'Garage', eave:8, peak:12, length:20, width:20}
]
export function measure(row) {
  const errors = Object.keys(fields).filter(key =>
    !/^(?:\d+\.?\d{0,3}|\.\d{1,3})$/.test(String(row[key])) ||
    !(Number(row[key]) > 0 && Number(row[key]) <= 10000))
  if (errors.length) return { errors, message: 'Enter positive feet up to 10,000 with at most three decimal places.' }
  const height = (Number(row.eave)+Number(row.peak))/2
  if (+row.peak < +row.eave) return {errors:['peak'], message:'Peak height must equal or exceed the eave height.'}
  return {errors, height, volume:height*row.length*row.width}
}
export function total(rows) {
  const parts = rows.map(measure)
  return !parts.length || parts.some(p => p.errors.length) ? null : parts.reduce((s,p) => s+p.volume,0)
}
