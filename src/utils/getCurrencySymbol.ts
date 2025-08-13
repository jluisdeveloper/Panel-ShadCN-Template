export const getCurrencySymbol = (): string => {
  try {
    const stored = localStorage.getItem("auth")
    if (!stored) return "$"

    const parsed = JSON.parse(stored)

    return parsed?.currency?.symbol || "$"
  } catch {
    return "$"
  }
}