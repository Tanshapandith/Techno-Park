// src/hooks/useThemeColors.ts
import colors from "../constants/colors";
import { useThemeStore } from "../store/themeStore";

export default function useThemeColors() {
  const theme = useThemeStore((state) => state.theme);

  // For now we return same palette for both.
  // Later you can add separate light/dark color objects.
  if (theme === "light") {
    return colors;
  }

  // Dark theme could be different here in the future
  return {
    ...colors,
    background: "#000000",
    cardBackground: "#111111",
    textPrimary: "#FFFFFF",
    textSecondary: "#CCCCCC",
    border: "#333333",
  };
}
