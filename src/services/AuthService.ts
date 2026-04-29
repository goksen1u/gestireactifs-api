import bcrypt from "bcryptjs"
import { UserRepository } from "../repositories/UserRepository"

export class AuthService {
    private repository = new UserRepository()

    async register(login: string, password: string) {
        const existing = await this.repository.findByLogin(login)
        if (existing) throw new Error("Ce login est deja utilise")

        const hashed = await bcrypt.hash(password, 10)
        const user = await this.repository.create(login, hashed)

        return { id: user.id, login: user.login, role: user.role }
    }

    async login(login: string, password: string) {
        const user = await this.repository.findByLogin(login)
        if (!user) throw new Error("Login ou mot de passe incorrect")

        const valid = await bcrypt.compare(password, user.password)
        if (!valid) throw new Error("Login ou mot de passe incorrect")

        return user
    }
}

