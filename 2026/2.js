export default function (input) {
  const pattern = 'roygbv'
  let instructions = ['r', ...input[0].split('')]

  const solve = (instructions) => {
    let output = 0
    for (let i = 0; i < instructions.length - 1; i++) {
      let distance =
        pattern.indexOf(instructions[i + 1]) - pattern.indexOf(instructions[i])
      output += distance <= 0 ? distance + 6 : distance
    }
    return output
  }

  console.log('part 1:', solve(instructions))

  const sortOrder = 'rvbgyo'
  instructions = instructions.sort(
    (a, b) => sortOrder.indexOf(a) - sortOrder.indexOf(b)
  )
  console.log(instructions)
  console.log('part 2:', solve(instructions))
}
