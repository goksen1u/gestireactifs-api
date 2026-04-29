import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity("dim_lot")
export class DimLot {
    @PrimaryGeneratedColumn()
    id_lot!: number

    @Column({ length: 100 })
    numero_lot!: string

    @Column({ type: "date" })
    date_peremption!: Date

    @Column({ length: 100, nullable: true })
    version_notice?: string

    @Column({ length: 50, default: "en_attente" })
    etat_validation!: string

    @Column({ type: "text", nullable: true })
    lien_notice_pdf?: string
}
