import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';
import Pagina from './Pagina';
import Paginadois from './Pagina_dois';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.Visao}>
        <Text style={styles.text}>Meu primeiro aplicativo!</Text>
      </View>
      <Pagina/>
      <View style={styles.Visao}>
        <Paginadois/>
      </View>
      <Button title='Pressione' onPress={() => alert("Clicou aqui")}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    color: 'blue'
  },

  Visao: {
    borderWidth: 2,
    borderColor: 'red',
    borderRadius: 25,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
