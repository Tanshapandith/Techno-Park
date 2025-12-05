import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../constants/colors";

export default function ProductCard({ product, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.9}>
      <Image source={{ uri: product.thumbnail || product.image }} style={styles.img} />

      {/* Badges */}
      <View style={styles.badgeContainer}>
        {product.isBestSeller && (
          <View style={[styles.badge, { backgroundColor: "#E53935" }]}>
            <Text style={styles.badgeText}>BEST</Text>
          </View>
        )}
        {product.isNew && (
          <View style={[styles.badge, { backgroundColor: "#007aff" }]}>
            <Text style={styles.badgeText}>NEW</Text>
          </View>
        )}
      </View>

      <Text numberOfLines={2} style={styles.name}>
        {product.name}
      </Text>

      <Text style={styles.brand}>{product.brand}</Text>

      {/* Rating */}
      <View style={styles.ratingRow}>
        <Ionicons name="star" size={14} color="#FFD700" />
        <Text style={styles.ratingText}>{product.rating}</Text>
        <Text style={styles.reviewText}>({product.reviews})</Text>
      </View>

      {/* Price */}
      <View style={styles.priceRow}>
        <Text style={styles.price}>₹{product.price}</Text>

        {product.oldPrice && (
          <Text style={styles.oldPrice}>₹{product.oldPrice}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "47%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.08)",
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  img: {
    width: "100%",
    height: 120,
    borderRadius: 12,
  },
  badgeContainer: { position: "absolute", top: 10, left: 10, flexDirection: "row" },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginRight: 4,
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "700" },

  name: { fontSize: 13, fontWeight: "700", marginTop: 8, color: "#222" },

  brand: { color: "#777", fontSize: 11 },

  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  ratingText: { marginLeft: 4, fontWeight: "700", fontSize: 12 },
  reviewText: { marginLeft: 4, fontSize: 11, color: "#888" },

  priceRow: { flexDirection: "row", alignItems: "center", marginTop: 8, gap: 6 },
  price: { fontSize: 16, fontWeight: "800", color: colors.primary },
  oldPrice: { fontSize: 12, color: "#999", textDecorationLine: "line-through" },
});
