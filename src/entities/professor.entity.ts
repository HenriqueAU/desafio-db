import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
//import type { Curso } from "./curso.entity.js";

@Entity()
export class Professor {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nome!: string;

    @Column()
    cpf!: string;

    //@OneToMany(() => Curso, (curso) => curso.professor)
    //curso?: Curso[]
}