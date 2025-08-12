import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity , ScrollView, Button} from 'react-native';
 
export default function rigby() {
  return (
    <ScrollView>
    <View style={styles.container}>
      <Text style={styles.texto}>Rigby</Text>


      <Text style={styles.texto1}>Rigby é um personagem fictício e um dos protagonistas de Regular Show. Ele é um guaxinim, que tem 23 anos, é excêntrico, imaturo e preguiçoso, é o melhor amigo de Mordecai. Ele fez sua estréia no episódio piloto original a trabalhar como zelador no parque</Text>

 
    <Image 
      source={require('../image/rigby.png')} 
      style={styles.hello}
        />
    <Button title="Hello" />
    </View>
    </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#5E554B',
    alignItems: 'center',
    justifyContent: 'center',
    height: 700
  },
 
  texto: {
     fontFamily: 'Inter-Black',
    fontSize: 35,
    color: '#572D01',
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