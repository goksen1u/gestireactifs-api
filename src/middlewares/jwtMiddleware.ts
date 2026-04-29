import { Context, Next } from "hono"
import jwt from "jsonwebtoken"

export async function jwtMiddleware(c: Context, next: Next) {
    const authHeader = c.req.header("Authorization")

    if (!authHeader?.startsWith("Bearer ")) {
        return c.json({ error: "Token JWT manquant" }, 401)
    }

    const token = authHeader.slice(7)

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!) as any
        c.set("user", payload)
        await next()
    } catch {
        return c.json({ error: "Token invalide ou expire" }, 401)
    }
}