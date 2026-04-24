import React, { useState } from "react";
import { View, Text, StyleSheet, ScrollView, Image, Modal, TouchableOpacity } from "react-native";
import { Video } from "expo-av";

export default function FuncionamientoScreen() {

  const [visible, setVisible] = useState(false);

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

        <Text style={styles.titulo}>Funcionamiento del Carrito</Text>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>¿Cómo funciona?</Text>
          <Text style={styles.texto}>
            El carrito seguidor de línea funciona mediante sensores infrarrojos
            que detectan una línea en el suelo. Esta información es procesada
            por el Arduino, el cual envía señales a los motores para mantener
            el carrito en la trayectoria correcta.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Detección de la línea</Text>
          <Text style={styles.texto}>
            Los sensores infrarrojos identifican el contraste entre la línea
            (generalmente negra) y el fondo (blanco). Cuando detectan la línea,
            envían una señal al microcontrolador.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Respuesta al movimiento</Text>
          <Text style={styles.texto}>
            Dependiendo de la señal de los sensores, el Arduino ajusta la
            velocidad de los motores. Si el carrito se desvía, corrige su
            dirección automáticamente.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Flujo de funcionamiento</Text>

          <Text style={styles.lista}>• Encendido del sistema</Text>
          <Text style={styles.lista}>• Lectura de sensores</Text>
          <Text style={styles.lista}>• Procesamiento de datos</Text>
          <Text style={styles.lista}>• Control de motores</Text>
          <Text style={styles.lista}>• Corrección de trayectoria</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Etapas del proceso</Text>

          <Text style={styles.lista}>1. Inicialización del sistema</Text>
          <Text style={styles.lista}>2. Detección de la línea</Text>
          <Text style={styles.lista}>3. Toma de decisiones</Text>
          <Text style={styles.lista}>4. Movimiento del carrito</Text>
          <Text style={styles.lista}>5. Ajuste continuo</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.subtitulo}>Diagrama de funcionamiento</Text>

          <TouchableOpacity onPress={() => setVisible(true)}>
            <Image
              source={require("../../assets/diagrama.png")}
              style={styles.imagen}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.texto}>
            Este esquema representa cómo los sensores envían información al
            Arduino, y este controla los motores para mantener el carrito sobre
            la línea.
          </Text>
        </View>

      </ScrollView>

      <Modal visible={visible} transparent={true}>
        <View style={styles.modalContainer}>
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => setVisible(false)}
          >
            <Image
              source={require("../../assets/diagrama.png")}
              style={styles.fullImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </Modal>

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
  },

  lista: {
    fontSize: 14,
    color: "#ccc",
    marginBottom: 5
  },

  imagen: {
    width: "100%",
    height: 300, 
    marginVertical: 10
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.95)",
    justifyContent: "center",
    alignItems: "center"
  },

  fullImage: {
    width: "100%",
    height: "100%"
  }
});