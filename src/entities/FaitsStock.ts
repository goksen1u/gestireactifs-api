import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm"
import { DimReactif } from "./DimReactif"
import { DimFournisseur } from "./DimFournisseur"
import { DimUtilisateur } from "./DimUtilisateur"
import { DimLot } from "./DimLot"
import { DimLieuStockage } from "./DimLieuStockage"
import { DimTemps } from "./DimTemps"

@Entity("faits_stock")
export class FaitsStock {
    @PrimaryGeneratedColumn()
    id_fact!: number

    @ManyToOne(() => DimReactif, { eager: true })
    @JoinColumn({ name: "id_reactif" })
    reactif!: DimReactif

    @ManyToOne(() => DimFournisseur, { eager: true })
    @JoinColumn({ name: "id_fournisseur" })
    fournisseur!: DimFournisseur

    @ManyToOne(() => DimUtilisateur, { eager: true })
    @JoinColumn({ name: "id_utilisateur" })
    utilisateur!: DimUtilisateur

    @ManyToOne(() => DimLot, { eager: true })
    @JoinColumn({ name: "id_lot" })
    lot!: DimLot

    @ManyToOne(() => DimLieuStockage, { nullable: true })
    @JoinColumn({ name: "id_lieu" })
    lieu_stockage?: DimLieuStockage

    @ManyToOne(() => DimTemps)
    @JoinColumn({ name: "id_date_reception" })
    date_reception!: DimTemps

    @ManyToOne(() => DimTemps, { nullable: true })
    @JoinColumn({ name: "id_date_validation" })
    date_validation?: DimTemps

    @ManyToOne(() => DimTemps, { nullable: true })
    @JoinColumn({ name: "id_date_mise_en_service" })
    date_mise_en_service?: DimTemps

    @Column()
    quantite_recue!: number

    @Column({ default: 0 })
    quantite_disponible!: number

    @Column({ length: 50, default: "bon" })
    etat_colis!: string

    @Column({ type: "decimal", precision: 5, scale: 2, nullable: true })
    temperature_recue?: number

    @Column({ default: false })
    toxicite!: boolean

    @Column({ default: false })
    certificat_conformite!: boolean
}
