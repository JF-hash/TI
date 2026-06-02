import { Entidade } from "./Entidade";

export interface Tarefa extends Entidade {
  titulo: string;
  concluida: boolean;
}