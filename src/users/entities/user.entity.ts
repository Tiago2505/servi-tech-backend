import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";
import { UserRole } from "../enums";

@Entity()
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    phone: string;

    @Column()
    email: string;

    @Column()
    password: string;

    @Column('enum', {
        enum: UserRole,
        default: UserRole.USER
    })
    role: UserRole;

    @Column({
        default: true
    })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;




}
