import { FaitsStockRepository } from "../repositories/FaitsStockRepository"

export class FaitsStockService {
    private repository = new FaitsStockRepository()

    async getAllStocks() {
        return await this.repository.findAllWithRelations()
    }

    async getStockById(id: number) {
        const stock = await this.repository.findByIdWithRelations(id)
        if (!stock) {
            throw new Error(`Aucun stock trouvé pour l'id ${id}`)
        }
        return stock
    }
}
