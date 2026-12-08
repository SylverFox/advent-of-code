export default function (input) {
  const solve = (seed, passStart, passLength) => {
    // to do step x, you need (x * 2 + 1) characters,
    // which gives (seed.length + x*(x+1)/2+1,seed.length + x*(x+1)/2+1+x) expansion characters

    // calculate minimal steps needed
    const strLengthNeeded = passStart + passLength
    let steps = -1
    let strLength = seed.length
    let minStep
    while (strLength < strLengthNeeded) {
      strLength += ++steps + 1
      if (!minStep && strLength >= passStart) {
        minStep = steps
      }
    }

    // expand seed until necessary length
    // to do step {steps}, we need {steps * 2 + 1} characters
    const charactersNeeded = steps * 2 + 1
    let str = seed
    for (let step = 0; str.length < charactersNeeded; step++) {
      str += str.slice(step, step * 2 + 1).reverse()
    }

    // build password
    let pass = ''
    for (let step = minStep; step <= steps; step++) {
      // step {x} takes {x,x*2+1} from {str} and gives pw characters {seed.length + x*(x+1)/2+1, seed.length + x*(x+1)/2+1+x}
      const slice = str.slice(step, step * 2 + 1).reverse()
      const minExpansion = seed.length + (step * (step + 1)) / 2 + 1
      const maxExpansion = minExpansion + step + 1

      const minPassSlice = Math.max(passStart, minExpansion)
      const maxPassSlice = Math.min(passStart + passLength, maxExpansion)

      pass += slice.slice(
        minPassSlice - minExpansion,
        maxPassSlice - minExpansion
      )
    }

    return pass
  }

  const seed = input[0].split(' ')[1]
  const passStart = Number(input[1].split(' ')[2])
  const passLength = Number(input[2].split(' ')[2])

  console.log('part 1:', solve(seed, passStart, passLength))
  console.log('part 2:', solve(seed, passStart + 100000000000000, passLength))
}
