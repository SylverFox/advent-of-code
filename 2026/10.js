function preProcessMap(map) {
  let robots = []
  let targets = []
  let costMap = [...Array(map.length)].map(() => [...Array(map[0].length)])

  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map[y].length; x++) {
      if (map[y][x] === '@') robots.push({ x, y })
      if (map[y][x] === 'S') targets.push({ x, y })
    }
  }

  for (let target of targets) {
    let cache = new Set()
    let nodes = [{ r: target, c: 0 }]
    while (nodes.length) {
      const current = nodes.shift()

      const hash = `${current.r.x},${current.r.y}`
      if (cache.has(hash)) continue
      cache.add(hash)

      costMap[current.r.y][current.r.x] = current.c
      ;[
        { x: 0, y: -1 },
        { x: 1, y: 0 },
        { x: 0, y: 1 },
        { x: -1, y: 0 },
      ]
        .map((n) => ({ x: n.x + current.r.x, y: n.y + current.r.y }))
        .filter((n) => map[n.y][n.x] !== '#')
        .forEach((n) => nodes.push({ r: n, c: current.c + 1 }))
    }
  }

  return { robots, costMap }
}

function findNearestExit(map, startPoints, costMap) {
  const heuristic = (points) =>
    Math.max(...points.map((p) => costMap[p.y][p.x]))

  const cache = new Map()
  const nodes = [{ p: startPoints, l: 0, h: Infinity }]
  while (nodes.length) {
    const current = nodes.shift()

    const hash = current.p.map((r) => `${r.x},${r.y}`).join(',')
    if (cache.has(hash) && cache.get(hash) <= current.l) {
      // We have been here and faster
      continue
    }
    cache.set(hash, current.l)

    if (current.p.map((r) => map[r.y][r.x]).every((r) => r === 'S')) {
      return current.l
    }
    ;[
      { x: 0, y: -1 },
      { x: 1, y: 0 },
      { x: 0, y: 1 },
      { x: -1, y: 0 },
    ]
      .map((n) =>
        current.p.map((r) => {
          const x = r.x + n.x
          const y = r.y + n.y
          // stay at same position if wall
          return map[y][x] === '#' ? r : { x, y }
        })
      )
      .forEach((n) =>
        nodes.push({ p: n, l: current.l + 1, h: current.l + heuristic(n) })
      )

    nodes.sort((a, b) => a.h - b.h)
  }
}

export default function (input) {
  let maps = [[]],
    mi = 0
  for (let i = 0; i < input.length; i++) {
    if (input[i] === '') {
      maps[++mi] = []
    } else {
      maps[mi].push(input[i].split(''))
    }
  }

  let total1 = 1,
    total2 = 1
  for (let map of maps) {
    const { robots, costMap } = preProcessMap(map)

    total1 *= robots.map((r) => findNearestExit(map, [r], costMap)).sum()
    total2 *= findNearestExit(map, robots, costMap)
  }

  console.log('part 1:', total1)
  console.log('part 2:', total2)
}
