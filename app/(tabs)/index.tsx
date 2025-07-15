import { StyleSheet, Text, View, Button } from "react-native";
import { StatusBar } from "expo-status-bar";
import { ThemeColors } from "@/constants/Colors";
import { useContext } from "react";
import { ThemeContext } from "@/context/ThemeContext";
import { useSafeAreaInsets, EdgeInsets } from "react-native-safe-area-context";

export default function Index() {
  const { theme, colors, setTheme } = useContext(ThemeContext);
  const insets = useSafeAreaInsets();
  const styles = createStyles(colors, insets);

  return (
    <View style={styles.mainContainer}>
      <StatusBar style={theme === "light" ? "dark" : "light"} />
      <Text style={styles.text}>Current: {theme}</Text>
      <View style={styles.button}>
        <Button title="Automatic" onPress={() => setTheme("automatic")} />
      </View>
      <View style={styles.button}>
        <Button title="Light" onPress={() => setTheme("light")} />
      </View>
      <View style={styles.button}>
        <Button title="Dark" onPress={() => setTheme("dark")} />
      </View>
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
    button: {
      marginVertical: 8,
    },
  });
