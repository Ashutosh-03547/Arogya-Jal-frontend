import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function Layout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "white",
        tabBarInactiveTintColor: "#c9c9d2ff",
        tabBarStyle: {
          backgroundColor: "#6366F1",
          paddingBottom: 20,
          paddingTop: 5,
          height: 70,
          marginBottom: 25,
          borderRadius: 50,
          position: "absolute",
          left: 20,
          right: 20,
          elevation: 0,
          shadowOpacity: 0,
          borderTopWidth: 0,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Ionicons name="home" size={30} color={color} />,
        }}
      />
      <Tabs.Screen
        name="freport"
        options={{
          title: "Reports",
          tabBarIcon: ({ color }) => <Ionicons name="document-text" size={30} color={color} />,
        }}
      />
       <Tabs.Screen
        name="alerts"
        options={{
          title: "Alerts",
          tabBarIcon: ({ color }) => <Ionicons name="alert-circle" size={30} color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => <Ionicons name="person" size={30} color={color} />,
        }}
      />
    </Tabs>
  );
}
