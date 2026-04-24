import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Video } from "expo-av";

export default function ConclusionesScreen() {
  return (
    <View style={{ flex: 1 }}>

      <Video
        source={require("../../assets/fondo.mp4")}
        style={StyleSheet.absoluteFillObject}
        resizeMode="cover"
        shouldPlay
        isLooping
        isMuted
      />

      <ScrollView style={styles.overlay}>

        <Text style={styles.titulo}>Conclusiones</Text>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>¿Qué aprendimos?</Text>
          <Text style={styles.texto}>
            Durante el desarrollo del proyecto, el equipo adquirió conocimientos
            sobre electrónica básica, programación y trabajo en equipo. Se logró
            comprender el uso de sensores, el funcionamiento de un Arduino y la
            lógica necesaria para controlar un sistema automático.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Dificultades</Text>
          <Text style={styles.texto}>
            Se presentaron dificultades en la calibración de los sensores, ya que
            en ocasiones no detectaban correctamente la línea. También hubo retos
            en la conexión de los componentes y en la programación del control
            de los motores para lograr un movimiento estable.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Mejoras futuras</Text>
          <Text style={styles.texto}>
            Como mejora, se podría implementar un sistema más avanzado de sensores
            para mayor precisión. También se puede optimizar el código para una
            respuesta más rápida y agregar nuevas funciones, como control remoto
            o integración con una aplicación móvil más interactiva.
          </Text>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 15
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#8f62d8",
    marginBottom: 20,
    textAlign: "center"
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 15,
    borderRadius: 15,
    marginBottom: 15
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8
  },

  texto: {
    fontSize: 14,
    color: "#ddd",
    textAlign: "justify",
    lineHeight: 20
  }
});