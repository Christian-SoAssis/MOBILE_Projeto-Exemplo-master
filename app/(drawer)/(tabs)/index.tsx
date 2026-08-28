/**
 * ============================================================================
 * CAMADA DE APRESENTAÇÃO (UI/Routing) - TELA DE CÂMERA (Camera Tab Screen)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Permite ao usuário tirar fotos através da câmera do dispositivo, capturar automaticamente
 * a coordenada GPS do momento em que a foto foi tirada e registrar essa "Observação" no banco.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica em `app/(drawer)/(tabs)/index.tsx` porque é a página principal (rota default) do nosso
 * painel de abas inferiores. Sendo a interface do usuário, ela consome diretamente o Container
 * de Injeção de Dependências (`container`) para acionar o caso de uso `registerObservation`,
 * respeitando o isolamento entre a UI e a lógica de negócios da aplicação.
 * 
 * COMO É FEITO:
 * - Utiliza `expo-camera` para exibir o preview da câmera física e capturar a imagem.
 * - Utiliza `expo-location` para requisitar autorização de GPS e obter a geolocalização exata.
 * - Gerencia estados do React (`useState`) para alternar a câmera (frente/trás), guardar a URI
 *   temporária da foto capturada e a localização geográfica.
 * - Usa `useRef` para obter a referência direta do componente de câmera e chamar sua API assíncrona.
 */

import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import * as Location from 'expo-location';
import { useEffect, useRef, useState } from 'react';
import { Alert, Button, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { container } from "@/src/fectorie/container";

export default function Camera() {
  // Guarda as coordenadas geográficas coletadas do sensor GPS do celular.
  const [location, setLocation] = useState<Location.LocationObject | null>(null);
  
  // Define se o app usará a câmera traseira ('back') ou frontal ('front').
  const [facing, setFacing] = useState<CameraType>('back');
  
  // Hook do Expo Camera para gerenciar a autorização de uso do hardware de câmera.
  const [permission, requestPermission] = useCameraPermissions();
  
  // Referência do elemento React que permite acionar funções na câmera (ex: bater foto).
  const cameraRef = useRef<CameraView>(null);
  
  // Guarda a URI (caminho local do arquivo temporário) da foto que foi batida.
  const [uri, setUri] = useState<string | null>(null);

  /**
   * Coleta a geolocalização do usuário no momento em que a tela abre.
   * `useEffect` com array de dependências vazio `[]` garante que esta rotina execute
   * apenas uma vez quando a tela é montada.
   */
  useEffect(()=>{
    async function getCurrentLocation() {
      // 1. Solicita a permissão do GPS em primeiro plano (Foreground).
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Permissão negada", "Precisamos de acesso à sua localização para salvar a observação.");
        return;
      }

      // 2. Coleta a localização física atual do dispositivo e a atualiza no estado local.
      let location = await Location.getCurrentPositionAsync({});
      setLocation(location);
    }
    getCurrentLocation();
  },[])
  
  // Se o estado de permissão da câmera ainda estiver carregando, exibe uma View vazia (ou tela de loading).
  if (!permission) {
    return <View />
  }
  
  // Se o usuário negou o acesso à câmera física, renderiza um botão solicitando permissão.
  if (!permission.granted) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.textNegative}>Permissão da câmera negada</Text>
        <Button title="Conceder permissão" onPress={requestPermission} />
      </View>
    )
  } 

  /**
   * Salva a foto batida acionando o Caso de Uso correspondente no domínio.
   */
  async function savePhoto() {
    // Validação defensiva na interface antes de acionar a lógica de domínio.
    if (!uri) {
      Alert.alert("Erro", "Nenhuma foto tirada.");
      return;
    }
    if (!location) {
      Alert.alert("Aguarde", "Obtendo sinal de GPS...");
      return;
    }

    try {
      // Executa o caso de uso diretamente através da nossa fábrica de injeção (container).
      // Isso mantém a tela isolada de detalhes como geração de UUID ou gravação no banco.
      await container.registerObservation.execute({
        photo: String(uri),
        latitude: Number(location.coords.latitude),
        longitude: Number(location.coords.longitude),
      });

      // Reseta o estado local limpando a prévia da foto para o usuário poder tirar outra.
      setUri(null);
      Alert.alert("Sucesso", "Foto salva com sucesso!");
    } catch (error: any) {
      Alert.alert("Erro de Validação", error.message);
    }
  }

  /**
   * Altera a orientação da câmera física entre frontal e traseira.
   */
  function toggleCameraFacing() {
    setFacing(current => current === 'back' ? 'front' : 'back');
  }

  /**
   * Dispara o obturador da câmera para registrar uma foto.
   */
  async function takePicture() {
    if (cameraRef.current) {
      // Captura a foto de forma assíncrona. Retorna um objeto contendo a URI local.
      const foto = await cameraRef.current.takePictureAsync();
      if (foto && foto.uri) {
        setUri(foto.uri);
      }
    }
  }

  /**
   * Renderiza a visualização prévia da foto tirada com botões para Salvar ou Cancelar.
   */
  function mostrarFoto(){
    if (uri) {
      return (
        <>
          {/* Exibe a imagem temporária salva no disco local */}
          <Image source={{ uri }} style={{ flex: 1 }}/>
          
          <View style={styles.buttonFlip}>
            <TouchableOpacity style={styles.button} onPress={savePhoto}>
              <Text style={styles.text}>Salvar</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.buttonCapture}>
            <TouchableOpacity style={styles.button} onPress={() => setUri(null)}>
              <Text style={styles.text}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </>
      )
    }
  }

  /**
   * Renderiza o visor da câmera em tempo real com botões de Virar Câmera e Capturar.
   */
  function viewCamera(){
    return (
      <>
        {/* Componente nativo do Expo para exibição do preview do sensor da câmera */}
        <CameraView style={styles.camera} facing={facing} ref={cameraRef} />
        
        <View style={styles.buttonFlip}>
          <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
            <Text style={styles.text}>Virar Câmera</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.buttonCapture}>
          <TouchableOpacity style={styles.button} onPress={takePicture}>
            <Text style={styles.text}>Capturar</Text>
          </TouchableOpacity>
        </View>
      </>
    )
  }

  return (
    <View style={styles.camera}>
      {/* Exibe condicionalmente a tela de confirmação da foto ou o visor ativo da câmera */}
      {uri ? mostrarFoto() : viewCamera()}
    </View>
  );
}

const styles = StyleSheet.create({
  camera: {
    flex: 1,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  textNegative: {
    fontSize: 16,
    color: '#666',
    marginBottom: 16,
    textAlign: 'center',
  },
  buttonFlip: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 15,
    borderRadius: 10,
  },
  buttonCapture: {
    position: 'absolute',
    bottom: 30,
    left: 30,
    backgroundColor: 'rgba(0,0,0,0.5)',
    padding: 15,
    borderRadius: 10,
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 18,
    color: 'white',
    fontWeight: 'bold',
  },
});