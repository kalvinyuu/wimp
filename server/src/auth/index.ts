import { createAuth } from "@shopg41/auth"

const plans = [
  { name: "wimp Free" },
  { name: "wimp Pro", priceId: "price_1UGL1ALt8ZHkUOkn3s4HbJPX" },
]

export const { auth, db } = createAuth({
  plans,
  freePlanName: "wimp Free",
})
