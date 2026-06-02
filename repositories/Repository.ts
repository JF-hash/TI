import { Entidade } from "../entities/Entidade";

export class Repository<T extends Entidade> {
  private _itens: T[] = [];

  get itens(): readonly T[] {
    return this._itens;
  }

  set itens(novosItens: T[]) {
    this._itens = novosItens;
  }

  adicionar(item: T): void {
    this._itens.push(item);
  }

  listarTodos(): T[] {
    return [...this._itens];
  }

  buscarPorId(id: number): T | undefined {
    return this._itens.find(item => item.id === id);
  }

  remover(id: number): boolean {
    const indice = this._itens.findIndex(item => item.id === id);

    if (indice === -1) {
      return false;
    }

    this._itens.splice(indice, 1);
    return true;
  }

  atualizar(id: number, dados: Partial<T>): T | undefined {
    const item = this.buscarPorId(id);

    if (!item) {
      return undefined;
    }

    Object.assign(item, dados);
    return item;
  }
}