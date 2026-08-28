/**
 * ============================================================================
 * CAMADA DE APRESENTAÇÃO (UI/Routing) - TELA INTERNA (Nested Drawer Screen)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Exibe uma tela simples com a mensagem "Hello World!". Serve como exemplo prático de 
 * tela que está registrada e é acessível através do menu lateral do Drawer.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `app/(drawer)/hellopage.tsx` porque é uma tela que faz parte do grupo do 
 * Drawer. Por estar nessa pasta, o layout `_layout.tsx` do Drawer consegue localizá-la
 * pelo nome `hellopage` e incorporá-la na lista de opções do menu lateral automaticamente.
 * 
 * COMO É FEITO:
 * - Componente React Native padrão.
 * - Flexbox layout para centralização completa do texto em tela.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Hello() {
  return (
    // Container flex para centralizar o texto vertical e horizontalmente.
    <View style={styles.container}>
      <Text style={styles.text}>Hello World!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
  },
});

