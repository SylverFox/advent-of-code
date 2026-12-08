export default function (input) {
  const lights = input.map((line) => {
    const [light, connected] = line.split('-')
    return {
      light,
      connected: connected.split(','),
    }
  })

  const uniqueLights = lights
    .flatMap((l) => [l.light, ...l.connected])
    .uniques()
  const squareSize = Math.sqrt(uniqueLights.length)

  // build a set of bidirectional connections
  let graph = uniqueLights.reduce((a, v) => ({ ...a, [v]: [] }), {})
  for (let l of lights) {
    for (let c of l.connected) {
      graph[l.light].push(c)
      graph[c].push(l.light)
    }
  }
  // keep copy for later
  let copy = structuredClone(graph)

  // create a possible map of all lights
  let map = [...Array(squareSize)].map(() => [...Array(squareSize)])
  for (let y = 0; y < map.length; y++) {
    for (let x = 0; x < map.length; x++) {
      let light
      if (x === 0 && y === 0) {
        // any light with two connections
        light = Object.entries(graph).find((e) => e[1].length === 2)
      } else if (y === 0) {
        // take from left
        light = Object.entries(graph).find(
          (e) => e[1].length < 4 && e[1].includes(map[y][x - 1])
        )
      } else if (x === 0) {
        // take from above
        light = Object.entries(graph).find(
          (e) => e[1].length < 4 && e[1].includes(map[y - 1][x])
        )
      } else {
        // take from left and above
        light = Object.entries(graph).find(
          (e) => e[1].includes(map[y - 1][x]) && e[1].includes(map[y][x - 1])
        )
      }
      map[y][x] = light[0]
      delete graph[light[0]]
    }
  }

  const middle = map[Math.floor(squareSize / 2)][Math.floor(squareSize / 2)]
  console.log('part 1:', middle)

  const findHighlights = (map) => {
    let highlights = {}
    search: for (let y = 0; y < squareSize; y++) {
      for (let x = 0; x < squareSize; x++) {
        if ([1, 2, 3, 2026].includes(map[y][x] / 1)) {
          highlights[map[y][x]] = { x, y }
        }

        if (Object.keys(highlights).length === 4) break search
      }
    }
    return highlights
  }

  // based on the lights 1, 2 and 3 we can determined the orientation of the map
  // then transpose the position of 2026 accordingly
  const checkOrientation = (map) => {
    // The light with ID 1 goes at coordinates 47,30
    // The light with ID 2 goes at coordinates 29,59
    // The light with ID 3 goes at coordinates 56,35
    const expectedD12 = { x: 30 - 59, y: 47 - 29 }
    const expectedD13 = { x: 30 - 35, y: 47 - 56 }
    const expectedD23 = { x: 59 - 35, y: 29 - 56 }
    const expected = JSON.stringify([expectedD12, expectedD13, expectedD23])

    const highlights = findHighlights(map)

    const actualD12 = {
      x: highlights['1'].x - highlights['2'].x,
      y: highlights['1'].y - highlights['2'].y,
    }
    const actualD13 = {
      x: highlights['1'].x - highlights['3'].x,
      y: highlights['1'].y - highlights['3'].y,
    }
    const actualD23 = {
      x: highlights['2'].x - highlights['3'].x,
      y: highlights['2'].y - highlights['3'].y,
    }
    const actual = JSON.stringify([actualD12, actualD13, actualD23])

    return expected === actual
  }

  while (!checkOrientation(map)) {
    // rotate == transpose + flip
    map = map.transpose2D().map((row) => row.reverse())
  }

  // find position of 2026
  const highlights = findHighlights(map)
  // The light with ID 1 goes at coordinates 47,30
  // compare with our coordinates to find the delta and apply to 2026
  const delta = { y: 47 - highlights['1'].y, x: 30 - highlights['1'].x }
  const solution = `${highlights['2026'].y + delta.y},${highlights['2026'].x + delta.x}`
  console.log('part 2:', solution)
}
