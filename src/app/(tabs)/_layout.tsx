import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#0a4a96" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "Spots",
          tabBarIcon: ({ color, size }) => <Ionicons name="map-outline" color={color as string} size={size} />,
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "About",
          tabBarIcon: ({ color, size }) => <Ionicons name="information-circle-outline" color={color as string} size={size} />,
        }}
      />
    </Tabs>
  );
}