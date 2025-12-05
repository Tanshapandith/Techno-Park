// app/order/payment-options.tsx
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import colors from "../src/constants/colors";
import globalStyles from "../src/styles/globalStyles";

const PAYMENT_OPTIONS = [
  { id: "upi", label: "UPI (GPay / PhonePe / Paytm)" },
  { id: "card", label: "Credit / Debit Card" },
  { id: "netbanking", label: "Net Banking" },
  { id: "cod", label: "Cash on Delivery" },
];

export default function PaymentOptionsScreen() {
  const router = useRouter();
  const [selected, setSelected] = useState("upi");

  return (
    <SafeAreaView style={globalStyles.screen}>
      <View style={globalStyles.safeArea}>
        <View style={[styles.headerRow, globalStyles.container]}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Payment Options</Text>
          <View style={{ width: 32 }} />
        </View>

        <ScrollView
          contentContainerStyle={[globalStyles.container, { paddingBottom: 24 }]}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.subtitle}>
            Choose your preferred payment method
          </Text>

          {PAYMENT_OPTIONS.map((opt) => {
            const isActive = opt.id === selected;
            return (
              <TouchableOpacity
                key={opt.id}
                style={[
                  styles.optionRow,
                  isActive && styles.optionRowActive,
                ]}
                onPress={() => setSelected(opt.id)}
              >
                <View style={styles.radioOuter}>
                  {isActive && <View style={styles.radioInner} />}
                </View>
                <Text
                  style={[
                    styles.optionLabel,
                    isActive && styles.optionLabelActive,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push("/order/payment-method")}
          >
            <Text style={styles.primaryButtonText}>Continue</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    paddingTop: 12,
    paddingBottom: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
  },
  backText: { fontSize: 18 },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 16,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 16,
  },

  optionRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  optionRowActive: {
    borderColor: colors.primary,
    backgroundColor: "#FFF5F6",
  },
  radioOuter: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  optionLabel: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  optionLabelActive: {
    fontWeight: "600",
  },

  primaryButton: {
    marginTop: 24,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },
});
