export default function (input) {
  const tiles = input
    .map((line) => line.split(','))
    .map((l) => ({ x: l[0] / 1, y: l[1] / 1 }))

  const size = (t1, t2) =>
    (Math.abs(t1.x - t2.x) + 1) * (Math.abs(t1.y - t2.y) + 1)

  const minY = Math.min(...tiles.map((t) => t.y))
  const start = tiles.findIndex((t) => t.y === minY)

  tiles[start].quadrants = ['br']

  let previous = start
  let current = start + 1
  while (current !== start) {
    const next = (current + 1) % tiles.length

    if (tiles[previous].y > tiles[current].y) {
      // coming from bottom
      if (tiles[next].x > tiles[current].x) {
        tiles[current].quadrants = ['br']
      } else {
        tiles[current].quadrants = ['br', 'tr', 'tl']
      }
    } else if (tiles[previous].y < tiles[current].y) {
      // coming from top
      if (tiles[next].x > tiles[current].x) {
        tiles[current].quadrants = ['tl', 'bl', 'br']
      } else {
        tiles[current].quadrants = ['tl']
      }
    } else if (tiles[previous].x > tiles[current].y) {
      // coming from right
      if (tiles[next].y > tiles[current].y) {
        tiles[current].quadrants = ['tr', 'tl', 'bl']
      } else {
        tiles[current].quadrants = ['tr']
      }
    } else {
      // coming from left
      if (tiles[next].y > tiles[current].y) {
        tiles[current].quadrants = ['bl']
      } else {
        tiles[current].quadrants = ['bl', 'br', 'tr']
      }
    }

    previous = current
    current = next
  }

  let max = 0
  for (let t1 = 0; t1 < tiles.length - 1; t1++) {
    for (let t2 = t1 + 1; t2 < tiles.length; t2++) {
      max = Math.max(max, size(tiles[t1], tiles[t2]))
    }
  }
  console.log('part 1:', max)

  const isBetween = (c, t1, t2) =>
    c.x > Math.min(t1.x, t2.x) &&
    c.x < Math.max(t1.x, t2.x) &&
    c.y > Math.min(t1.y, t2.y) &&
    c.y < Math.max(t1.y, t2.y)

  let candidates = []
  for (let t1 = 0; t1 < tiles.length - 1; t1++) {
    for (let t2 = t1 + 1; t2 < tiles.length; t2++) {
      const noTileBetween = !tiles.some((t) =>
        isBetween(t, tiles[t1], tiles[t2])
      )

      // no edge in between?
      const horizontalEdge = tiles.some(
        (t, i) =>
          t.y < Math.max(tiles[t1].y, tiles[t2].y) &&
          t.y > Math.min(tiles[t1].y, tiles[t2].y) &&
          tiles[(i + 1) % tiles.length].y === t.y &&
          Math.min(t.x, tiles[(i + 1) % tiles.length].x) <
            Math.min(tiles[t1].x, tiles[t2].x) &&
          Math.max(t.x, tiles[(i + 1) % tiles.length].x) >
            Math.max(tiles[t1].x, tiles[t2].x)
      )
      const verticalEdge = tiles.some(
        (t, i) =>
          t.x < Math.max(tiles[t1].x, tiles[t2].x) &&
          t.x > Math.min(tiles[t1].x, tiles[t2].x) &&
          tiles[(i + 1) % tiles.length].x === t.x &&
          Math.min(t.y, tiles[(i + 1) % tiles.length].y) <
            Math.min(tiles[t1].y, tiles[t2].y) &&
          Math.max(t.y, tiles[(i + 1) % tiles.length].y) >
            Math.max(tiles[t1].y, tiles[t2].y)
      )
      const noEdgesBetween = !horizontalEdge && !verticalEdge

      // correct orientation
      const [right, left] = tiles[t1].x < tiles[t2].x ? [t2, t1] : [t1, t2]
      const rightBottom = tiles[right].y === Math.max(tiles[t1].y, tiles[t2].y)
      let correctAngles
      if (rightBottom) {
        correctAngles =
          tiles[right].quadrants.includes('tl') &&
          tiles[left].quadrants.includes('br')
      } else {
        correctAngles =
          tiles[right].quadrants.includes('bl') &&
          tiles[left].quadrants.includes('tr')
      }

      if (noTileBetween && noEdgesBetween && correctAngles) {
        candidates.push({
          t1: tiles[t1],
          t2: tiles[t2],
          size: size(tiles[t1], tiles[t2]),
        })
      }
    }
  }

  candidates.sort((a, b) => b.size - a.size)
  console.log('part 2:', candidates[0].size)
}
