import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from "typeorm"

@Entity("users")
export class User {
    @PrimaryGeneratedColumn()
    id!: number

    @Column({ length: 100 })
    login!: string

    @Column({ length: 255 })
    password!: string

    @Column({ length: 50, default: "user" })
    role!: string

    @CreateDateColumn()
    created_at!: Date
}
