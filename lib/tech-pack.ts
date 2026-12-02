export const round = (value: number, digits = 2) => Number(value.toFixed(digits))

export const bomTotal = (rows: { qty: number; cost: number }[]) => round(rows.reduce((sum, row) => sum + row.qty * row.cost, 0))

export const graded = (base: number, grade: number, size: number, baseSize: number) => round(base + grade * (size - baseSize), 1)
