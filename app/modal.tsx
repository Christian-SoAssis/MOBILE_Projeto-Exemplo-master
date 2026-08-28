/**
 * ============================================================================
 * CAMADA DE APRESENTAÇÃO (UI/Routing) - TELA DE MODAL (Modal Screen)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Renderiza uma tela no formato de diálogo ou modal flutuante. Geralmente usada para
 * fluxos rápidos de informação, configurações temporárias ou formulários rápidos.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica na raiz de `app/` (`app/modal.tsx`) e é declarada no layout principal (`app/_layout.tsx`)
 * com a propriedade `presentation: 'modal'`. Isso instrui o mecanismo de navegação nativo do
 * iOS e do Android a deslizar a tela de baixo para cima como um cartão flutuante em vez de
 * empilhar lateralmente.
 * 
 * COMO É FEITO:
 * - Componente funcional React comum.
 * - Utilização do componente `<Link>` do `expo-router` com a propriedade `dismissTo`. A flag 
 *   `dismissTo` faz com que o modal seja fechado e o usuário retorne à tela anterior de forma limpa.
 */

import { Link } from 'expo-router';
import { StyleSheet, View, Text } from 'react-native';

export default function ModalScreen() {
  return (
    <View style={styles.container}>
      <Text>This is a modal</Text>
      
      {/* 
        O componente Link permite navegação declarativa.
        `href="./"` aponta para a rota raiz (Login/Index).
        `dismissTo` garante que a navegação feche o modal (dismiss) no iOS/Android.
      */}
      <Link href="./" dismissTo style={styles.link}>
        <Text style={styles.textLink}>Go to home screen</Text>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
  textLink: {
    color: '#0000ff',
    textDecorationLine: 'underline',
  }
});

