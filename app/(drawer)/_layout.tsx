/**
 * ============================================================================
 * CAMADA DE APRESENTAÇÃO (UI/Routing) - LAYOUT DRAWER (Drawer Navigation Layout)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Configura o menu de navegação lateral (Drawer). Ele gerencia a transição de telas 
 * que são acessíveis por meio de um gesto de arrastar a partir do canto da tela ou 
 * clicando no ícone de "hambúrguer" (menu) no cabeçalho.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `app/(drawer)/_layout.tsx` porque gerencia o grupo de rotas da pasta `(drawer)`.
 * A nomenclatura entre parênteses `(drawer)` é uma convenção do Expo Router chamada de
 * "Grupos de Rotas" (Route Groups). Isso permite organizar logicamente a estrutura de pastas 
 * do projeto sob um mesmo layout comum (o Drawer), sem que o nome `(drawer)` apareça na URL/caminho
 * de navegação do aplicativo.
 * 
 * COMO É FEITO:
 * - Importa o componente `Drawer` de `expo-router/drawer`.
 * - Declara as telas filhas via `<Drawer.Screen>` associando o `name` ao nome das subpastas
 *   ou arquivos correspondentes (`(tabs)` e `hellopage`).
 */

import { Drawer } from 'expo-router/drawer'

export default function DrawerLayout() {
  return (
    // Componente principal do Menu Lateral.
    <Drawer
      screenOptions={{
        // Configurações comuns a todas as telas do Drawer poderiam ser inseridas aqui
      }}
    >
      {/* 
        Aba de Painel Principal:
        Associa o nome `(tabs)` para englobar todo o layout de abas inferiores (Tabs)
        como um destino dentro do Drawer.
      */}
      <Drawer.Screen
        name='(tabs)'
        options={{
          drawerLabel: 'Painel', // Texto exibido no item do menu lateral
          title: 'Painel'        // Título exibido no cabeçalho (Header) da tela
        }}
      />
      
      {/* 
        Tela de Olá (hellopage):
        Aponta diretamente para o arquivo `hellopage.tsx` localizado nesta mesma pasta.
      */}
      <Drawer.Screen
        name='hellopage'
        options={{
          drawerLabel: 'Hello',
          title: 'Hello'
        }}
      />
    </Drawer>
  )
}

