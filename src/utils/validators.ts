export const required = (value: unknown): boolean => {
  if (value === null || value === undefined) return false
  if (typeof value === 'string') return value.trim().length > 0
  return true
}

export const isEmail = (value: unknown): boolean => {
  if (!required(value)) return false
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).toLowerCase())
}

export const isPositiveNumber = (value: unknown): boolean => {
  if (value === '' || value === null || value === undefined) return false
  const numberValue = Number(value)
  return Number.isFinite(numberValue) && numberValue > 0
}

export const isWithinRange = (value: unknown, min: number, max: number): boolean => {
  const numberValue = Number(value)
  if (!Number.isFinite(numberValue)) return false
  return numberValue >= min && numberValue <= max
}
