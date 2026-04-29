import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity("dim_reactif")
export class DimReactif {
    @PrimaryGeneratedColumn()
    id_reactif!: number

    @Column({ length: 50, unique: true })
    reference!: string

    @Column({ length: 255 })
    libelle!: string

    @Column({ length: 50, nullable: true })
    classe_IVDR?: string

    @Column({ length: 255, nullable: true })
    conditionnement?: string

    @Column({ type: "text", nullable: true })
    FDS_URL?: string

    @Column({ type: "text", nullable: true })
    stress_URL?: string
}
