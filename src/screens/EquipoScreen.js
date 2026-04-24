import React from "react";
import { View, Text, StyleSheet, Image, FlatList } from "react-native";
import { Video } from "expo-av";

export default function EquipoScreen() {

  const integrantes = [
    {
      id: "1",
      nombre: "David Israel Garcia Paez",
      rol: "Programador",
      imagen: require("../../assets/David.png"),
    },
    {
      id: "2",
      nombre: "Angel Martin Ochoa Lucero",
      rol: "Diseño",
      imagen: require("../../assets/Martin.png"),
    },
    {
      id: "3",
      nombre: "Irvin Alfonso Solis Flores",
      rol: "Electrónica",
      imagen: require("../../assets/Irvin.png"),
    },
    {
      id: "4",
      nombre: "Luis Angelo Zapata Jimenez",
      rol: "Documentación",
      imagen: require("../../assets/Angelo.png"),
    },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.card}>

      <Image source={item.imagen} style={styles.imagen} />

      <View style={styles.info}>
        <Text style={styles.nombre}>{item.nombre}</Text>
        <Text style={styles.rol}>{item.rol}</Text>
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

        <Text style={styles.titulo}>Código Cerrado</Text>

        <FlatList
          data={integrantes}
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
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    marginBottom: 15,
    padding: 10,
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

  rol: {
    color: "#ccc",
    fontSize: 14,
    marginTop: 5
  }
});