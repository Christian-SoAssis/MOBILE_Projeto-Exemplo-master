/**
 * ============================================================================
 * CAMADA DE FÁBRICAS / COMPOSIÇÃO (Factories/Dependency Injection Container)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Funciona como um Container de Injeção de Dependências (DI) e Inversão de Controle (IoC).
 * É a "fábrica" central responsável por montar todo o quebra-cabeça da nossa arquitetura.
 * Ele cria instâncias das implementações da infraestrutura (ex: `InMemoryObservationRepository`) 
 * e as injeta nos construtores dos casos de uso (ex: `RegisterObservation`, `ListObservations`).
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica na pasta `src/fectorie` (fábricas). O Container de Injeção é a única parte do 
 * sistema (além de possíveis testes) que conhece tanto as interfaces abstratas do domínio 
 * quanto as implementações concretas da infraestrutura. Ele atua na camada mais externa para 
 * realizar a composição de objetos (Composition Root). Isso impede que a camada de UI (`app/`)
 * precise saber *como* criar um caso de uso ou com qual repositório ele deve trabalhar.
 * 
 * COMO É FEITO:
 * - Implementa o padrão de design **Singleton** para garantir que exista apenas um Container de 
 *   serviços em toda a aplicação.
 * - Expõe as instâncias montadas e prontas como atributos públicos e somente leitura (`public readonly`).
 * - Exporta uma constante `container` já instanciada para uso direto na interface do usuário (UI).
 */

import { InMemoryObservationRepository } from "../infra/inMemoryObservationRepository";
import { ListObservations } from "../usecases/ListObservations";
import { RegisterObservation } from "../usecases/RegisterObservation";

class Container {
    /**
     * Instância única do Container (Singleton).
     */
    private static instance: Container;

    /**
     * Serviços prontos para consumo na UI.
     */
    public readonly InMemoryObservationRepository: InMemoryObservationRepository;
    public readonly registerObservation: RegisterObservation;
    public readonly listObservations: ListObservations;

    /**
     * Construtor Privado:
     * Onde a mágica da montagem acontece:
     * 1. Recuperamos a instância única do repositório em memória.
     * 2. Instanciamos os casos de uso injetando o repositório como argumento.
     */
    private constructor() {
        // Passo 1: Inicializar a infraestrutura.
        this.InMemoryObservationRepository = InMemoryObservationRepository.getInstance();
        
        // Passo 2: Inicializar os casos de uso injetando suas dependências (Repositório).
        this.registerObservation = new RegisterObservation(this.InMemoryObservationRepository);
        this.listObservations = new ListObservations(this.InMemoryObservationRepository);
    }

    /**
     * Recupera ou cria a instância do Container.
     */
    public static getInstance(): Container {
        if (!this.instance) {
            this.instance = new Container();
        }
        return this.instance;
    }
}

/**
 * Exportamos a constante do container já inicializada (Composition Root).
 * Dessa forma, as telas podem importar diretamente `import { container } from '@/src/fectorie/container'`
 * e ter acesso imediato às ferramentas de negócio configuradas (ex: `container.listObservations.execute()`).
 * Se decidirmos trocar o banco para SQLite ou Firebase no futuro, alteraremos APENAS este arquivo Container,
 * sem que nenhuma tela ou regra de negócio precise ser reescrita.
 */
export const container = Container.getInstance();