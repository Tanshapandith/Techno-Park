
// app/order/details.tsx
import { useRouter } from "expo-router";
import React from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import colors from "../src/constants/colors";
import { products } from "../src/data/products";
import globalStyles from "../src/styles/globalStyles";

export default function OrderDetailsScreen() {
  const router = useRouter();

  // Mock order using first 2 products
  const orderItems = products.slice(0, 2);
  const subtotal = orderItems.reduce((sum, p) => sum + p.price, 0);
  const delivery = 199;
  const total = subtotal + delivery;

  return (
    <SafeAreaView style={globalStyles.screen}>
      <View style={globalStyles.safeArea}>
        {/* Header */}
        <View style={[styles.headerRow, globalStyles.container]}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Order Details</Text>
          <View style={{ width: 32 }} />
        </View>

        <ScrollView
          contentContainerStyle={[globalStyles.container, { paddingBottom: 24 }]}
          showsVerticalScrollIndicator={false}
        >
          {/* Order summary block */}
          <View style={styles.card}>
            <Text style={styles.orderId}>Order #EL-2025-001</Text>
            <Text style={styles.orderStatus}>Status: Processing</Text>
            <Text style={styles.orderDate}>Placed on: 01 Dec 2025</Text>
          </View>

          {/* Items */}
          <Text style={styles.sectionTitle}>Items</Text>
          <View style={styles.card}>
            {orderItems.map((item, index) => (
              <View
                key={item.id}
                style={[
                  styles.itemRow,
                  index !== orderItems.length - 1 && styles.itemDivider,
                ]}
              >
                <View style={styles.itemImage} />
                <View style={{ flex: 1, marginHorizontal: 10 }}>
                  <Text style={styles.itemName} numberOfLines={2}>
                    {item.name}
                  </Text>
                  <Text style={styles.itemPrice}>
                    ₹{item.price.toLocaleString("en-IN")}
                  </Text>
                  <Text style={styles.qtyText}>Qty: 1</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Shipping */}
          <Text style={styles.sectionTitle}>Shipping Address</Text>
          <View style={styles.card}>
            <Text style={styles.addressName}>Tansha Ashraf</Text>
            <Text style={styles.addressLine}>221B Baker Street</Text>
            <Text style={styles.addressLine}>Kolkata, West Bengal</Text>
            <Text style={styles.addressLine}>India - 700001</Text>
            <Text style={styles.addressPhone}>+91 98765 43210</Text>
          </View>

          {/* Summary */}
          <Text style={styles.sectionTitle}>Payment Summary</Text>
          <View style={styles.card}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>
                ₹{subtotal.toLocaleString("en-IN")}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>
                ₹{delivery.toLocaleString("en-IN")}
              </Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryRow}>
              <Text style={styles.summaryTotalLabel}>Total</Text>
              <Text style={styles.summaryTotalValue}>
                ₹{total.toLocaleString("en-IN")}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => router.push("/order/payment-options")}
          >
            <Text style={styles.primaryButtonText}>Proceed to Payment</Text>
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

  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 16,
  },

  orderId: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  orderStatus: { marginTop: 4, fontSize: 13, color: colors.primary },
  orderDate: { marginTop: 4, fontSize: 12, color: colors.textSecondary },

  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 8,
    color: colors.textPrimary,
  },

  itemRow: {
    flexDirection: "row",
    paddingVertical: 8,
    alignItems: "center",
  },
  itemDivider: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#EEE",
  },
  itemName: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textPrimary,
  },
  itemPrice: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "700",
    color: colors.primary,
  },
  qtyText: {
    marginTop: 2,
    fontSize: 12,
    color: colors.textSecondary,
  },

  addressName: { fontWeight: "700", marginBottom: 4 },
  addressLine: { fontSize: 13, color: colors.textSecondary },
  addressPhone: {
    marginTop: 6,
    fontSize: 13,
    color: colors.textPrimary,
    fontWeight: "500",
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 4,
  },
  summaryLabel: { fontSize: 13, color: colors.textSecondary },
  summaryValue: { fontSize: 13, color: colors.textPrimary },
  summaryDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 8,
  },
  summaryTotalLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  summaryTotalValue: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.primary,
  },

  primaryButton: {
    marginTop: 8,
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
