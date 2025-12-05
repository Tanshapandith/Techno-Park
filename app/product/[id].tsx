import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { products } from "../data/products";
import colors from "../src/constants/colors";

const { width } = Dimensions.get("window");

export default function ProductDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={{ fontSize: 18 }}>Product not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* ------------------- IMAGE CAROUSEL ------------------- */}
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        style={styles.carousel}
      >
        {[product.image, product.thumbnail].map((img, index) => (
          <Image key={index} source={{ uri: img }} style={styles.heroImage} />
        ))}
      </ScrollView>

      {/* Thumbnails */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.thumbRow}
      >
        {[product.image, product.thumbnail].map((img, index) => (
          <Image key={index} source={{ uri: img }} style={styles.thumb} />
        ))}
      </ScrollView>

      {/* ------------------- CONTENT ------------------- */}
      <ScrollView style={styles.content}>

        <Text style={styles.brand}>{product.brand}</Text>
        <Text style={styles.title}>{product.name}</Text>

        {/* Rating */}
        <View style={styles.ratingRow}>
          <View style={styles.ratingBox}>
            <Text style={styles.ratingText}>{product.rating}</Text>
            <Ionicons name="star" size={14} color="#fff" />
          </View>
          <Text style={styles.reviewText}>{product.reviews} reviews</Text>
        </View>

        {/* Price */}
        <View style={styles.priceRow}>
          <Text style={styles.price}>₹{product.price}</Text>

          {product.oldPrice && (
            <Text style={styles.oldPrice}>₹{product.oldPrice}</Text>
          )}

          {product.discount && (
            <Text style={styles.discount}>-{product.discount}%</Text>
          )}
        </View>

        {/* EMI + Stock */}
        <View style={styles.infoRow}>
          <Text style={styles.infoText}>EMI: {product.emi ? "Available" : "Not available"}</Text>
          <Text style={styles.stock}>{product.stock}</Text>
        </View>

        {/* Delivery */}
        <View style={styles.deliveryBox}>
          <Ionicons name="bicycle-outline" size={20} color={colors.primary} />
          <Text style={styles.deliveryText}>{product.delivery}</Text>
        </View>

        {/* Colors */}
        {product.colors && (
          <>
            <Text style={styles.sectionTitle}>Available Colors</Text>
            <View style={styles.colorRow}>
              {product.colors.map((c, i) => (
                <View key={i} style={[styles.colorDot, { backgroundColor: c }]} />
              ))}
            </View>
          </>
        )}

        {/* Highlights */}
        <Text style={styles.sectionTitle}>Highlights</Text>
        {product.highlights.map((item, i) => (
          <View key={i} style={styles.bulletRow}>
            <Ionicons name="checkmark-circle" size={16} color={colors.primary} />
            <Text style={styles.bulletText}>{item}</Text>
          </View>
        ))}

        {/* Specifications */}
        <Text style={styles.sectionTitle}>Specifications</Text>
        {Object.entries(product.specs).map(([key, value], index) => (
          <View key={index} style={styles.specRow}>
            <Text style={styles.specKey}>{key}</Text>
            <Text style={styles.specValue}>{value}</Text>
          </View>
        ))}

        <View style={{ height: 140 }} />
      </ScrollView>

      {/* ------------------- BOTTOM BUTTONS ------------------- */}
      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.cartBtn}>
          <Ionicons name="cart-outline" size={22} color="#fff" />
          <Text style={styles.cartText}>Add to Cart</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buyBtn}>
          <Text style={styles.buyText}>Buy Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ------------------- STYLES ------------------- */
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8f9fb" },

  /* IMAGE */
  carousel: { backgroundColor: "#fff" },
  heroImage: {
    width,
    height: 320,
    resizeMode: "contain",
  },

  thumbRow: {
    flexDirection: "row",
    paddingVertical: 8,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
  },
  thumb: {
    width: 70,
    height: 70,
    marginRight: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  /* CONTENT */
  content: { padding: 16 },
  brand: {
    fontSize: 14,
    color: "#777",
    fontWeight: "600",
  },
  title: {
    fontSize: 20,
    fontWeight: "900",
    marginTop: 4,
    color: "#222",
  },

  /* Rating */
  ratingRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  ratingBox: {
    flexDirection: "row",
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    alignItems: "center",
  },
  ratingText: { color: "#fff", marginRight: 4, fontWeight: "700" },
  reviewText: { marginLeft: 8, color: "#666", fontSize: 13 },

  /* Price */
  priceRow: { flexDirection: "row", alignItems: "center", marginTop: 14, gap: 10 },
  price: { fontSize: 24, fontWeight: "900", color: colors.primary },
  oldPrice: {
    textDecorationLine: "line-through",
    color: "#777",
    fontSize: 16,
  },
  discount: {
    color: "green",
    fontWeight: "700",
  },

  infoRow: {
    flexDirection: "row",
    marginTop: 10,
    justifyContent: "space-between",
  },
  infoText: { color: "#444", fontSize: 13 },
  stock: { color: "green", fontSize: 13, fontWeight: "700" },

  deliveryBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
    gap: 10,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
  },
  deliveryText: { fontSize: 14, color: "#444", fontWeight: "600" },

  /* COLORS */
  sectionTitle: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: "800",
    color: "#222",
  },
  colorRow: { flexDirection: "row", gap: 12, marginTop: 8 },
  colorDot: {
    width: 26,
    height: 26,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "#ccc",
  },

  /* Highlights */
  bulletRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 8,
  },
  bulletText: { fontSize: 14, color: "#444" },

  /* Specs */
  specRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  specKey: { fontSize: 14, color: "#555" },
  specValue: { fontSize: 14, fontWeight: "600", color: "#222" },

  /* Bottom bar */
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    width,
    height: 90,
    backgroundColor: "#fff",
    flexDirection: "row",
    padding: 16,
    justifyContent: "space-between",
    alignItems: "center",
    borderTopColor: "#eee",
    borderTopWidth: 1,
  },
  cartBtn: {
    flexDirection: "row",
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    gap: 10,
    flex: 1,
    marginRight: 10,
  },
  cartText: { color: "#fff", fontWeight: "700", fontSize: 14 },

  buyBtn: {
    flex: 1,
    backgroundColor: "#000",
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buyText: { color: "#fff", fontSize: 14, fontWeight: "800" },

  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
