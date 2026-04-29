import { AppDataSource } from "../config/database"
import { User } from "../entities/User"

export class UserRepository {
    private repo = AppDataSource.getRepository(User)

    async findByLogin(login: string) {
        return this.repo.findOne({ where: { login } })
    }

    async create(login: string, hashedPassword: string, role: string = "user") {
        const user = this.repo.create({ login, password: hashedPassword, role })
        return this.repo.save(user)
    }
}
