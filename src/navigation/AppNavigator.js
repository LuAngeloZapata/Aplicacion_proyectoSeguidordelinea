import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Pantallas
import InicioScreen from "../screens/InicioScreen";
import PantallasScreen from "../screens/CategoriScreen";
import EquipoScreen from "../screens/EquipoScreen";
import DescripcionScreen from "../screens/DescripcionScreen";
import ComponentesScreen from "../screens/ComponentesScreen";
import FuncionamientoScreen from "../screens/FuncionamientoScreen";
import GaleriaScreen from "../screens/GaleriaScreen";
import ConclusionesScreen from "../screens/ConclusionesScreen";
import CreditosScreen from "../screens/CreditosScreen";

const Tab = createBottomTabNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,

          tabBarStyle: {
            backgroundColor: "#111",
            borderTopWidth: 0,
          },

          tabBarActiveTintColor: "#8f62d8",
          tabBarInactiveTintColor: "gray",

          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === "Inicio") iconName = "home";
            else if (route.name === "Pantallas") iconName = "grid";
            else if (route.name === "Equipo") iconName = "people";
            else if (route.name === "Descripcion") iconName = "document-text";
            else if (route.name === "Componentes") iconName = "hardware-chip";
            else if (route.name === "Funcionamiento") iconName = "settings";
            else if (route.name === "Galeria") iconName = "images";
            else if (route.name === "Conclusiones") iconName = "checkmark-done";
            else if (route.name === "Creditos") iconName = "star";

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >

        <Tab.Screen name="Inicio" component={InicioScreen} />
        <Tab.Screen name="Pantallas" component={PantallasScreen} />

        {/* Pantallas internas */}
        <Tab.Screen name="Equipo" component={EquipoScreen} />
        <Tab.Screen name="Descripcion" component={DescripcionScreen} />
        <Tab.Screen name="Componentes" component={ComponentesScreen} />
        <Tab.Screen name="Funcionamiento" component={FuncionamientoScreen} />
        <Tab.Screen name="Galeria" component={GaleriaScreen} />
        <Tab.Screen name="Conclusiones" component={ConclusionesScreen} />
        <Tab.Screen name="Creditos" component={CreditosScreen} />

      </Tab.Navigator>
    </NavigationContainer>
  );
}