import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Video } from 'expo-av';

export default function InicioScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      
      <Video
        source={require('../../assets/fondo.mp4')}
        style={styles.video}
        resizeMode="cover"
        shouldPlay
        isLooping
        isMuted
      />

      
      <View style={styles.overlay}>

        <View style={styles.top}>
          <Text style={styles.titulo}>Carrito Seguidor de Línea</Text>
          <Text style={styles.equipo}>Codigo Cerrado</Text>
        </View>

        <Image
          source={require('../../assets/Carro.jpeg')}
          style={styles.imagen}
        />

        <TouchableOpacity
          style={styles.boton}
          onPress={() => navigation.navigate('Pantallas')}
        >
          <Text style={styles.textoBoton}>Ver Pantallas</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  video: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between', // separa arriba, centro y abajo
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 40
  },
  top: {
    alignItems: 'center'
  },
  titulo: {
    color: '#8f62d8',
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  equipo: {
    color: 'white',
    fontSize: 18,
    marginTop: 5
  },
  imagen: {
    width: 300,   
    height: 220,
    resizeMode: 'contain'
  },
  boton: {
    backgroundColor: '#8e2ff4',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12
  },
  textoBoton: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 16
  }
});