import 'reflect-metadata'
import { DataSource } from 'typeorm'
import { Estudante } from './entities/estudante.entity.js'
import { Professor } from './entities/professor.entity.js'
import { Curso } from './entities/curso.entity.js'
import { Matricula } from './entities/matricula.entity.js'

export const DataSourceApp = new DataSource({
   type: "postgres",
   host: "localhost",
   port: 5432,
   username: "postgres",
   password: "root",
   database: "apresentacao_db", 
   synchronize: false,
   entities: [Estudante, Professor, Curso, Matricula],
   migrations: ['src/migration/*{.js,.ts}']
})