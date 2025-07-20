import { ThemeContext, ThemeProvider } from "@/context/ThemeContext";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { View } from "react-native";
import { useContext } from "react";

export default function RootLayout() {
  return (
    <ThemeProvider>
      <InnerRootLayout />
    </ThemeProvider>
  );
}

function InnerRootLayout() {
  const { colors } = useContext(ThemeContext);

  return (
    <SafeAreaProvider>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "none",
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="add-climb" />
        </Stack>
      </View>
    </SafeAreaProvider>
  );
}
