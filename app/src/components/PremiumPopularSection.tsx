import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
    FlatList,
    Image,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import colors from "../constants/colors";

export default function PremiumPopularSection({ title, products, onPressItem }) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>See All</Text>
        </TouchableOpacity>
      </View>

      {/* Product List */}
      <FlatList
        data={products}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingRight: 16 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => onPressItem(item)}
            activeOpacity={0.9}
            style={styles.card}
          >
            <Image source={{ uri: item.image }} style={styles.img} />

            {/* Badges */}
            {item.isBestSeller && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>BEST SELLER</Text>
              </View>
            )}

            {item.isNew && (
              <View style={[styles.badge, { backgroundColor: "#007aff" }]}>
                <Text style={styles.badgeText}>NEW</Text>
              </View>
            )}

            {/* Content */}
            <Text numberOfLines={2} style={styles.name}>
              {item.name}
            </Text>

            <Text style={styles.brand}>{item.brand}</Text>

            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color="#FFD700" />
              <Text style={styles.ratingText}>{item.rating}</Text>
              <Text style={styles.reviewText}>({item.reviews})</Text>
            </View>

            <View style={styles.priceRow}>
              <Text style={styles.price}>₹{item.price}</Text>

              {item.oldPrice && (
                <Text style={styles.oldPrice}>₹{item.oldPrice}</Text>
              )}
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  container: { marginTop: 22 },
  headerRow: {
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  title: { fontSize: 18, fontWeight: "800", color: colors.textPrimary },
  viewAll: { color: colors.primary, fontWeight: "700", fontSize: 12 },

  card: {
    width: 170,
    backgroundColor: "#fff",
    marginLeft: 16,
    borderRadius: 14,
    padding: 10,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.07)",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  img: {
    width: "100%",
    height: 120,
    borderRadius: 12,
  },

  badge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: "#E53935",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
  },

  name: {
    marginTop: 10,
    fontSize: 13,
    fontWeight: "600",
    color: "#222",
  },
  brand: {
    fontSize: 11,
    color: "#777",
    marginTop: 2,
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 6,
  },
  ratingText: { marginLeft: 4, fontWeight: "700", color: "#222" },
  reviewText: { marginLeft: 4, color: "#777", fontSize: 11 },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
    gap: 8,
  },
  price: { fontSize: 16, fontWeight: "800", color: colors.primary },
  oldPrice: {
    fontSize: 12,
    color: "#999",
    textDecorationLine: "line-through",
  },
});
