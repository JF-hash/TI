import { Entidade } from "./Entidade";

export interface Aluno extends Entidade {
  nome: string;
  nota: number;
}