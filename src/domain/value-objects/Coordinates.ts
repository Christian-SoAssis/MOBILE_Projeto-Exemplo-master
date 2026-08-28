/**
 * ============================================================================
 * CAMADA DE DOMÍNIO (Domain Layer) - OBJETO DE VALOR (Value Object)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Representa um "Objeto de Valor" (Value Object). Na Clean Architecture e no DDD (Domain-Driven Design),
 * um Value Object é um objeto que não possui uma identidade própria (diferente de uma Entidade, que
 * tem um ID). Ele é definido inteiramente pela combinação de seus valores internos (neste caso,
 * latitude e longitude). Se dois objetos Coordinates tiverem a mesma latitude e longitude, eles
 * são considerados idênticos.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica na pasta `src/domain/value-objects` porque faz parte do Domínio do negócio. As regras de
 * o que constitui uma coordenada geográfica válida na Terra são regras de negócios universais. Colocar
 * essas regras aqui garante que nenhuma outra parte do app (telas, repositórios, serviços) possa
 * criar ou manipular coordenadas inválidas.
 * 
 * COMO É FEITO:
 * - Classe TypeScript imutável.
 * - Utilização do "Parameter Properties" do TypeScript no construtor (`public readonly`), que
 *   automaticamente declara e inicializa as variáveis da classe.
 * - Validação obrigatória na instanciação: se os parâmetros forem inválidos, o objeto sequer é criado.
 */

export class Coordinates {
    /**
     * O Construtor do Value Object utiliza um recurso do TypeScript que declara e inicializa
     * as propriedades de forma compacta.
     * `public readonly`: garante imutabilidade. Uma coordenada criada nunca pode ser modificada, 
     * evitando efeitos colaterais indesejados. Para mudar de coordenadas, deve-se instanciar outro objeto.
     */
    constructor (
        public readonly latitude: number,
        public readonly longitude: number
    ) {
        // Validação obrigatória na criação: o objeto nasce consistente ou não nasce.
        this.validate();
    }

    /**
     * Validação interna das Coordenadas:
     * Verifica os limites geométricos da esfera terrestre:
     * - Latitude deve estar entre -90 e 90 graus (dos polos Sul ao Norte).
     * - Longitude deve estar entre -180 e 180 graus (de Leste a Oeste com base no meridiano).
     */
    private validate(): void {
        if (this.latitude < -90 || this.latitude > 90) {
            throw new Error('Latitude inválida');
        }
        if (this.longitude < -180 || this.longitude > 180) {
            throw new Error('Longitude inválida');
        }
    }
}