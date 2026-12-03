const waypoints = 'roygbv'

export function solvePartOne (input: string) {
  const instructions = input.trim()
  let distance = 0
  let position = 0

  for (let i = 0; i < instructions.length; i++) {
    const instruction = instructions[i]
    distance++
    position = position + 1 > 5 ? 0 : position + 1

    while (waypoints[position] !== instruction) {
      distance++
      position = position + 1 > 5 ? 0 : position + 1
    }
  }

  return distance
}

const distanceCache = {}

export function getDistance (position: number, waypoint: string) {
  const currentWaypoint = waypoints[position]
  if (distanceCache[currentWaypoint]?.[waypoint]) {
    return distanceCache[currentWaypoint][waypoint]
  }

  position++
  let distance = 1
  while (waypoints[position] !== waypoint) {
    distance++
    position = position + 1 > 5 ? 0 : position + 1
  }

  distanceCache[currentWaypoint] = distanceCache[currentWaypoint] ?? {}
  distanceCache[currentWaypoint][waypoint] = distance

  return distance
}

export function rearrange (instructions: string) {
  const optimized = []
  const instArray = instructions.split('')
  let position = 0
  let turns = 0

  while (instArray.length > 0) {
  // while (turns < 10) {
    const uniqueInst = new Set(instArray)
    console.log(uniqueInst)
    let longestDistance = 0
    let longestInst = ''
    for (const inst of uniqueInst) {
      const instDistance = getDistance(position, inst)
      if (instDistance > longestDistance) {
        longestDistance = instDistance
	longestInst = inst
      }
    }
    console.log('longestDistance', longestDistance)
    console.log('longestInst', longestInst)

    optimized.push(longestInst)
    position = position + longestDistance > 5
      ? position + longestDistance - 6
      : position + longestDistance
    
    instArray.splice(instArray.indexOf(longestInst), 1)
    turns++
  }

  return optimized.join('')
}

export function solvePartTwo (input: string) {
  const instructions = input.trim()
  const rearranged = rearrange(instructions)
  return solvePartOne(rearranged)
}
