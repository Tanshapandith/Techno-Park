import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Image, StyleSheet, View } from "react-native";
import colors from "./src/constants/colors";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/home");
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.screen}>

      {/* LOGO IMAGE */}
      <Image
        source={require("../assets/techh.png")}   
        style={styles.logoImage}
        resizeMode="contain"
      />

      {/* <Text style={styles.appName}>TECHNOPARK</Text>
      <Text style={styles.tagline}>Your Electronics Store</Text> */}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },

  logoImage: {
    width: 220,       // Size of the image
    height: 220,
    marginBottom: 20,
  },

  appName: {
    fontSize: 26,
    fontWeight: "900",
    color: colors.textPrimary,
    marginTop: 10,
  },

  tagline: {
    marginTop: 6,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
