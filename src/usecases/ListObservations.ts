/**
 * ============================================================================
 * CAMADA DE CASOS DE USO (Usecase Layer) - LISTAR OBSERVAÇÕES
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Contém a lógica de aplicação para recuperar a lista de observações salvas. Ele serve
 * como um intermediário limpo entre as telas de listagem/mapa e o repositório físico.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `src/usecases` porque representa o caso de uso de "exibição/listagem" dos dados.
 * Ele não faz ideia de como esses dados serão exibidos (se em uma lista de rolagem, num mapa
 * ou num console) e nem de onde eles vêm. Apenas pede ao repositório a listagem completa.
 * 
 * COMO É FEITO:
 * - Classe TypeScript simples contendo o método `execute`.
 * - Injeção do repositório por meio do construtor, aceitando qualquer classe que 
 *   implemente a interface de contrato de repositório.
 */

import { ObservationRepository } from "../domain/repositories/ObservationRepository";

export class ListObservations {
    /**
     * Injeção de Dependência via construtor.
     * Declara a dependência da interface abstrata `ObservationRepository` ao invés
     * de uma classe concreta.
     */
    constructor(private readonly repository: ObservationRepository) { }

    /**
     * Executa o caso de uso de listagem de observações.
     * @returns Array de observações recuperadas do armazenamento.
     */
    public async execute() {
        // Delega a busca total para o repositório injetado.
        return await this.repository.findAll();
    }
}