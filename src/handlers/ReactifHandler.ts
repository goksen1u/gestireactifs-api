import { Context } from "hono"
import { ReactifService } from "../services/ReactifService"

export class ReactifHandler {
    private service = new ReactifService()

    async getAllReactifs(c: Context) {
        try {
            const reactifs = await this.service.getAllReactifs()
            return c.json(reactifs, 200)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Erreur serveur" }, 500)
        }
    }

    async getReactifById(c: Context) {
        try {
            const id = parseInt(c.req.param("id"))
            const reactif = await this.service.getReactifById(id)
            return c.json(reactif, 200)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Réactif non trouvé" }, 404)
        }
    }

    async searchReactifs(c: Context) {
        try {
            const libelle = c.req.query("libelle")
            const order = c.req.query("order") as "ASC" | "DESC" | undefined
            const reactifs = await this.service.searchReactifs(libelle, order)
            return c.json(reactifs, 200)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Erreur lors de la recherche" }, 500)
        }
    }

    async createReactif(c: Context) {
        try {
            const body = await c.req.json()
            const reactif = await this.service.createReactif(body)
            return c.json(reactif, 201)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Erreur lors de la création" }, 400)
        }
    }

    async updateReactif(c: Context) {
        try {
            const id = parseInt(c.req.param("id"))
            const body = await c.req.json()
            const reactif = await this.service.updateReactif(id, body)
            return c.json(reactif, 200)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Erreur lors de la mise à jour" }, 400)
        }
    }

    async deleteReactif(c: Context) {
        try {
            const id = parseInt(c.req.param("id"))
            const result = await this.service.deleteReactif(id)
            return c.json(result, 200)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Réactif non trouvé" }, 404)
        }
    }
    
    async getMyReactifs(c: Context) {
    try {
        const user = c.get("user")
        if (!user) return c.json({ error: "Non autorise" }, 401)

        // BN7 : restriction par role
        if (user.role !== "admin" && user.role !== "user") {
            return c.json({ error: "Role insuffisant" }, 403)
        }

        // BN6 : on retourne les reactifs avec l'id de l'utilisateur dans le payload
        const reactifs = await this.service.getAllReactifs()
        return c.json({
            user: { id: user.id, login: user.login, role: user.role },
            reactifs
        }, 200)
    } catch (e: any) {
        return c.json({ error: e.message ?? "Erreur serveur" }, 500)
    }
}
}
