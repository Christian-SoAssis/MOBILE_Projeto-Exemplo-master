/**
 * ============================================================================
 * CAMADA DE APRESENTAÇÃO (UI/Routing) - LAYOUT TABS (Tabs Navigation Layout)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Configura o menu de navegação por abas inferiores (Tabs). É o layout principal do Painel
 * que permite alternar rapidamente entre a Câmera, o Mapa de visualização e a Lista de fotos.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `app/(drawer)/(tabs)/_layout.tsx` porque é um layout aninhado (Nested Layout). 
 * O grupo `(tabs)` está dentro do grupo `(drawer)`. Isso significa que quando o usuário estiver
 * nas telas de abas inferiores, o menu lateral (Drawer) continuará acessível por gestos. 
 * O nome da pasta entre parênteses garante que a URL do navegador ou rotas do app não contenham
 * o termo `/(tabs)/` nas navegações.
 * 
 * COMO É FEITO:
 * - Importa o componente `Tabs` do `expo-router`.
 * - Desliga os cabeçalhos das telas individuais via `headerShown: false` (o Drawer já cuida disso).
 * - Utiliza ícones vetoriais da biblioteca `@expo/vector-icons` para estilizar cada aba.
 */

import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons'
import React from 'react';

export default function TabLayout() {
  return (
    // Componente que renderiza a barra de abas no rodapé do aplicativo.
    <Tabs
      screenOptions={{
        headerShown: false, // Desativa o header próprio da aba, evitando cabeçalhos duplicados com o Drawer
      }}>
      
      {/* 
        Aba da Câmera (index):
        Carrega o arquivo `index.tsx` desta pasta. Define o ícone de câmera fotográfica.
      */}
      <Tabs.Screen
        name="index"
        options={{
          title: 'Camera',
          tabBarIcon: () => <Ionicons name="camera-outline" size={24} color={"black"}/>,
        }}
      />
      
      {/* 
        Aba do Mapa (maps):
        Carrega o arquivo `maps.tsx` desta pasta. Define o ícone de mapa geográfico.
      */}
      <Tabs.Screen
        name="maps"
        options={{
          title: 'Maps',
          tabBarIcon: () => <Ionicons name="map-outline" size={24} color={"black"}/>,
        }}
      />
      
      {/* 
        Aba da Lista (list):
        Carrega o arquivo `list.tsx` desta pasta. Define o ícone de listagem.
      */}
      <Tabs.Screen
        name="list"
        options={{
          title: 'Lista',
          tabBarIcon: () => <Ionicons name="list-outline" size={24} color={"black"}/>,
        }}
      />
    </Tabs>
  );
}

