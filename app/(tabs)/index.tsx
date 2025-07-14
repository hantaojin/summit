import { StyleSheet, Text, SafeAreaView, View, Button } from "react-native";
import { StatusBar } from 'expo-status-bar';
import { ThemeColors } from "@/constants/Colors";
import { useContext } from "react";
import { ThemeContext } from "@/context/ThemeContext";

export default function Index() {
	const { theme, colors, setTheme } = useContext(ThemeContext);
	const styles = createStyles(colors);

	return (
		<SafeAreaView style={styles.mainContainer}>
			<StatusBar style={theme === 'light' ? 'dark' : 'light'} />
			<Text style={styles.text}>
        Current: {theme}
      </Text>
      <View style={styles.button}>
        <Button title="Auto" onPress={() => setTheme('auto')} />
      </View>
      <View style={styles.button}>
        <Button title="Light" onPress={() => setTheme('light')} />
      </View>
      <View style={styles.button}>
        <Button title="Dark" onPress={() => setTheme('dark')} />
      </View>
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
		button: {
			marginVertical: 8,
		},
	});
