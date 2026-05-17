import { ThemeColors } from "@/constants/Colors";
import { ThemeContext } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { Pressable, PressableProps, StyleSheet } from "react-native";

type FloatingActionButtonProps = {
  onPress: PressableProps["onPress"];
};

export default function FloatingActionButton({
  onPress,
}: FloatingActionButtonProps) {
  const { colors } = useContext(ThemeContext);
  const styles = createStyles(colors);

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.fab, { opacity: pressed ? 0.8 : 1 }]}
    >
      <Ionicons name="add" size={32} color={colors.fabPlus} />
    </Pressable>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    fab: {
      position: "absolute",
      bottom: 16,
      right: 16,
      backgroundColor: colors.fab,
      borderRadius: 18,
      width: 56,
      height: 56,
      alignItems: "center",
      justifyContent: "center",
      elevation: 5,
      shadowColor: "#000",
      shadowOffset: { width: 2, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 3.5,
    },
  });
