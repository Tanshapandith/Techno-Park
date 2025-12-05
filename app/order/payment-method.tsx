// app/order/payment-method.tsx
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import colors from "../src/constants/colors";
import globalStyles from "../src/styles/globalStyles";

export default function PaymentMethodScreen() {
  const router = useRouter();
  const [cardNumber, setCardNumber] = useState("");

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
          <Text style={styles.headerTitle}>Payment Method</Text>
          <View style={{ width: 32 }} />
        </View>

        <View style={[globalStyles.container, { paddingBottom: 24, flex: 1 }]}>
          {/* Mock card preview */}
          <View style={styles.cardPreview}>
            <Text style={styles.cardBrand}>VISA</Text>
            <Text style={styles.cardNumber}>
              {cardNumber
                ? cardNumber.replace(/\d{4}(?=.)/g, "$& ")
                : "**** **** **** 4242"}
            </Text>
            <View style={styles.cardFooter}>
              <View>
                <Text style={styles.cardLabel}>CARD HOLDER</Text>
                <Text style={styles.cardValue}>TANSHA ASHRAF</Text>
              </View>
              <View>
                <Text style={styles.cardLabel}>EXP</Text>
                <Text style={styles.cardValue}>12/27</Text>
              </View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Card Details</Text>

          <Text style={styles.label}>Card Number</Text>
          <TextInput
            placeholder="1234 5678 9012 3456"
            placeholderTextColor="#999"
            style={styles.input}
            keyboardType="number-pad"
            value={cardNumber}
            onChangeText={setCardNumber}
          />

          <View style={styles.row}>
            <View style={{ flex: 1, marginRight: 8 }}>
              <Text style={styles.label}>Expiry Date</Text>
              <TextInput
                placeholder="MM/YY"
                placeholderTextColor="#999"
                style={styles.input}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 8 }}>
              <Text style={styles.label}>CVV</Text>
              <TextInput
                placeholder="***"
                placeholderTextColor="#999"
                style={styles.input}
                secureTextEntry
              />
            </View>
          </View>

          <Text style={styles.note}>
            This is a mock UI only. No real payments are processed.
          </Text>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.replace("/success")}
          >
            <Text style={styles.primaryButtonText}>Pay Now</Text>
          </TouchableOpacity>
        </View>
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

  cardPreview: {
    marginTop: 12,
    marginBottom: 20,
    borderRadius: 20,
    padding: 16,
    backgroundColor: "#111111",
  },
  cardBrand: { color: "#FFF", fontWeight: "700", fontSize: 16 },
  cardNumber: {
    marginTop: 20,
    color: "#FFF",
    fontSize: 18,
    letterSpacing: 2,
  },
  cardFooter: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardLabel: {
    fontSize: 10,
    color: "#AAAAAA",
  },
  cardValue: {
    fontSize: 13,
    color: "#FFFFFF",
    marginTop: 2,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
    color: colors.textPrimary,
  },
  label: {
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 4,
  },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    marginTop: 4,
    marginBottom: 8,
  },
  note: {
    fontSize: 11,
    color: colors.textSecondary,
    marginTop: 4,
    marginBottom: 16,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: "center",
    marginTop: "auto",
  },
  primaryButtonText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 15,
  },
});
