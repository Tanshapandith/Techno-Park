// app/success.tsx
import { useRouter } from "expo-router";
import React from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import colors from "./src/constants/colors";
import globalStyles from "./src/styles/globalStyles";

export default function SuccessScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={globalStyles.screen}>
      <View
        style={[
          globalStyles.safeArea,
          { alignItems: "center", justifyContent: "center" },
        ]}
      >
        {/* Tick icon */}
        <View style={styles.circle}>
          <Text style={styles.tick}>✓</Text>
        </View>

        <Text style={styles.title}>Payment Successful</Text>
        <Text style={styles.subtitle}>
          Your order has been placed successfully.
        </Text>

        <View style={{ height: 20 }} />

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => router.replace("/(tabs)/home")}
        >
          <Text style={styles.primaryButtonText}>Back to Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => router.replace("/order/details")}
        >
          <Text style={styles.secondaryButtonText}>View Order Details</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  circle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 4,
    borderColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  tick: {
    fontSize: 40,
    color: colors.primary,
    fontWeight: "800",
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 6,
    textAlign: "center",
    paddingHorizontal: 40,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 40,
    borderRadius: 999,
    marginBottom: 10,
  },
  primaryButtonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },
  secondaryButton: {
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryButtonText: {
    color: colors.textPrimary,
    fontWeight: "600",
    fontSize: 14,
  },
});
