export default function (input) {
  const instructions = input
    .map((line) =>
      line.match(
        /^acc = (acc|-?\d+) ([+-]) (acc|-?\d+)( if acc ([<>]) (-?\d+))?$/
      )
    )
    .map((l) => ({
      op:
        l[1] === 'acc'
          ? {
              val: l[3] / 1,
              neg: l[2] === '-',
            }
          : {
              val: l[1] / 1,
              neg: l[2] === '-',
            },
      cond: l[4]
        ? {
            val: l[6] / 1,
            gt: l[5] === '>',
          }
        : null,
    }))

  let output = instructions.reduce((acc, instr) => {
    if (
      instr.cond
        ? instr.cond.gt
          ? acc > instr.cond.val
          : acc < instr.cond.val
        : true
    ) {
      return instr.op.val + (instr.op.neg ? -acc : acc)
    } else {
      return acc
    }
  }, 2026)
  console.log('part 1:', output)

  // work backwards to possible states ending in 2026
  let ranges = [{ s: 2026, e: 2026 }]
  for (let instr of instructions.reverse()) {
    for (let r = 0; r < ranges.length; r++) {
      // apply the operation on a range
      let prevRange = {
        s: (instr.op.neg ? -1 : 1) * (ranges[r].s - instr.op.val),
        e: (instr.op.neg ? -1 : 1) * (ranges[r].e - instr.op.val),
      }
      if (prevRange.s > prevRange.e) {
        prevRange = { s: prevRange.e, e: prevRange.s }
      }

      if (!instr.cond) {
        // no condition, continue with this range
        ranges[r] = prevRange
      } else {
        let newRanges = []
        // 1. the reverse operation holds the condition
        if (instr.cond.gt) {
          if (instr.cond.val < prevRange.s) {
            newRanges.push(prevRange)
          } else if (instr.cond.val < prevRange.e) {
            newRanges.push({ s: instr.cond.val + 1, e: prevRange.e })
          }
        } else {
          if (instr.cond.val > prevRange.e) {
            newRanges.push(prevRange)
          } else if (instr.cond.val > prevRange.s) {
            newRanges.push({ s: prevRange.s, e: instr.cond.val - 1 })
          }
        }
        // 2. the current value does not hold the condition
        if (instr.cond.gt) {
          if (instr.cond.val >= ranges[r].e) {
            newRanges.push(ranges[r])
          } else if (instr.cond.val >= ranges[r].s) {
            newRanges.push({ s: ranges[r].s, e: instr.cond.val })
          }
        } else {
          if (instr.cond.val <= ranges[r].s) {
            newRanges.push(ranges[r])
          } else if (instr.cond.val <= ranges[r].e) {
            newRanges.push({ s: instr.cond.val, e: ranges[r].e })
          }
        }
        ranges.splice(r, 1, ...newRanges)
        r += newRanges.length - 1
      }
    }

    // combine ranges that are overlapping to reduce states
    ranges.sort((a, b) => a.s - b.s)
    for (let r = 0; r < ranges.length - 1; r++) {
      if (ranges[r + 1].s === ranges[r].e + 1) {
        ranges.splice(r, 2, { s: ranges[r].s, e: ranges[r + 1].e })
        r--
      } else if (ranges[r + 1].s <= ranges[r].e) {
        if (ranges[r + 1].e >= ranges[r].e) {
          ranges.splice(r, 2, { s: ranges[r].s, e: ranges[r + 1].e })
        } else {
          ranges.splice(r, 2, { s: ranges[r].s, e: ranges[r].e })
        }
        r--
      }
    }
  }

  output = ranges.map((r) => r.e - r.s + 1).sum()
  console.log('part 2:', output)
}
