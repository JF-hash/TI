import { Tarefa } from "../entities/Tarefa";

export type NovaTarefa = Omit<Tarefa, "id">;