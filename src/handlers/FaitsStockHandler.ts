import { Context } from "hono"
import { FaitsStockService } from "../services/FaitsStockService"

export class FaitsStockHandler {
    private service = new FaitsStockService()

    async getAllStocks(c: Context) {
        try {
            const stocks = await this.service.getAllStocks()
            return c.json(stocks, 200)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Erreur lors de la récupération des stocks" }, 500)
        }
    }

    async getStockById(c: Context) {
        try {
            const id = parseInt(c.req.param("id"))
            const stock = await this.service.getStockById(id)
            return c.json(stock, 200)
        } catch (e: any) {
            return c.json({ error: e.message ?? "Stock non trouvé" }, 404)
        }
    }
}
