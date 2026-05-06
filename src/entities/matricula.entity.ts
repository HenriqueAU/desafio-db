import { Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Estudante } from "./estudante.entity.js";
import { Curso } from "./curso.entity.js";

@Entity()
export class Matricula {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => Estudante, (estudante) => estudante.id)
    estudante!: Estudante;

    @ManyToOne(() => Curso, (curso) => curso.id)
    curso!: Curso;
}