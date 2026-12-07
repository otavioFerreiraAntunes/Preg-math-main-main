import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

// Componente principal do aplicativo mobile.
export default function App() {
  return (
    // Mantém o conteúdo dentro da área segura da tela.
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      {/* Exibe a versão web do Preg Math dentro do aplicativo. */}
      <WebView
        source={{ uri: 'https://preg-math-main-main.onrender.com' }}
        style={{ flex: 1 }}
        // Desativa os controles de zoom da WebView.
        scalesPageToFit={false}
        setBuiltInZoomControls={false}
        setDisplayZoomControls={false}
        // Permite avançar e voltar por gestos na navegação.
        allowsBackForwardNavigationGestures
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Faz o conteúdo ocupar toda a tela.
  container: {
    flex: 1,
  },
});
