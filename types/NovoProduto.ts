import { Produto } from "../entities/Produto";

export type NovoProduto = Omit<Produto, "id">;