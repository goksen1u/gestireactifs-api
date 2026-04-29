import "reflect-metadata"
import { DataSource } from "typeorm"
import { DimTemps } from "../entities/DimTemps"
import { DimFournisseur } from "../entities/DimFournisseur"
import { DimUtilisateur } from "../entities/DimUtilisateur"
import { DimReactif } from "../entities/DimReactif"
import { DimLot } from "../entities/DimLot"
import { DimLieuStockage } from "../entities/DimLieuStockage"
import { FaitsStock } from "../entities/FaitsStock"
import { ApiKey } from "../entities/ApiKey"
import { useRequestContext } from "hono/jsx-renderer"
import { User } from "../entities/User"

export const AppDataSource = new DataSource({
    type: "mariadb",
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true,
    logging: true,
    entities: [
        DimTemps,
        DimFournisseur,
        DimUtilisateur,
        DimReactif,
        DimLot,
        DimLieuStockage,
        FaitsStock,
        ApiKey,
        User
    ],
    migrations: [],
    subscribers: [],
})

export async function initializeDatabase() {
    try {
        await AppDataSource.initialize()
        console.log("Base de données connectée")
    } catch (error) {
        console.error("Erreur de connexion à la base de données:", error)
        throw error
    }
}
