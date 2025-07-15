import { ThemeContext } from "@/context/ThemeContext";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Tabs, useRouter } from "expo-router";
import { useContext, useRef } from "react";
import { View } from "react-native";

export const unstable_settings = {
  initialRouteName: "index",
};

export default function TabLayout() {
  const router = useRouter();
  const { colors } = useContext(ThemeContext);

  const isNavigating = useRef(false);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.tabBarActiveTint,
        tabBarInactiveTintColor: colors.tabBarInactiveTint,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home-outline" color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="logs"
        options={{
          title: "Logs",
          tabBarIcon: ({ color }) => (
            <Ionicons name="book-outline" color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="add"
        options={{
          tabBarLabel: () => null,
          tabBarIconStyle: { marginTop: 6 },
          tabBarIcon: () => (
            <View
              style={{
                width: 36,
                height: 36,
                borderRadius: 24,
                backgroundColor: colors.tabBarActiveTint,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="add" size={24} color={colors.tabBar} />
            </View>
          ),
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();

            if (isNavigating.current) return;
            isNavigating.current = true;

            router.push("/add-climb");
            setTimeout(() => {
              isNavigating.current = false;
            }, 500);
          },
        }}
      />
      <Tabs.Screen
        name="stats"
        options={{
          title: "Stats",
          tabBarIcon: ({ color }) => (
            <Ionicons name="stats-chart-outline" color={color} size={24} />
          ),
        }}
      />
      <Tabs.Screen
        name="you"
        options={{
          title: "You",
          tabBarIcon: ({ color }) => (
            <Ionicons name="person-outline" color={color} size={24} />
          ),
        }}
      />
    </Tabs>
  );
}
