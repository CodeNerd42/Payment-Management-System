// Exchange rates relative to USD (as of Feb 2026)
const EXCHANGE_RATES: Record<string, number> = {
  USD: 1,
  EUR: 1.08,    // 1 EUR = 1.08 USD
  INR: 0.012    // 1 INR = 0.012 USD
}

/**
 * Convert any currency amount to USD
 * @param amount - The amount to convert
 * @param currency - The source currency (USD, EUR, INR)
 * @returns The equivalent amount in USD
 */
export const convertToUSD = (amount: number, currency: string): number => {
  const rate = EXCHANGE_RATES[currency] || 1
  return amount * rate
}

/**
 * Get the exchange rate for a currency relative to USD
 * @param currency - The currency code
 * @returns The exchange rate
 */
export const getExchangeRate = (currency: string): number => {
  return EXCHANGE_RATES[currency] || 1
}
