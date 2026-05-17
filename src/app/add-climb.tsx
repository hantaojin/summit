import { ThemeColors } from "@/constants/Colors";
import { ThemeContext } from "@/context/ThemeContext";
import { useContext } from "react";
import { StyleSheet, Text, View } from "react-native";
import { EdgeInsets, useSafeAreaInsets } from "react-native-safe-area-context";

export default function AddClimb() {
  const { colors } = useContext(ThemeContext);
  const insets = useSafeAreaInsets();
  const styles = createStyles(colors, insets);

  return (
    <View style={styles.mainContainer}>
      <Text style={styles.text}>Add Climb</Text>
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
      paddingBottom: insets.bottom,
    },
    text: {
      color: colors.text,
    },
  });
