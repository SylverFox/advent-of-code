export default function (input) {
  const inputMap = input.map((row) => row.split(''))

  const walls = inputMap.map((row) => row.filter((c) => c === '#').length).sum()
  const LOOP_LENGTH = inputMap.length * inputMap[0].length - walls

  const COSTS = {
    '.': 0,
    '#': 0,
    '|': 2,
    '-': 3,
    F: 5,
    7: 7,
    L: 11,
    J: 13,
  }
  const mapCost = (map) =>
    map
      .flatMap((row, y) => row.map((c, x) => (1 + y + 1000 * x) * COSTS[c]))
      .sum()

  // specifies for each shape what neighbour it blocks, connects, or leaves open
  const CONNECTION_MAPS = {
    '.': { top: 'O', right: 'O', bottom: 'O', left: 'O' },
    '#': { top: 'B', right: 'B', bottom: 'B', left: 'B' },
    '|': { top: 'C', right: 'B', bottom: 'C', left: 'B' },
    '-': { top: 'B', right: 'C', bottom: 'B', left: 'C' },
    F: { top: 'B', right: 'C', bottom: 'C', left: 'B' },
    7: { top: 'B', right: 'B', bottom: 'C', left: 'C' },
    L: { top: 'C', right: 'C', bottom: 'B', left: 'B' },
    J: { top: 'C', right: 'B', bottom: 'B', left: 'C' },
  }

  // takes the 4 neighbours of this cell and reports what shapes will fit here
  const fitShapes = (map, x, y) => {
    let top = CONNECTION_MAPS[map[y - 1]?.[x] ?? '#'].bottom
    let right = CONNECTION_MAPS[map[y][x + 1] ?? '#'].left
    let bottom = CONNECTION_MAPS[map[y + 1]?.[x] ?? '#'].top
    let left = CONNECTION_MAPS[map[y][x - 1] ?? '#'].right

    let shapes = ['|', '-', 'F', '7', 'L', 'J']
    if (top === 'B') {
      shapes = shapes.filter((s) => !['|', 'L', 'J'].includes(s))
    } else if (top === 'C') {
      shapes = shapes.filter((s) => !['-', 'F', '7'].includes(s))
    }
    if (right === 'B') {
      shapes = shapes.filter((s) => !['-', 'F', 'L'].includes(s))
    } else if (right === 'C') {
      shapes = shapes.filter((s) => !['|', '7', 'J'].includes(s))
    }
    if (bottom === 'B') {
      shapes = shapes.filter((s) => !['|', 'F', '7'].includes(s))
    } else if (bottom === 'C') {
      shapes = shapes.filter((s) => !['-', 'L', 'J'].includes(s))
    }
    if (left === 'B') {
      shapes = shapes.filter((s) => !['-', '7', 'J'].includes(s))
    } else if (left === 'C') {
      shapes = shapes.filter((s) => !['|', 'F', 'L'].includes(s))
    }
    return shapes
  }

  const repair = (map) => {
    let changes = 0
    for (let y = 0; y < map.length; y++) {
      for (let x = 0; x < map[y].length; x++) {
        if (map[y][x] !== '.') continue

        const shapes = fitShapes(map, x, y)

        if (shapes.length === 1) {
          map[y][x] = shapes[0]
          changes++
        }
      }
    }
    return changes
  }

  let changes
  do {
    changes = repair(inputMap)
  } while (changes > 0)

  console.log('part 1:', mapCost(inputMap))

  const neighbours = (map, point) =>
    ({
      '.': [],
      '|': [
        { dx: 0, dy: -1 },
        { dx: 0, dy: 1 },
      ],
      '-': [
        { dx: 1, dy: 0 },
        { dx: -1, dy: 0 },
      ],
      F: [
        { dx: 1, dy: 0 },
        { dx: 0, dy: 1 },
      ],
      7: [
        { dx: 0, dy: 1 },
        { dx: -1, dy: 0 },
      ],
      L: [
        { dx: 0, dy: -1 },
        { dx: 1, dy: 0 },
      ],
      J: [
        { dx: -1, dy: 0 },
        { dx: 0, dy: -1 },
      ],
    })[map[point.y][point.x]].map((s) => ({
      x: point.x + s.dx,
      y: point.y + s.dy,
    }))

  const findEmptyPoints = (map) => {
    let points = []
    for (let y = 0; y < map.length; y++) {
      for (let x = 0; x < map.length; x++) {
        if (map[y][x] === '.') {
          points.push({ x, y })
        }
      }
    }
    return points
  }

  const checkLoop = (map, point) => {
    let path = [`${point.x},${point.y}`]
    let pos = neighbours(map, point)[0]
    let lastPos = point
    while (pos.x !== point.x || pos.y !== point.y) {
      path.push(`${pos.x},${pos.y}`)
      const nextNode = neighbours(map, pos).find(
        (n) => n.x !== lastPos.x || n.y !== lastPos.y
      )
      if (!nextNode) return null
      lastPos = pos
      pos = nextNode
    }
    return path.length
  }

  const repair2 = (initialMap) => {
    let nodes = [initialMap]
    while (nodes.length) {
      const current = nodes.pop()

      const points = findEmptyPoints(current)
      if (!points.length) continue
      const point = points[0]

      const shapes = fitShapes(current, point.x, point.y)
      for (let shape of shapes) {
        const next = structuredClone(current)
        next[point.y][point.x] = shape

        const loop = checkLoop(next, point)
        if (!loop) {
          // loop is not complete, we continue
          nodes.push(next)
        } else if (loop === LOOP_LENGTH) {
          // loop complete and correct length, solution found
          return next
        }
      }
    }
  }

  const repaired = repair2(inputMap)
  console.log('part 2:', mapCost(repaired))
}
