import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity("dim_lieu_stockage")
export class DimLieuStockage {
    @PrimaryGeneratedColumn()
    id_lieu!: number

    @Column({ length: 100 })
    UF!: string

    @Column({ length: 100 })
    secteur!: string

    @Column({ length: 100 })
    armoire!: string

    @Column({ length: 50 })
    temperature_stockage!: string
}
