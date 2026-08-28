/**
 * ============================================================================
 * CAMADA DE APRESENTAÇÃO (UI/Routing) - TELA DE LISTAGEM (List Tab Screen)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Exibe a lista completa de observações fotográficas com suas coordenadas geográficas 
 * correspondentes. É a tela responsável pela leitura histórica dos dados locais.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `app/(drawer)/(tabs)/list.tsx` como a terceira aba do painel de abas inferiores.
 * Sendo uma view de visualização, ela se conecta ao caso de uso `listObservations` através do
 * `container` de injeção, obtendo a coleção de entidades e renderizando-as de forma reativa.
 * 
 * COMO É FEITO:
 * - Utiliza o hook `useFocusEffect` do `expo-router` em conjunto com o `useCallback` do React 
 *   para disparar a consulta ao banco sempre que o usuário alternar para esta aba (garantindo 
 *   que fotos recém-tiradas apareçam imediatamente na lista).
 * - Utiliza o componente `<FlatList>` do React Native para renderização de alta performance
 *   e rolagem otimizada de elementos visuais complexos (imagens, textos).
 * - Implementa controle de estado de carregamento (`loading`) com o `<ActivityIndicator>` (bolinha giratória).
 * - Evita memory leaks (vazamento de memória) controlando a flag `active` na limpeza do hook.
 */

import { useCallback, useState } from "react";
import { useFocusEffect } from "expo-router";
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from "react-native";
import { Observation } from "@/src/domain/entities/Observation";
import { container } from "@/src/fectorie/container";

export default function List() {
  // Estado local para armazenar a lista de observações retornada pelo domínio.
  const [list, setList] = useState<Observation[]>([]);
  
  // Estado local para gerenciar a exibição do indicador visual de carregamento.
  const [loading, setLoading] = useState(true);

  /**
   * useFocusEffect:
   * Hook do Expo Router que executa o callback fornecido toda vez que a tela ganha foco.
   * O `useCallback` do React memoriza a função para evitar recriações desnecessárias.
   */
  useFocusEffect(
    useCallback(() => {
      let active = true; // Flag para garantir que o estado local só seja atualizado se a tela ainda estiver ativa (evita warning de vazamento de memória).
      setLoading(true);

      // Dispara o caso de uso `listObservations` que retorna uma Promise contendo o array do banco.
      container.listObservations.execute()
        .then((res) => {
          if (active) {
            setList(res);
          }
        })
        .finally(() => {
          if (active) {
            setLoading(false);
          }
        });

      // Função de Cleanup: Executada se o usuário sair desta aba antes da promise terminar.
      return () => {
        active = false;
      }
    }, [])
  );

  /**
   * Renderizador de Itens (renderItem):
   * Desenha o design visual (card) de cada observação na lista.
   */
  const renderItem = ({ item }: { item: Observation }) => {
    return (
      <View style={styles.card}>
        {/* Renderiza a foto a partir do URI local ou remoto */}
        <Image source={{ uri: item.photo }} resizeMode="cover" style={styles.image}/>
        
        {/* Informações geográficas formatadas */}
        <View style={styles.info}>
          <Text style={styles.text}>
            <Text style={{ fontWeight: 'bold' }}>Latitude: </Text>
            {/* toFixed(4) formata a dízima periódica para apenas 4 casas decimais na visualização */}
            {item.coordinates.latitude.toFixed(4)}
          </Text>
          <Text style={styles.text}>
            <Text style={{ fontWeight: 'bold' }}>Longitude: </Text>
            {item.coordinates.longitude.toFixed(4)}
          </Text>
        </View>
      </View>
    )
  }

  return (
    <View style={styles.container}>
      {/* Renderização Condicional: Se estiver carregando, mostra o spinner, senão exibe a lista de cards */}
      {loading ? (
        <View style={styles.loader}>
          <ActivityIndicator size="large" color="#000" />
        </View>
      ) : (
        <FlatList
          data={list}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    padding: 16,
    gap: 16,
  },
  card: {
    flexDirection: 'column',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    gap: 12,
  },
  image: {
    width: '100%',
    height: 300,
    borderRadius: 8,
    backgroundColor: '#e0e0e0',
  },
  info: {
    width: '100%',
    gap: 8
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  text: {
    fontSize: 14,
    color: '#666',
  },
});