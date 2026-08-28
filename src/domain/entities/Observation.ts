/**
 * ============================================================================
 * CAMADA DE DOMÍNIO (Domain Layer) - ENTIDADE (Entity)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Representa um conceito central do negócio (uma "Observação" no mundo real). 
 * Uma Entidade na Clean Architecture é um objeto de negócio que possui uma identidade 
 * única (neste caso, o `id`) e encapsula as regras de negócio mais gerais e críticas.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `src/domain/entities` porque o domínio é a camada mais interna e pura da 
 * arquitetura. Ela NÃO pode importar nada de frameworks (como React Native ou Expo), 
 * bancos de dados (como SQLite ou Firebase) ou da camada de UI. Essa pureza garante 
 * que a lógica de negócios possa ser reaproveitada em qualquer outra interface ou 
 * plataforma futura.
 * 
 * COMO É FEITO:
 * - Classe TypeScript comum (Plain Old JavaScript Object - POJO) contendo propriedades,
 *   construtor e métodos de validação.
 * - Utilização de modificadores de acesso do TypeScript (`public`, `private`, `readonly`).
 * - Validação interna auto-contida: o domínio é responsável por se manter consistente.
 */

import { Coordinates } from "../value-objects/Coordinates";

export class Observation {
    /**
     * Identificador único da observação.
     * `public`: Qualquer parte da aplicação pode ler este ID.
     * `readonly`: Após definido no construtor, nunca mais pode ser alterado,
     * garantindo a integridade referencial da entidade.
     */
    public readonly id: string;

    /**
     * Coordenadas geográficas (Latitude/Longitude) onde a observação foi tirada.
     * É tipado como o Value Object `Coordinates`, garantindo que a própria coordenada
     * já venha validada e correta por definição.
     */
    public readonly coordinates: Coordinates;

    /**
     * URI ou caminho físico da foto salva no dispositivo.
     * Não é `readonly` porque a foto pode ser atualizada/recortada posteriormente 
     * através de métodos específicos de domínio.
     */
    public photo: string;
    
    /**
     * O Construtor inicializa a entidade e obriga a execução de suas validações
     * antes de permitir que o objeto seja instanciado em memória.
     */
    constructor(id: string, coordinates: Coordinates, photo: string) {
        this.id = id;
        this.coordinates = coordinates;
        this.photo = photo;
        
        // Regra de Consistência Crítica: Uma entidade nunca deve existir em estado inválido.
        this.validate();
    }

    /**
     * Regra de Negócio Crítica (Validação):
     * Garante que o caminho da foto seja válido. No ecossistema móvel, fotos locais 
     * ou remotas devem conter um esquema de protocolo (ex: file://, ph://, https://).
     * Como é `private`, esta regra só pode ser acionada de dentro da própria classe.
     */
    private validate(): void {
        if (!this.photo || !this.photo.includes('://')) {
            throw new Error('Foto inválida');
        }
    }

    /**
     * Operação de Negócio (Atualizar Foto):
     * Permite a mutação controlada do estado da entidade, rodando novamente 
     * a validação para garantir a integridade do domínio após a alteração.
     */
    public updatePhoto(photo: string): void {
        this.photo = photo;
        this.validate();
    }
}

