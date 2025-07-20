import { darkColors, lightColors, ThemeColors } from "@/constants/Colors";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createContext, ReactNode, useEffect, useState } from "react";
import { useColorScheme } from "react-native";

type ThemeType = "light" | "dark" | "automatic";

type ThemeContextProps = {
  theme: ThemeType;
  colors: ThemeColors;
  setTheme: (theme: ThemeType) => void;
};

export const ThemeContext = createContext<ThemeContextProps>({
  theme: "light",
  colors: lightColors,
  setTheme: () => {},
});

type ThemeProviderProps = {
  children: ReactNode;
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const systemScheme = useColorScheme();
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(
    systemScheme === "dark" ? "dark" : "light",
  );

  useEffect(() => {
    const getTheme = async () => {
      const savedTheme = await AsyncStorage.getItem("theme");

      if (savedTheme === "automatic") {
        setCurrentTheme(systemScheme === "dark" ? "dark" : "light");
      } else if (savedTheme === "light" || savedTheme === "dark") {
        setCurrentTheme(savedTheme);
      } else {
        setCurrentTheme("light");
      }
    };

    getTheme();
  }, [systemScheme]);

  const setTheme = async (newTheme: ThemeType) => {
    if (newTheme === "automatic") {
      setCurrentTheme(systemScheme === "dark" ? "dark" : "light");
    } else if (newTheme === "light" || newTheme === "dark") {
      setCurrentTheme(newTheme);
    } else {
      setCurrentTheme("light");
    }

    await AsyncStorage.setItem("theme", newTheme);
  };

  const colors = currentTheme === "dark" ? darkColors : lightColors;

  return (
    <ThemeContext.Provider value={{ theme: currentTheme, colors, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
