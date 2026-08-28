/**
 * ============================================================================
 * CAMADA DE APRESENTAÇÃO (UI/Routing) - TELA DE MAPA (Maps Tab Screen)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Renderiza um mapa interativo nativo centralizado na geolocalização física atual do usuário,
 * exibindo um marcador azul que acompanha sua movimentação em tempo real.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `app/(drawer)/(tabs)/maps.tsx` como a segunda aba do painel de abas inferiores.
 * É um componente puramente visual pertencente à camada de visualização (UI) que consome
 * APIs de sensores nativos (GPS) e mapas nativos do sistema operacional.
 * 
 * COMO É FEITO:
 * - Utiliza a biblioteca `react-native-maps` (que carrega o Google Maps no Android 
 *   e o Apple Maps no iOS).
 * - Utiliza `expo-location` para requerer permissões de acesso ao GPS do aparelho
 *   e buscar as coordenadas geográficas de latitude e longitude atuais.
 * - Centraliza dinamicamente a câmera do mapa definindo a propriedade `initialRegion` 
 *   com o delta de visualização aproximado de zoom (0.01 graus).
 */

import React, { useState, useEffect } from 'react';
import MapView, { Region } from 'react-native-maps';
import { StyleSheet, View, Text, ActivityIndicator, Alert } from 'react-native';
import * as Location from 'expo-location';

export default function Maps() {
  // Estado local para armazenar a localização obtida pelo GPS.
  const [location, setLocation] = useState<Location.LocationObject | null>(null);

  /**
   * Coleta a localização na montagem da tela.
   * `useEffect` com array de dependências vazio `[]` garante execução única inicial.
   */
  useEffect(() => {
    async function getCurrentLocation(){
      // 1. Solicita acesso ao serviço de localização física (Foreground).
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Permissão negada", "Precisamos de acesso à sua localização para exibir o mapa.");
        return;
      }

      // 2. Busca as coordenadas físicas exatas do GPS e armazena no estado reativo.
      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    };
    getCurrentLocation();
  }, []);

  // Exibe um loader circular centralizado enquanto aguarda a resposta do sensor GPS.
  if (!location) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );  
  }

  return (
    <View style={styles.container}>
      {/* 
        MapView: Componente nativo de mapas.
        `showsUserLocation`: Exibe a bolinha azul indicadora da posição do usuário.
        `showsMyLocationButton`: Habilita o botão nativo para re-centralizar no usuário.
        `initialRegion`: Configura para qual coordenada a câmera deve apontar inicialmente.
      */}
      <MapView 
        style={styles.map} 
        showsUserLocation={true} 
        showsMyLocationButton={true}
        initialRegion={{
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
          latitudeDelta: 0.01, // Define o nível de zoom vertical do mapa
          longitudeDelta: 0.01, // Define o nível de zoom horizontal do mapa
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: '100%',
    height: '100%',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  }
});

