import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Professor } from "./professor.entity.js";
//import type { Matricula } from "./matricula.entity.js";

@Entity()
export class Curso {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nome_curso!: string;

    @Column()
    carga_horaria!: number;

    @Column()
    preco!: number;

    @ManyToOne(() => Professor, (professor) => professor.id)
    professor!: Professor;

    //@OneToMany(() => Matricula, (matricula) => matricula.curso)
    //matricula?: Matricula[];
}