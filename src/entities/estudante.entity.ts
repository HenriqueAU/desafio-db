import { Column, Entity, OneToMany, PrimaryGeneratedColumn} from "typeorm";
//import { Relation } from "typeorm";
//import type { Matricula } from "./matricula.entity.js";

@Entity()
export class Estudante {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    nome!: string;

    @Column()
    cpf!: string;

    //@OneToMany(() => Matricula, (matricula) => matricula.estudante)
    //matricula?: Relation<Matricula[]>;
}