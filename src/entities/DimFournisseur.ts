import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity("dim_fournisseur")
export class DimFournisseur {
    @PrimaryGeneratedColumn()
    id_fournisseur!: number

    @Column({ length: 255 })
    nom!: string

    @Column({ type: "text", nullable: true })
    coordonnees?: string
}
