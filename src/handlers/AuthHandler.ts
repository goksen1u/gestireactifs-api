import { Context } from "hono"
import { AuthService } from "../services/AuthService"
import jwt from "jsonwebtoken"

export class AuthHandler {
    private service = new AuthService()

    async register(c: Context) {
        try {
            const { login, password } = await c.req.json()
            if (!login || !password) {
                return c.json({ error: "Login et mot de passe requis" }, 400)
            }
            const user = await this.service.register(login, password)
            return c.json(user, 201)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Erreur lors de la creation du compte" }, 400)
        }
    }

    async login(c: Context) {
        try {
            const { login, password } = await c.req.json()
            if (!login || !password) {
                return c.json({ error: "Login et mot de passe requis" }, 400)
            }
            const user = await this.service.login(login, password)

            const token = jwt.sign(
                { id: user.id, login: user.login, role: user.role },
                process.env.JWT_SECRET!,
                { expiresIn: "60m" }
            )

            return c.json({ token }, 200)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Erreur de connexion" }, 401)
        }
    }
}