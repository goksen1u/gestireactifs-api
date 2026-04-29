import { AppDataSource } from "../config/database"
import { DimReactif } from "../entities/DimReactif"

export class ReactifRepository {
    private repo = AppDataSource.getRepository(DimReactif)

    async findAll() {
        return this.repo.find()
    }

    async findById(id: number) {
        return this.repo.findOne({ where: { id_reactif: id } })
    }

    async findByReference(reference: string) {
        return this.repo.findOne({ where: { reference } })
    }

    async searchByLibelle(libelle: string) {
        return this.repo
            .createQueryBuilder("r")
            .where("LOWER(r.libelle) LIKE LOWER(:libelle)", { libelle: `%${libelle}%` })
            .getMany()
    }

    async findAllSorted(order: "ASC" | "DESC") {
        return this.repo.find({ order: { reference: order } })
    }

    async create(data: Partial<DimReactif>) {
        const reactif = this.repo.create(data)
        return this.repo.save(reactif)
    }

    async update(id: number, data: Partial<DimReactif>) {
        await this.repo.update({ id_reactif: id }, data)
        return this.findById(id)
    }

    async deleteById(id: number) {
        const result = await this.repo.delete({ id_reactif: id })
        return !!result.affected && result.affected > 0
    }
}
