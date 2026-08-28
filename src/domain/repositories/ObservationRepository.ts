/**
 * ============================================================================
 * CAMADA DE DOMÍNIO (Domain Layer) - INTERFACE DO REPOSITÓRIO (Repository Contract)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Define o contrato (a interface) para as operações de persistência e busca das observações.
 * Ela dita *o que* pode ser feito com as observações do ponto de vista do armazenamento, mas não
 * especifica *como* (se é salvo na memória, em banco local SQLite, API REST ou Firebase).
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `src/domain/repositories` porque pertence ao domínio. Isso é crucial para respeitar o
 * Princípio de Inversão de Dependência (D do SOLID): o Domínio não depende de detalhes de 
 * infraestrutura (bancos de dados). Em vez disso, a infraestrutura deve depender do domínio 
 * e implementar seus contratos. As regras de negócio (casos de uso) dependem apenas desta
 * interface abstrata.
 * 
 * COMO É FEITO:
 * - Declaração de uma `interface` TypeScript.
 * - Métodos assíncronos que retornam `Promise`, preparando o contrato para persistência
 *   que pode envolver operações assíncronas (como I/O de disco ou requisições de rede).
 */

import { Observation } from "../entities/Observation";

export interface ObservationRepository {
    /**
     * Salva uma entidade de Observação no mecanismo de persistência.
     * @param observation Entidade a ser salva.
     */
    save(observation: Observation): Promise<void>;
    
    /**
     * Busca uma única observação pelo seu ID único.
     * @param id ID da observação desejada.
     * @returns A entidade de Observação se encontrada, ou `null` caso contrário.
     */
    findById(id: string): Promise<Observation | null>;
    
    /**
     * Recupera todas as observações salvas.
     * @returns Um array contendo as entidades de Observação existentes.
     */
    findAll(): Promise<Observation[]>;
}