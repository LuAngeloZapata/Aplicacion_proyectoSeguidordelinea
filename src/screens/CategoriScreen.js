import React from "react";
import { View, Text, StyleSheet, FlatList, ImageBackground } from "react-native";
import { Video } from "expo-av";
import SoundButton from "../components/SoundButton";

export default function PantallasScreen({ navigation }) {

  const pantallas = [
    { id: "1", nombre: "Equipo", imagen: require("../../assets/logo.jpeg"), screen: "Equipo" },
    { id: "2", nombre: "Descripcion", imagen: require("../../assets/Carro.jpeg"), screen: "Descripcion" },
    { id: "3", nombre: "Componentes", imagen: require("../../assets/componentes.jpg"), screen: "Componentes" },
    { id: "4", nombre: "Funcionamiento", imagen: require("../../assets/funcionamiento.jpeg"), screen: "Funcionamiento" },
    { id: "5", nombre: "Galeria", imagen: require("../../assets/galeria1.jpg"), screen: "Galeria" },
    { id: "6", nombre: "Conclusiones", imagen: require("../../assets/conclusion1.png"), screen: "Conclusiones" },
    { id: "7", nombre: "Creditos", imagen: require("../../assets/galeria/img1.jpeg"), screen: "Creditos" }
  ];

  const renderItem = ({ item }) => (
    <SoundButton
      style={styles.card}
      onPress={() => navigation.navigate(item.screen)}
    >
      <ImageBackground
        source={item.imagen}
        style={styles.image}
        imageStyle={{ borderRadius: 15 }}
      >
        <View style={styles.overlayCard}>
          <Text style={styles.text}>{item.nombre}</Text>
        </View>
      </ImageBackground>
    </SoundButton>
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

        <Text style={styles.title}>
          Pantallas
        </Text>

        <FlatList
          data={pantallas}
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
    padding: 20,
    backgroundColor: "rgba(0,0,0,0.5)"
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "white",
    textAlign: "center"
  },

  card: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: "hidden",
  },

  image: {
    height: 130,
    justifyContent: "flex-end",
  },

  overlayCard: {
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10,
  },

  text: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});