import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { Video } from "expo-av";

export default function CreditosScreen() {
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

        <Text style={styles.titulo}>Créditos</Text>

        <View style={styles.card}>
          <Text style={styles.item}>Grupo: 5A Clasica</Text>
          <Text style={styles.item}>Materia: Aplicaciones Móviles</Text>
          <Text style={styles.item}>Docente: Ana Laura Lara Chairez </Text>
          <Text style={styles.item}>Cuatrimestre: 5°</Text>
          <Text style={styles.item}>Fecha de entrega: 24 de Abril 2026</Text>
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

  item: {
    fontSize: 15,
    color: "#ddd",
    marginBottom: 8
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginBottom: 8
  },

  texto: {
    fontSize: 14,
    color: "#ccc",
    textAlign: "justify",
    lineHeight: 20
  }
});