import { Entidade } from "./Entidade";

export interface Produto extends Entidade {
  nome: string;
  preco: number;
}