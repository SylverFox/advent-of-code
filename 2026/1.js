export default function (input) {
  const map = Object.entries(
    input.reduce(
      (a, v) => ({
        ...a,
        [v]: (a[v] || 0) + 1,
      }),
      {}
    )
  )
    .sort((a, b) => b[1] - a[1])
    .map((x) => x[0])

  console.log('part 1:', map.slice(0, 3).product())
  console.log('part 2:', map.slice(-3).product())
}
