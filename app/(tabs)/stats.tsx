import { ThemeColors } from "@/constants/Colors";
import { ThemeContext } from "@/context/ThemeContext";
import { useContext } from "react";
import { StyleSheet, Text, SafeAreaView } from "react-native";

export default function Stats() {
	const { colors } = useContext(ThemeContext);
	const styles = createStyles(colors);

	return (
		<SafeAreaView style={styles.mainContainer}>
			<Text style={styles.text}>Stats</Text>
		</SafeAreaView>
	);
}

const createStyles = (colors: ThemeColors) =>
	StyleSheet.create({
		mainContainer: {
			flex: 1,
			justifyContent: 'center',
			alignItems: 'center',
			backgroundColor: colors.background,
		},
		text: {
			color: colors.text,
		},
	});
