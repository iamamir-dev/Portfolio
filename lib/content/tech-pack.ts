export const colourways = [
  { name: "Ink", swatch: "#1B1F2A", fabric: "Cotton twill, ink" },
  { name: "Sand", swatch: "#CDBB9A", fabric: "Cotton twill, sand" },
]

export const bomRows = [
  { id: "shell", item: "Shell fabric", unit: "m", step: 0.1, qty: 1.6, cost: 4.2 },
  { id: "lining", item: "Lining", unit: "m", step: 0.1, qty: 1.1, cost: 1.8 },
  { id: "zip", item: "Two-way zip", unit: "pc", step: 1, qty: 1, cost: 0.9 },
  { id: "buttons", item: "Snap buttons", unit: "pc", step: 1, qty: 4, cost: 0.12 },
  { id: "label", item: "Woven label", unit: "pc", step: 1, qty: 1, cost: 0.08 },
]

export const sizes = ["S", "M", "L", "XL"]
export const baseSize = 1

export const measurements = [
  { point: "Chest width", base: 54, grade: 2, tolerance: 1 },
  { point: "Body length", base: 68, grade: 1.5, tolerance: 1 },
  { point: "Sleeve length", base: 63, grade: 1, tolerance: 0.5 },
  { point: "Shoulder width", base: 46, grade: 1.2, tolerance: 0.5 },
]
