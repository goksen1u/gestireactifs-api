import { AppDataSource } from "../config/database"
import { FaitsStock } from "../entities/FaitsStock"

const relations = [
    "reactif",
    "fournisseur",
    "utilisateur",
    "lot",
    "lieu_stockage",
    "date_reception",
    "date_validation",
    "date_mise_en_service"
]

export class FaitsStockRepository {
    private repo = AppDataSource.getRepository(FaitsStock)

    async findAllWithRelations() {
        return this.repo.find({ relations })
    }

    async findByIdWithRelations(id: number) {
        return this.repo.findOne({
            where: { id_fact: id },
            relations
        })
    }
}
