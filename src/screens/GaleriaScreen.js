import React from "react";
import { View, Text, StyleSheet, Image, FlatList, Dimensions } from "react-native";
import { Video } from "expo-av";

const { width } = Dimensions.get("window");

export default function GaleriaScreen() {

  const imagenes = [
    require("../../assets/galeria/img1.jpeg"),
    require("../../assets/galeria/img2.jpeg"),
    require("../../assets/galeria/img3.jpeg"),
    require("../../assets/galeria/img4.jpeg"),
  ];

  const renderItem = ({ item }) => (
    <Image source={item} style={styles.imagen} />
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

      <FlatList
        ListHeaderComponent={
          <>
            <View style={styles.overlay}>
              <Text style={styles.titulo}>Galería del Proyecto</Text>

              <View style={styles.card}>
                <Text style={styles.subtitulo}>Video demostrativo</Text>

                <Video
                  source={require("../../assets/video.mp4")}
                  style={styles.video}
                  useNativeControls
                  resizeMode="contain"
                />
              </View>

              <Text style={styles.subtitulo}>Evidencia fotográfica</Text>
            </View>
          </>
        }
        data={imagenes}
        keyExtractor={(_, index) => index.toString()}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.overlay}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: "rgba(0,0,0,0.5)",
    padding: 10
  },

  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#8e2ff4",
    textAlign: "center",
    marginBottom: 20
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "white",
    marginVertical: 10
  },

  card: {
    backgroundColor: "rgba(255,255,255,0.1)",
    padding: 10,
    borderRadius: 15,
    marginBottom: 15
  },

  video: {
    width: "100%",
    height: 200,
    borderRadius: 10
  },

  imagen: {
    width: width / 2 - 15,
    height: 120,
    margin: 5,
    borderRadius: 10
  }
});