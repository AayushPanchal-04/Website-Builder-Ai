import dotenv from "dotenv"
dotenv.config()
import Stripe from "stripe"

// Created on first use, not at import time: `new Stripe(undefined)` throws,
// and doing that at import would crash every API route (including login)
// whenever STRIPE_SECRET_KEY is missing from the environment.
let stripe = null

const getStripe = () => {
    if (!stripe) {
        if (!process.env.STRIPE_SECRET_KEY) {
            throw new Error("STRIPE_SECRET_KEY is not set")
        }
        stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
    }
    return stripe
}

export default getStripe
