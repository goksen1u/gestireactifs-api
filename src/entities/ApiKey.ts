import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm"

@Entity("api_keys")
export class ApiKey {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({ length: 255, unique: true })
    key!: string

    @Column({ length: 100 })
    nom!: string

    @Column({ type: "text", nullable: true })
    description?: string

    @Column({ default: true })
    active!: boolean

    @CreateDateColumn()
    created_at!: Date
}
