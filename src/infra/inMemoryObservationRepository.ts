/**
 * ============================================================================
 * CAMADA DE INFRAESTRUTURA (Infrastructure Layer) - BANCO DE DADOS EM MEMÓRIA
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Contém a implementação concreta do contrato definido pelo domínio (`ObservationRepository`).
 * Esta classe simula um banco de dados real em memória (usando um array simples). Em um cenário
 * real de produção, esta camada conteria integrações com SQLite, AsyncStorage, Firebase ou APIs HTTP.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `src/infra` porque o banco de dados é um detalhe de baixo nível da aplicação (Infraestrutura). 
 * De acordo com os princípios da Clean Architecture, a infraestrutura fica na periferia do círculo e
 * depende diretamente da camada de domínio interna. Nenhuma outra classe fora da infraestrutura ou do
 * container de injeção de dependência deve referenciar diretamente esta classe concreta; elas devem
 * referenciar apenas a interface `ObservationRepository`.
 * 
 * COMO É FEITO:
 * - Implementa a interface `ObservationRepository` (`implements ObservationRepository`).
 * - Aplica o Padrão de Projeto **Singleton** para garantir que exista apenas uma instância do banco de 
 *   dados rodando em memória por toda a sessão do app (evitando que os dados sumam entre telas).
 * - Utilização do "Spread Operator" (`[...]`) para retornar cópias imutáveis da lista, evitando mutação
 *   direta dos dados internos por partes externas (um princípio importante no React).
 */

import { Observation } from "../domain/entities/Observation";
import { ObservationRepository } from "../domain/repositories/ObservationRepository";

export class InMemoryObservationRepository implements ObservationRepository {
    /**
     * Array em memória que funciona como a nossa tabela de dados fictícia.
     * É `private` para impedir que classes externas alterem a lista diretamente sem passar pelos métodos.
     */
    private observations: Observation[] = [];

    /**
     * Armazena a única instância da classe existente no aplicativo.
     */
    private static instance: InMemoryObservationRepository;

    /**
     * Construtor Privado:
     * impede que qualquer parte do aplicativo faça um `new InMemoryObservationRepository()`.
     * A única forma de conseguir a referência a esta classe é através do método `getInstance()`.
     */
    private constructor() { }

    /**
     * Método do Padrão Singleton:
     * Verifica se a instância única já existe em memória:
     * - Se não existe, cria.
     * - Se já existe, retorna a existente.
     * Isso assegura que todas as telas e casos de uso estejam acessando exatamente o mesmo "banco de dados".
     */
    public static getInstance(): InMemoryObservationRepository {
        if (!InMemoryObservationRepository.instance) {
            InMemoryObservationRepository.instance = new InMemoryObservationRepository();
        }
        return InMemoryObservationRepository.instance;
    }

    /**
     * Implementação concreta do método de salvar:
     * Adiciona a entidade recebida no array interno.
     */
    async save(observation: Observation): Promise<void> {
        this.observations.push(observation);
    }

    /**
     * Implementação concreta do método de busca por ID:
     * Utiliza o método `find` do JavaScript para varrer o array e retornar a correspondência.
     */
    async findById(id: string): Promise<Observation | null> {
        return this.observations.find(obs => obs.id === id) || null;
    }

    /**
     * Implementação concreta de buscar todos:
     * Importante: Retornar uma cópia do array usando desestruturação `[...this.observations]`.
     * No React, se retornássemos a referência exata do array original (`this.observations`), a UI
     * poderia não perceber novas adições e falhar ao atualizar a tela devido a otimizações de 
     * comparação de referência.
     */
    async findAll(): Promise<Observation[]> {
        return [...this.observations];
    }
}