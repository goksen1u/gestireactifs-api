import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity("dim_utilisateur")
export class DimUtilisateur {
    @PrimaryGeneratedColumn()
    id_utilisateur!: number

    @Column({ length: 100 })
    nom!: string

    @Column({ length: 100 })
    prenom!: string

    @Column({ length: 255, unique: true })
    email!: string

    @Column({ length: 50, default: "user" })
    role!: string
}
