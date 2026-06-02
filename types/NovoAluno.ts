import { Aluno } from "../entities/Aluno";

export type NovoAluno = Omit<Aluno, "id">;