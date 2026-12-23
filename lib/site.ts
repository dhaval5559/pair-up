const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL

export const siteUrl = productionHost ? `https://${productionHost}` : 'http://localhost:3000'
export const siteName = 'Pair Up'
export const siteTitle = 'Pair Up — A Simple Memory Game'
export const siteDescription =
  'Play Pair Up, a free online memory game. Flip the tiles, find the matching pairs, and beat your best score. No sign-up needed.'
