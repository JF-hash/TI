import { Aluno } from "../entities/Aluno";
import { Repository } from "../repositories/Repository";

const alunoRepo = new Repository<Aluno>();

alunoRepo.adicionar({
  id: 1,
  nome: "Ana",
  nota: 9.5
});

alunoRepo.adicionar({
  id: 2,
  nome: "Bruno",
  nota: 8.0
});

alunoRepo.adicionar({
  id: 3,
  nome: "Carla",
  nota: 7.5
});

console.log(alunoRepo.buscarPorId(1));

alunoRepo.remover(2);

console.log(alunoRepo.listarTodos());

export default alunoRepo;