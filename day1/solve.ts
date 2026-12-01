export function solvePartOne (input: string) {
  const ids = input.split('\n')
  const idCounts = {}
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]
    if (!idCounts[id]) {
      idCounts[id] = 0
    }
    idCounts[id]++
  }
  
  return Object.entries(idCounts).sort((a, b) => {
    return b[1] - a[1]
  })
    .slice(0, 3)
    .reduce((accum, el) => {
      return accum * Number(el[0])
    }, 1)
}

export function solvePartTwo (input: string) {
  const ids = input.split('\n').filter(id => id.trim() !== '')
  const idCounts = {}
  for (let i = 0; i < ids.length; i++) {
    const id = ids[i]
    if (!idCounts[id]) {
      idCounts[id] = 0
    }
    idCounts[id]++
  }
  
  return Object.entries(idCounts).sort((a, b) => {
    return a[1] - b[1]
  })
    .slice(0, 3)
    .reduce((accum, el) => {
      return accum * Number(el[0])
    }, 1)
}
