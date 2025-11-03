import {StatusBar} from 'expo-status-bar';
import{StyleSheer, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';

export default function App() {
    const [objetos, setarObjetos] = useState([{
        nomes:['Brinquedos','Roupas','Moveis'],
        estoque:['48','67','9']
    }])
    const [quantidadeEstoqueBrinquedos,setQuantidadeEstoqueBrinquedos] = useState(0);
    const [quantidadeEstoqueRoupas,setQuantidadeEstoqueRoupas] = useState(1);
    const [quantidadeEstoqueMoveis,setQuantidadeEstoqueMoveis] = useState(2);
    
    var qtdbrinquedoAtual = 0;
    var qtdroupaAtual = 0;
    var qtdmovelAtual = 0;

    for(let i = 0; i<objetos[0].valores.lenght;i++){
        qtdbrinquedoAtual+=objetos[0].valores[i];
    }
    for(let i = 0; i<objetos[0].valores.lenght;i++){
        qtdroupaAtual+=objetos[0].valores[i];
    }
    for(let i = 0; i<objetos[0].valores.lenght;i++){
        qtdmovelAtual+=objetos[0].valores[i];
    }
    return (
        <SafeAreaView style={StyleSheer.conteiner}>
            <View>
                <Text style={{fontSize:35,color:'black'}}>Bem-Vindo</Text>
            </View>
            <View style={{flex:1}}>
                <Text style={{fontSize:25,color:'black'}}>Estoque total</Text>
            </View>
            <View style={{borderBottomcolor:'white',borderBottomwidth:1}}>
                <Text>Brinquedos: 48</Text>
            </View>
        </SafeAreaView>
    )
            objetos[0].map(function(e,val)){
                return(
                     <View style={{borderBottomcolor:'white',borderBottomwidth:1}}>
                <Text>Roupas: {e}</Text>
                </View>
            )
    const styles = StyleSheet.create({
        container: {
            padding:35,
            backgroundColor:'#01d9c5',
            height:300
        }
    })
}