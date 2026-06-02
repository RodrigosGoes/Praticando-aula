import React from "react";
import { Button, Text, View, StyleSheet} from "react-native";
import Pagina from "./Pagina";

function PerfilScreen(){
    return(
        <View style={styles.container}>
            <Text>Perfil Screen</Text>
            <Text>Seja bem-vindo</Text>
            <Pagina/>
            <Button
                title="Ir para a tela Home"
                onPress={()=> navigation.navigate("Home")}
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

export default PerfilScreen;
