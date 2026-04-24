import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Video } from "expo-av";

export default function DescripcionScreen() {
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

        <Text style={styles.titulo}>Descripción del Proyecto</Text>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>¿Qué es el carrito seguidor de línea?</Text>
          <Text style={styles.texto}>
            El carrito seguidor de línea es un dispositivo robótico diseñado para
            desplazarse automáticamente siguiendo una trayectoria marcada en el
            suelo. Utiliza sensores para detectar la línea y ajustar su dirección
            en tiempo real.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>¿Qué problema resuelve?</Text>
          <Text style={styles.texto}>
            Permite automatizar recorridos repetitivos sin intervención humana.
            Es útil en áreas como la industria y logística, donde se requiere
            eficiencia y precisión en movimientos.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Objetivo general</Text>
          <Text style={styles.texto}>
            Desarrollar un carrito autónomo capaz de seguir una línea de manera
            eficiente, utilizando sensores y control automático para corregir su
            trayectoria en tiempo real.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Funcionamiento</Text>
          <Text style={styles.texto}>
            El sistema detecta la línea mediante sensores, envía la información
            al controlador y este ajusta los motores para mantener el carrito
            sobre la trayectoria correcta.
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
    fontSize: 15,
    color: "#ddd",
    textAlign: "justify",
    lineHeight: 22
  }
});