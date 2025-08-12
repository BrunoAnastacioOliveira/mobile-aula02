import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, Button} from 'react-native';
 
export default function mordecai() {
  return (
    <ScrollView>
    <View style={styles.container}>
      <Text style={styles.texto}>Mordecai</Text>

      <Text style={styles.texto1}>Mordecai (Nascido em 1987) é um dos protagonistas principais em Apenas um Show, junto com o seu melhor amigo Rigby. Ele é um jovem gaio azul de 23 anos, é o melhor amigo de Rigby. A sua voz é fornecida em inglês pelo próprio criador da série, J.G. Quintel, e em português por Sérgio Stern.</Text>
 
    <Image 
      source={require('../image/mordecai.png')} 
      style={styles.hello}
        />
    <Button title="World!" />
    </View>
    </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A7A7D6',
    alignItems: 'center',
    justifyContent: 'center',
    height: 700
  },
 
  texto: {
    fontFamily: 'Inter-Black',
    fontSize: 35,
    color: '#2B42BD',
  },

  texto1: {
    fontweight: 'bold',
     fontFamily: 'Inter-Black',
    fontSize: 20,
    color: '#E6DDD5',
  },
 
  hello: {
    marginBottom: 15,
    marginTop: 15,
    height: 100,
    width: 90,
  },
 

 
});