import React from "react";
import { View, Text, StyleSheet, Image, FlatList } from "react-native";
import { Video } from "expo-av";

export default function ComponentesScreen() {

  const componentes = [
    {
      id: "1",
      nombre: "Arduino",
      funcion: "Es el cerebro del carrito.",
      descripcion: "Se encarga de procesar la información de los sensores y enviar señales a los motores para controlar el movimiento.",
      imagen: require("../../assets/ESP32.jpg"),
    },
    {
      id: "2",
      nombre: "Sensor Infrarrojo",
      funcion: "Detecta la línea en el suelo.",
      descripcion: "Funciona mediante la detección de contraste entre colores claros y oscuros, permitiendo al carrito seguir la trayectoria marcada.",
      imagen: require("../../assets/sensor.jpeg"),
    },
    {
      id: "3",
      nombre: "Motores DC",
      funcion: "Generan el movimiento.",
      descripcion: "Transforman la energía eléctrica en movimiento mecánico, permitiendo que el carrito avance y gire.",
      imagen: require("../../assets/Motores.jpeg"),
    },
    {
      id: "4",
      nombre: "Puente H (L298N)",
      funcion: "Controla los motores.",
      descripcion: "Permite cambiar la dirección de giro de los motores y regular su velocidad mediante señales del Arduino.",
      imagen: require("../../assets/Puenteh.jpg"),
    },
    {
      id: "5",
      nombre: "Batería",
      funcion: "Fuente de energía.",
      descripcion: "Suministra la energía necesaria para el funcionamiento de todos los componentes del sistema.",
      imagen: require("../../assets/pilas.jpg"),
    },
    {
      id: "6",
      nombre: "Porta Pilas",
      funcion: "Sujeta las baterías.",
      descripcion: "Permite colocar y conectar de forma segura las pilas al circuito, facilitando el suministro de energía al sistema.",
      imagen: require("../../assets/Portapilas.jpg"),
    },
    {
      id: "7",
      nombre: "Chasis",
      funcion: "Estructura del carrito.",
      descripcion: "Base física donde se montan todos los componentes, proporcionando estabilidad y soporte.",
      imagen: require("../../assets/chasis.jpg"),
    },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.card}>

      <Image source={item.imagen} style={styles.imagen} />

      <View style={styles.info}>
        <Text style={styles.nombre}>{item.nombre}</Text>
        <Text style={styles.funcion}>{item.funcion}</Text>
        <Text style={styles.descripcion}>{item.descripcion}</Text>
      </View>

    </View>
  );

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

      <View style={styles.overlay}>

        <Text style={styles.titulo}>Componentes y Materiales</Text>

        <FlatList
          data={componentes}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    paddingTop: 50,
    paddingHorizontal: 15
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#8f62d8",
    marginBottom: 20,
    textAlign: "center"
  },

  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "rgba(255,255,255,0.1)",
    marginBottom: 15,
    padding: 12,
    borderRadius: 15
  },

  imagen: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 15
  },

  info: {
    flex: 1
  },

  nombre: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold"
  },

  funcion: {
    color: "#00ffcc",
    fontSize: 14,
    marginTop: 3
  },

  descripcion: {
    color: "#ccc",
    fontSize: 13,
    marginTop: 5,
    textAlign: "justify"
  }
});