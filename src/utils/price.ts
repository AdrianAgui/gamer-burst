/** RAWG has no prices, so each game gets a stable one derived from its name. */
export const priceFromName = (name: string) => {
  let sum = 0
  for (let i = 0; i < name.length; i++) {
    sum += ((i + 1) * (name.codePointAt(i) ?? 0)) / 256
  }
  return roundPrice(sum % 60)
}

export const roundPrice = (price: number) => Math.round(price * 100) / 100

export const formatPrice = (price: number) => `${price.toFixed(2)}€`
