export default function (input) {
  const map = input.map((row) => row.slice(''))

  let output = 0
  for (let y = 0; y < map.length - 1; y++) {
    for (let x = 0; x < map[y].length - 1; x++) {
      if (map[y][x] !== '#') continue

      for (
        let x2 = x + 1;
        x2 < map[y].length && y + (x2 - x) < map.length;
        x2++
      ) {
        if (map[y][x2] !== '#') continue

        if (map[y + (x2 - x)][x] === '#' && map[y + (x2 - x)][x2] === '#')
          output++
      }
    }
  }
  console.log('part 1:', output)

  output = 0
  for (let y = 0; y < map.length - 1; y++) {
    for (let x = 0; x < map[y].length - 1; x++) {
      if (map[y][x] !== '#') continue

      for (let y2 = y; y2 < map.length; y2++) {
        for (
          let x2 = x + 1;
          x2 < map[y].length && y + (x2 - x) < map.length;
          x2++
        ) {
          if (map[y2][x2] !== '#') continue

          const dx = x2 - x
          const dy = y2 - y
          const point3 = map[y + dx]?.[x - dy]
          const point4 = map[y + dx + dy]?.[x + dx - dy]
          if (point3 === '#' && point4 === '#') output++
        }
      }
    }
  }
  console.log('part 2:', output)
}
