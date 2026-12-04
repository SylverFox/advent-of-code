export default function (input) {
  const solve = (i) => {
    let chunk = 1
    while (chunk < i.length) {
      const groups = i.split('').reduce(
        (a, v, i) => {
          a[i % chunk].push(v)
          return a
        },
        [...Array(chunk)].map(() => [])
      )

      const match = groups.every((g) =>
        g.filter((v) => v !== '?').every((e, _, a) => a.indexOf(e) === 0)
      )

      if (match) break

      chunk++
    }
    return chunk
  }

  let output = input.map(solve).sum()
  console.log('part 1:', output)

  output = solve(input.join(''))
  console.log('part 2:', output)
}
