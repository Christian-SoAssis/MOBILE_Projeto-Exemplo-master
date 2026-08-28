/**
 * ============================================================================
 * CAMADA DE APRESENTAÇÃO (UI/Routing) - TELA DE LOGIN (Entry Screen)
 * ============================================================================
 * 
 * PARA QUE SERVE (Responsabilidade):
 * Funciona como a tela inicial do aplicativo (Login Screen). Responsável por capturar 
 * as credenciais de login do usuário (email/senha) e direcioná-lo para a área restrita
 * e autenticada do sistema.
 * 
 * POR QUE ESTÁ AQUI (Posicionamento Arquitetural):
 * Fica na raiz da pasta `app/` (`app/index.tsx`) porque, por padrão, o Expo Router 
 * interpreta arquivos denominados `index` como a página "inicial" ou "Home" daquela subpasta. 
 * Sendo o arquivo `index.tsx` na raiz absoluta de `app/`, ele será a primeira tela 
 * carregada quando o usuário abrir o aplicativo.
 * 
 * COMO É FEITO:
 * - Uso do `SafeAreaView` da biblioteca `react-native-safe-area-context` para garantir 
 *   que o layout não fique coberto por "notches" (câmeras de tela) ou barras físicas dos celulares.
 * - Controle de estados locais com o hook `useState` do React para monitorar email e senha.
 * - Utilização de ícones vetoriais com a biblioteca `@expo/vector-icons/Ionicons`.
 * - Navegação via `router.replace` do `expo-router` para limpar a pilha de navegação anterior.
 */

import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'
import { useState } from 'react'
import { router } from 'expo-router'

export default function LoginScreen() {
  // States Locais: Guardam os valores digitados de forma dinâmica em memória.
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('') 
  
  /**
   * Executa o fluxo de Login.
   * Em produção, isso chamaria um Caso de Uso de Autenticação via API.
   * `router.replace` é usado aqui de forma estratégica: ele substitui a tela atual (index)
   * na pilha de telas pela nova rota, de forma que se o usuário apertar o botão físico "Voltar" 
   * no Android, ele não retornará à tela de login (que agora está fora da pilha).
   */
  const handleLogin = () => {
    router.replace('./(drawer)/(tabs)/')
  }

  return (
    // SafeAreaView evita que o conteúdo invada a área da barra de status ou botão Home do iPhone.
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* Card do Formulário de Login */}
        <View style={styles.card}>
          
          {/* Logo do App */}
          <View style={styles.logoContainer}>
            <View style={styles.logo}>
              <Ionicons name="leaf" size={32} color={'white'} />
            </View>
          </View>
          
          {/* Cabeçalho de Texto */}
          <Text style={styles.title}>AppTest</Text>
          <Text style={styles.subTitle}>Um app bem legal</Text>
          
          {/* Campo de Input: Email */}
          <Text style={styles.label}>Email</Text>
          <View style={styles.inputContainer}>
            <Ionicons name='mail-outline' size={24} color='#666' style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder='seu@email.com'
              placeholderTextColor="#999"
              keyboardType='email-address'
              autoCapitalize='none'
              value={email}
              onChangeText={setEmail}
            />
          </View>
          
          {/* Campo de Input: Senha */}
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name='lock-closed-outline' size={24} color='#666' style={styles.inputIcon} />
            <TextInput
              style={styles.input}
              placeholder='******'
              placeholderTextColor="#999"
              autoCapitalize='none'
              secureTextEntry={true}
              value={password}
              onChangeText={setPassword}
            />
          </View>
          
          {/* Botão de Entrar */}
          <TouchableOpacity onPress={handleLogin} style={styles.button}>
            <Text style={styles.buttonText}>Entrar</Text>
          </TouchableOpacity>
          
        </View>
      </View>
    </SafeAreaView>
  )
}

/**
 * Estilos Locais (CSS-in-JS):
 * Criados com `StyleSheet.create` que compila os estilos nativamente, otimizando performance.
 */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9ff',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  card: {
    backgroundColor: '#ffffff',
    width: '100%',
    borderRadius: 24,
    padding: 32,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5, // Sombra específica para Android
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    color: '#1a1a1a',
    marginBottom: 8,
  },
  subTitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 54,
    backgroundColor: '#fafafa',
    marginBottom: 16,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    height: '100%',
  },
  button: {
    backgroundColor: '#000',
    borderRadius: 12,
    height: 54,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  }
})

