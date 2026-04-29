import { Entity, PrimaryGeneratedColumn, Column } from "typeorm"

@Entity("dim_temps")
export class DimTemps {
    @PrimaryGeneratedColumn()
    id_date!: number

    @Column({ type: "date", unique: true })
    date!: Date

    @Column()
    jour!: number

    @Column()
    mois!: number

    @Column()
    annee!: number

    @Column()
    trimestre!: number

    @Column()
    semaine!: number
}
