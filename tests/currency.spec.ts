import { convertToUSD, getExchangeRate } from '../src/utils/currency'

describe('Currency Conversion', () => {
  test('converts USD to USD correctly', () => {
    expect(convertToUSD(100, 'USD')).toBe(100)
  })

  test('converts EUR to USD correctly', () => {
    expect(convertToUSD(100, 'EUR')).toBe(108)
  })

  test('converts INR to USD correctly', () => {
    expect(convertToUSD(1000, 'INR')).toBe(12)
  })

  test('handles zero amounts', () => {
    expect(convertToUSD(0, 'EUR')).toBe(0)
    expect(convertToUSD(0, 'INR')).toBe(0)
  })

  test('gets correct exchange rates', () => {
    expect(getExchangeRate('USD')).toBe(1)
    expect(getExchangeRate('EUR')).toBe(1.08)
    expect(getExchangeRate('INR')).toBe(0.012)
  })

  test('handles unknown currency as USD', () => {
    expect(getExchangeRate('XYZ')).toBe(1)
    expect(convertToUSD(100, 'XYZ')).toBe(100)
  })

  test('converts decimal amounts correctly', () => {
    expect(convertToUSD(420.5, 'EUR')).toBeCloseTo(454.14, 2)
    expect(convertToUSD(5000.75, 'INR')).toBeCloseTo(60.009, 2)
  })
})
