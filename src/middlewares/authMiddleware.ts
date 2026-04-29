import { Context, Next } from "hono"
import { AppDataSource } from "../config/database"
import { ApiKey } from "../entities/ApiKey"

export async function authMiddleware(c: Context, next: Next) {
    const authHeader = c.req.header("Authorization")
    const apiKeyHeader = c.req.header("X-API-Key")

    let key: string | undefined

    if (authHeader?.startsWith("Bearer ")) {
        key = authHeader.slice(7)
    } else if (apiKeyHeader) {
        key = apiKeyHeader
    }

    if (!key) {
        return c.json({ error: "Clé API manquante" }, 401)
    }

    const repo = AppDataSource.getRepository(ApiKey)
    const found = await repo.findOne({ where: { key, active: true } })

    if (!found) {
        return c.json({ error: "Clé API invalide ou désactivée" }, 403)
    }

    await next()
}
