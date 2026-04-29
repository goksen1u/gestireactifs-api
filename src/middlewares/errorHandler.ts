import { Context } from "hono"

export function errorHandler(err: Error, c: Context) {
    console.error("Erreur serveur:", err.message)

    return c.json({
        error: "Erreur interne du serveur",
        ...(process.env.NODE_ENV === "development" && { detail: err.message })
    }, 500)
}
