import { Image, StyleSheet, Text, View } from "react-native";

const Logo = require("../../assets/images/favicon.png");

export default function TopAppBar() {
  return (
    <View style={styles.titleContainer}>
      <Image source={Logo} style={styles.logo} />
      <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
        Summit
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingHorizontal: 16,
    gap: 16,
    width: "100%",
    marginTop: 16,
    marginBottom: 36,
  },
  logo: {
    width: "16.6%",
    height: "100%",
    resizeMode: "contain",
  },
  title: {
    fontWeight: "bold",
    fontSize: 24,
    flex: 1,
    flexShrink: 1,
    textAlign: "center",
  },
});
