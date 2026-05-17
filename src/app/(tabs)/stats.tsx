import { ThemeColors } from "@/constants/Colors";
import { ThemeContext } from "@/context/ThemeContext";
import * as schema from "@/db/schema";
import { lists } from "@/db/schema";
import { drizzle, useLiveQuery } from "drizzle-orm/expo-sqlite";
import { useSQLiteContext } from "expo-sqlite";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import { EdgeInsets, useSafeAreaInsets } from "react-native-safe-area-context";

export default function Stats() {
  const db = useSQLiteContext();
  const drizzleDb = drizzle(db, { schema });

  const { colors } = useContext(ThemeContext);
  const insets = useSafeAreaInsets();
  const styles = createStyles(colors, insets);

  const { data } = useLiveQuery(drizzleDb.select().from(lists));

  return (
    <View style={styles.mainContainer}>
      <Text style={styles.text}>{JSON.stringify(data)}</Text>
    </View>
  );
}

const createStyles = (colors: ThemeColors, insets: EdgeInsets) =>
  StyleSheet.create({
    mainContainer: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: colors.background,
      paddingTop: insets.top,
      paddingLeft: insets.left,
      paddingRight: insets.right,
    },
    text: {
      color: colors.text,
    },
  });
