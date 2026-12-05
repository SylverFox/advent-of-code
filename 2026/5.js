export default function (input) {
  const buttons = input[0].match(/\[(.*?)\]/g).map((b) => b.slice(1, -1))

  const solve = (stopAfterThree) => {
    let nodes = [{ pressed: 0, value: '0' }]
    let values = []
    while (nodes.length) {
      const next = nodes.shift()
      if (values.includes(Number(next.value))) {
        continue
      } else {
        values.push(Number(next.value))
      }

      if (stopAfterThree && next.pressed === 3) {
        continue
      }

      for (const button of buttons) {
        let newValue
        if (button === 'bksp') {
          newValue = next.value.length > 1 ? next.value.slice(0, -1) : '0'
        } else if (button === 'oct') {
          newValue = Number(next.value).toString(8)
        } else if (button.includes('->')) {
          const [A, B] = button.match(/\d+/g)
          newValue = next.value.replaceAll(A, B)
        } else if (button.startsWith('/')) {
          newValue = String(
            Math.floor(Number(next.value) / Number(button.slice(1)))
          )
        } else if (button.startsWith('*')) {
          newValue = String(Number(next.value) * Number(button.slice(1)))
        } else {
          newValue = next.value + button
        }

        if (newValue && newValue.length <= 4) {
          nodes.push({
            pressed: next.pressed + 1,
            value: newValue,
          })
        }
      }
    }
    return values.uniques().sum()
  }

  console.log('part 1:', solve(true))
  console.log('part 2:', solve(false))
}
