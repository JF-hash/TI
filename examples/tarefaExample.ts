import { Tarefa } from "../entities/Tarefa";
import { Repository } from "../repositories/Repository";

const tarefaRepo = new Repository<Tarefa>();

tarefaRepo.adicionar({
  id: 1,
  titulo: "Estudar TS",
  concluida: false
});

tarefaRepo.adicionar({
  id: 2,
  titulo: "Fazer projeto",
  concluida: true
});

tarefaRepo.adicionar({
  id: 3,
  titulo: "Enviar atividade",
  concluida: false
});

console.log(tarefaRepo.buscarPorId(3));

tarefaRepo.remover(2);

console.log(tarefaRepo.listarTodos());

export default tarefaRepo;