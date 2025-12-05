import { Ionicons } from "@expo/vector-icons";
import { MotiView } from "moti";
import { MotiPressable } from "moti/interactions";
import React, { useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { products } from "../data/products";
import colors from "../src/constants/colors";

/* GLASS CARD */
const Glass = ({ children, style }) => (
  <View
    style={[
      {
        backgroundColor: "rgba(255, 255, 255, 0.2)",
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.4)",
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowRadius: 14,
        elevation: 4,
      },
      style,
    ]}
  >
    {children}
  </View>
);

export default function CartScreen() {
  const [cartItems, setCartItems] = useState(products.slice(0, 3));
  const total = cartItems.reduce((sum, i) => sum + i.price, 0);

  const increment = (index) => {
    const updated = [...cartItems];
    updated[index].qty = (updated[index].qty || 1) + 1;
    setCartItems(updated);
  };

  const decrement = (index) => {
    const updated = [...cartItems];
    updated[index].qty = Math.max(1, (updated[index].qty || 1) - 1);
    setCartItems(updated);
  };

  const removeItem = (id) => {
    setCartItems(cartItems.filter((i) => i.id !== id));
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>My Cart</Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 200 }}
      >
        {cartItems.map((item, index) => (
          <MotiView
            key={item.id}
            from={{ opacity: 0, translateY: 20 }}
            animate={{ opacity: 1, translateY: 0 }}
            transition={{ delay: index * 100 }}
            style={{ marginHorizontal: 18, marginBottom: 18 }}
          >
            <Glass style={styles.itemCard}>
              <View style={styles.itemRow}>
                {/* Product Image */}
                <Image source={{ uri: item.image }} style={styles.itemImg} />

                {/* Info */}
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={2}>
                    {item.name}
                  </Text>

                  <Text style={styles.itemPrice}>₹{item.price}</Text>

                  {/* Qty Controls */}
                  <View style={styles.qtyRow}>
                    <MotiPressable
                      style={styles.qtyBtn}
                      onPress={() => decrement(index)}
                      animate={({ pressed }) => ({
                        scale: pressed ? 0.92 : 1,
                      })}
                    >
                      <Ionicons
                        name="remove"
                        size={20}
                        color={colors.primary}
                      />
                    </MotiPressable>

                    <Text style={styles.qtyValue}>
                      {item.qty ? item.qty : 1}
                    </Text>

                    <MotiPressable
                      style={styles.qtyBtn}
                      onPress={() => increment(index)}
                      animate={({ pressed }) => ({
                        scale: pressed ? 0.92 : 1,
                      })}
                    >
                      <Ionicons name="add" size={20} color={colors.primary} />
                    </MotiPressable>
                  </View>

                  {/* Delivery Info */}
                  <View style={styles.deliveryRow}>
                    <Ionicons
                      name="cube-outline"
                      size={16}
                      color={colors.primary}
                    />
                    <Text style={styles.deliveryText}>Delivery in 2–4 days</Text>
                  </View>
                </View>

                {/* Remove */}
                <TouchableOpacity
                  onPress={() => removeItem(item.id)}
                  style={styles.removeBtn}
                >
                  <Ionicons name="trash-outline" size={24} color="#ff3e3e" />
                </TouchableOpacity>
              </View>
            </Glass>
          </MotiView>
        ))}

        {/* Savings */}
        <Glass style={styles.savingsCard}>
          <Ionicons name="pricetag-outline" size={20} color={colors.primary} />
          <Text style={styles.savingsText}>
            You saved{" "}
            <Text style={styles.savingsHighlight}>₹120</Text> on this order 🎉
          </Text>
        </Glass>

        {/* Summary */}
        <Glass style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Price Details</Text>

          <View style={styles.summaryRow}>
            <Text style={styles.label}>Subtotal</Text>
            <Text style={styles.value}>₹{total}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.label}>Delivery Fee</Text>
            <Text style={styles.free}>FREE</Text>
          </View>

          <View style={styles.summaryLine} />

          <View style={styles.summaryRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>₹{total}</Text>
          </View>
        </Glass>
      </ScrollView>

      {/* Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomLeft}>
          <Text style={styles.bottomLabel}>Total</Text>
          <Text style={styles.bottomAmount}>₹{total}</Text>
        </View>

        <TouchableOpacity style={styles.checkoutBtn}>
          <Ionicons name="lock-closed-outline" size={20} color="#fff" />
          <Text style={styles.checkoutText}>Secure Checkout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },

  title: {
    fontSize: 28,
    fontWeight: "900",
    margin: 18,
    color: colors.textPrimary,
  },

  /* Cart Item */
  itemCard: {
    padding: 14,
    borderRadius: 22,
  },
  itemRow: {
    flexDirection: "row",
    gap: 16,
    alignItems: "center",
  },
  itemImg: {
    width: 85,
    height: 85,
    borderRadius: 18,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  itemInfo: {
    flex: 1,
    marginRight: 10,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "700",
    color: colors.textPrimary,
  },
  itemPrice: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: "900",
    color: colors.primary,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 12,
  },
  qtyBtn: {
    width: 34,
    height: 34,
    borderRadius: 18,
    borderWidth: 1.4,
    borderColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  qtyValue: {
    fontSize: 15,
    fontWeight: "800",
    minWidth: 22,
    textAlign: "center",
  },

  deliveryRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 10,
  },
  deliveryText: {
    fontSize: 12,
    color: "#666",
  },

  removeBtn: {
    padding: 6,
  },

  /* Savings Card */
  savingsCard: {
    marginHorizontal: 18,
    padding: 14,
    marginTop: 6,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 20,
  },
  savingsText: {
    fontSize: 14,
    color: colors.textPrimary,
  },
  savingsHighlight: {
    fontWeight: "900",
    color: colors.primary,
  },

  /* Summary */
  summaryCard: {
    marginHorizontal: 18,
    padding: 18,
    borderRadius: 20,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 10,
    color: colors.textPrimary,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  label: { fontSize: 14, color: "#666" },
  value: { fontSize: 15, fontWeight: "800" },
  free: { fontSize: 15, fontWeight: "900", color: "#2e7d32" },

  summaryLine: {
    height: 1,
    backgroundColor: "rgba(0,0,0,0.15)",
    marginVertical: 10,
  },

  totalLabel: {
    fontSize: 16,
    fontWeight: "900",
    color: colors.textPrimary,
  },
  totalValue: {
    fontSize: 18,
    fontWeight: "900",
    color: colors.primary,
  },

  /* Bottom Bar */
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#ffffffee",
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    elevation: 6,
    borderTopWidth: 1,
    borderColor: "rgba(0,0,0,0.1)",
  },
  bottomLeft: {
    flexDirection: "column",
  },
  bottomLabel: { fontSize: 13, color: "#777" },
  bottomAmount: {
    fontSize: 22,
    fontWeight: "900",
    color: colors.textPrimary,
  },
  checkoutBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 26,
    paddingVertical: 14,
    borderRadius: 999,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  checkoutText: {
    color: "#fff",
    fontWeight: "900",
    fontSize: 16,
  },
});
