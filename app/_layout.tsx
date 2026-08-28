/**
 * ============================================================================
 * CAMADA DE APRESENTAÇÃO (UI/Routing) - LAYOUT ROOT (Root Layout)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Funciona como o ponto de entrada de renderização e roteamento do aplicativo (Root Layout).
 * Ele define o tipo de fluxo de navegação básico na raiz do app (neste caso, um fluxo de 
 * "Pilha" - Stack) e envolve todos os componentes subordinados com as configurações globais,
 * como a barra de status do celular e as animações de transição.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica na raiz de `app/` (`app/_layout.tsx`) porque o Expo Router adota o padrão de Roteamento 
 * Baseado em Arquivos (File-system Routing). Qualquer arquivo com prefixo `_layout` aplica suas
 * configurações e elementos visuais de forma aninhada (Nested) a todas as subpastas e telas irmãs.
 * 
 * COMO É FEITO:
 * - Uso do componente `<Stack>` do `expo-router` para empilhar telas (`index`, `(drawer)`, `modal`).
 * - Configuração do objeto `unstable_settings` que força o roteador a resolver um caminho de volta 
 *   padrão (ex: ao fechar uma tela, a âncora padrão será o menu drawer).
 * - Uso do `<StatusBar>` do `expo-status-bar` para adaptar a cor dos ícones de status da tela 
 *   (bateria, wifi, hora) de acordo com o tema.
 */

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated'; // Importação obrigatória para dar suporte a gestos e animações fluidas da biblioteca Reanimated

/**
 * Definições especiais do Expo Router.
 * `unstable_settings` é usado para predefinir o comportamento de carregamento profundo (deep linking) 
 * ou restauração de rotas de forma a ancorar o fluxo no grupo de rotas do Drawer.
 */
export const unstable_settings = {
  anchor: '(drawer)',
};

export default function RootLayout() {
  return (
    <>
      {/* 
        O componente Stack gerencia uma pilha de telas.
        `screenOptions={{ headerShown: false }}` oculta o cabeçalho padrão de navegação global,
        pois as telas ou layouts internos (como o Drawer) desenharão seus próprios cabeçalhos personalizados.
      */}
      <Stack screenOptions={{headerShown: false}}>
        {/* Tela de Login (Index): Entrada inicial do aplicativo */}
        <Stack.Screen name="index" />
        
        {/* Grupo de navegação Drawer (Menu lateral oculto) */}
        <Stack.Screen name="(drawer)" />
        
        {/* 
          Tela de modal flutuante.
          `presentation: 'modal'` configura o iOS/Android para deslizar a tela de baixo para cima,
          sobrepondo a tela atual, em vez de deslizar lateralmente.
        */}
        <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
      </Stack>
      
      {/* 
        StatusBar: Componente que controla a barra de status no topo do aparelho do usuário.
        `style="auto"` faz o sistema escolher cores claras ou escuras automaticamente de acordo com o tema do aparelho.
      */}
      <StatusBar style="auto" />
    </>
  );
}

