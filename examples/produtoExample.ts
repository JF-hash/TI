import { Produto } from "../entities/Produto";
import { Repository } from "../repositories/Repository";

const produtoRepo = new Repository<Produto>();

produtoRepo.adicionar({
  id: 1,
  nome: "Notebook",
  preco: 4500
});

produtoRepo.adicionar({
  id: 2,
  nome: "Mouse",
  preco: 120
});

produtoRepo.adicionar({
  id: 3,
  nome: "Monitor",
  preco: 900
});

console.log(produtoRepo.buscarPorId(2));

produtoRepo.remover(1);

console.log(produtoRepo.listarTodos());

export default produtoRepo;