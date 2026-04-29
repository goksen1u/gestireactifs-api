import { ReactifRepository } from "../repositories/ReactifRepository"
import { DimReactif } from "../entities/DimReactif"

export class ReactifService {
    private repository = new ReactifRepository()

    async getAllReactifs() {
        return this.repository.findAll()
    }

    async getReactifById(id: number) {
        const reactif = await this.repository.findById(id)
        if (!reactif) throw new Error(`Aucun réactif avec l'id ${id}`)
        return reactif
    }

    async searchReactifs(libelle?: string, orderBy?: "ASC" | "DESC") {
        if (libelle) return this.repository.searchByLibelle(libelle)
        if (orderBy) return this.repository.findAllSorted(orderBy)
        return this.repository.findAll()
    }

    async createReactif(data: Partial<DimReactif>) {
        const existing = await this.repository.findByReference(data.reference!)
        if (existing) throw new Error(`Référence ${data.reference} déjà utilisée`)
        return this.repository.create(data)
    }

    async updateReactif(id: number, data: Partial<DimReactif>) {
        const reactif = await this.repository.findById(id)
        if (!reactif) throw new Error(`Aucun réactif avec l'id ${id}`)

        if (data.reference && data.reference !== reactif.reference) {
            const existing = await this.repository.findByReference(data.reference)
            if (existing) throw new Error(`Référence ${data.reference} déjà utilisée`)
        }

        return this.repository.update(id, data)
    }

    async deleteReactif(id: number) {
        const reactif = await this.repository.findById(id)
        if (!reactif) throw new Error(`Aucun réactif avec l'id ${id}`)

        const ok = await this.repository.deleteById(id)
        if (!ok) throw new Error("La suppression a échoué")

        return { message: "Réactif supprimé" }
    }
}
