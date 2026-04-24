import React from "react";
import { TouchableOpacity } from "react-native";
import { Audio } from "expo-av";

export default function SoundButton({ children, onPress, style }) {

  const playSound = async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        require("../../assets/sounds/click.mp3") 
      );
      await sound.playAsync();
    } catch (error) {
      console.log("Error al reproducir sonido:", error);
    }
  };

  const handlePress = async () => {
    await playSound();
    if (onPress) onPress();
  };

  return (
    <TouchableOpacity style={style} onPress={handlePress}>
      {children}
    </TouchableOpacity>
  );
}