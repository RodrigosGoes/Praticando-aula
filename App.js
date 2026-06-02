import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './components/HomeScreen';
import PerfilScreen from './components/PerfilScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName= 'Home'>
        <Stack.Screen name= "Home" component={HomeScreen}/>
        <Stack.Screen name= "Perfil" component={PerfilScreen}/>
      </Stack.Navigator>
    </NavigationContainer>
    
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

/*<View style={styles.container}>
      <View style={styles.Visao}>
        <Text style={styles.text}>Meu primeiro aplicativo!</Text>
      </View>
      <Pagina/>
      <View style={styles.Visao}>
        <Paginadois/>
      </View>
      <Button title='Pressione' onPress={() => alert("Clicou aqui")}/>
      <StatusBar style="auto" />
    </View>*/