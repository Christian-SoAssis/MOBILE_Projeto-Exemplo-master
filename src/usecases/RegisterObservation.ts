/**
 * ============================================================================
 * CAMADA DE CASOS DE USO (Usecase Layer) - REGISTRAR OBSERVAÇÃO
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Contém a lógica e as regras de aplicação específicas de um fluxo de trabalho.
 * Neste caso, rege os passos exatos necessários para "Registrar uma Observação":
 * 1. Receber os dados brutos da tela.
 * 2. Instanciar os objetos de domínio (Coordinates e Observation).
 * 3. Chamar o repositório para salvar a entidade persistente.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `src/usecases` porque representa uma ação que o usuário pode tomar no app. 
 * Esta camada fica logo acima do Domínio. Ela pode importar classes de domínio 
 * (Entidades, Repositórios), mas não conhece banco de dados real ou telas. Ela depende
 * apenas do contrato (`ObservationRepository`) e não de sua implementação física.
 * 
 * COMO É FEITO:
 * - Classe TypeScript que expõe um método público `execute`.
 * - Injeção de dependência pelo construtor (`private readonly repository`).
 * - Declaração de um DTO (Data Transfer Object) para validar e tipar a entrada de dados.
 */

import * as Crypto from "expo-crypto";
import { Observation } from "../domain/entities/Observation";
import { ObservationRepository } from "../domain/repositories/ObservationRepository";
import { Coordinates } from "../domain/value-objects/Coordinates";

/**
 * Data Transfer Object (DTO):
 * Um padrão de design que define o formato exato dos dados brutos que chegam do mundo externo
 * (da tela do celular, do formulário, etc.) para o caso de uso. Não possui lógica alguma,
 * apenas tipos básicos do TypeScript.
 */
export interface RegisterObservationDTO {
    latitude: number;
    longitude: number;
    photo: string;
}

export class RegisterObservation {
    /**
     * Injeção de Dependência (Inversion of Control):
     * O caso de uso não cria o repositório (`new InMemoryObservationRepository`).
     * Ele apenas declara que precisa de um objeto que respeite o contrato `ObservationRepository`.
     * Isso desacopla totalmente a lógica de negócio do banco de dados real, tornando o código
     * muito fácil de testar (podemos injetar um repositório mock nos testes unitários).
     */
    constructor(private readonly repository: ObservationRepository) {}

    /**
     * Executa o caso de uso.
     * @param input Dados que atendem ao formato definido pelo DTO.
     * @returns A entidade Observation recém-criada e persistida.
     */
    public async execute(input: RegisterObservationDTO) {
        // 1. Cria o objeto de valor `Coordinates`. Se latitude/longitude forem inválidas,
        // o Coordinates lançará um erro aqui e interromperá a operação imediatamente.
        const coordinates = new Coordinates(input.latitude, input.longitude);

        // 2. Instancia a Entidade `Observation`.
        // Usamos `Crypto.randomUUID()` do Expo para gerar um ID único nativo do dispositivo de forma segura.
        const observation = new Observation(
            Crypto.randomUUID(), 
            coordinates, 
            input.photo
        );

        // 3. Salva a nova observação no banco através da abstração do repositório.
        await this.repository.save(observation);

        // Retorna a entidade criada caso a camada de UI precise consumi-la ou exibi-la.
        return observation;
    }
}