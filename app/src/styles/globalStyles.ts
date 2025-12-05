// src/styles/globalStyles.ts
import { StyleSheet } from "react-native";
import colors from "../constants/colors";

const globalStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safeArea: {
    flex: 1,
  },
  container: {
    paddingHorizontal: 16,
  },
});

export default globalStyles;
