import React from "react";
import { Button, Text, View, StyleSheet} from "react-native";
import Paginadois from "./Pagina_dois";

function HomeScreen({navigation}){
    return(
        <View style={styles.container}>
            <Text>Tela Principal</Text>
            <Paginadois/>
            <Button
                title="Ir para a tela de Perfil"
                onPress={()=> navigation.navigate("Perfil")}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default HomeScreen;