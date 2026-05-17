import migrations from "../../drizzle/migrations";
import { ThemeContext, ThemeProvider } from "@/context/ThemeContext";
import { drizzle } from "drizzle-orm/expo-sqlite";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";
import { Stack } from "expo-router";
import { openDatabaseSync, SQLiteProvider } from "expo-sqlite";
import { Suspense, useContext } from "react";
import { ActivityIndicator, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";

export const DATABASE_NAME = "tasks";

export default function RootLayout() {
  const expoDb = openDatabaseSync(DATABASE_NAME);
  const db = drizzle(expoDb);
  const { success, error } = useMigrations(db, migrations);

  return (
    <Suspense fallback={<ActivityIndicator size="large" />}>
      <SQLiteProvider
        databaseName={DATABASE_NAME}
        options={{ enableChangeListener: true }}
        useSuspense
      >
        <ThemeProvider>
          <SafeAreaProvider>
            <InnerRootLayout />
          </SafeAreaProvider>
        </ThemeProvider>
      </SQLiteProvider>
    </Suspense>
  );
}

function InnerRootLayout() {
  const { colors } = useContext(ThemeContext);

  return (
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
  );
}
