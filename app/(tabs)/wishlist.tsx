import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { MotiView } from "moti";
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


const mockWishlist = [
  {
    id: "m1",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    price: 99999,
    oldPrice: 119999,
    rating: 4.8,
    isBestSeller: true,
    isNew: true,
    image:
      "https://i.pinimg.com/736x/c7/5d/ef/c75defe815ac8ef2ee98ce189705af52.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/c7/5d/ef/c75defe815ac8ef2ee98ce189705af52.jpg",
  },
  {
    id: "m2",
    name: "Apple iPhone 15 Pro Max",
    brand: "Apple",
    price: 129999,
    oldPrice: 149999,
    rating: 4.9,
    isBestSeller: true,
    image:
      "https://i.pinimg.com/1200x/f5/4c/ff/f54cff8b9e22053801ee49659684b9a7.jpg",
    thumbnail:
      "https://i.pinimg.com/1200x/f5/4c/ff/f54cff8b9e22053801ee49659684b9a7.jpg",
  },
  {
    id: "m3",
    name: "Sony WH-1000XM4 Headphones",
    brand: "Sony",
    price: 12999,
    oldPrice: 15999,
    rating: 4.4,
    isNew: true,
    image:
      "https://i.pinimg.com/1200x/33/a5/da/33a5da242ad1d4fef75feee0e95f85b0.jpg",
    thumbnail:
      "https://i.pinimg.com/1200x/33/a5/da/33a5da242ad1d4fef75feee0e95f85b0.jpg",
  },
  {
    id: "m4",
    name: "MacBook Pro M3 16-inch",
    brand: "Apple",
    price: 249999,
    oldPrice: 279999,
    rating: 4.7,
    image:
      "https://i.pinimg.com/736x/20/4e/90/204e905bfc7f55c45f3a0eeddc2431c9.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/20/4e/90/204e905bfc7f55c45f3a0eeddc2431c9.jpg",
  },
  {
    id: "m5",
    name: "MacBook Pro M3 16-inch",
    brand: "Apple",
    price: 249999,
    oldPrice: 279999,
    rating: 4.7,
    image:
      "https://i.pinimg.com/1200x/33/66/f0/3366f0ca8a7fce35e2a154065ee75da5.jpg",
    thumbnail:
      "https://i.pinimg.com/1200x/33/66/f0/3366f0ca8a7fce35e2a154065ee75da5.jpg",
  },
  {
    id: "m6",
    name: "MacBook Pro M3 16-inch",
    brand: "Apple",
    price: 249999,
    oldPrice: 279999,
    rating: 4.7,
    image:
      "https://i.pinimg.com/736x/2f/7a/9f/2f7a9f2ae1af9975ae1fa22289048280.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/2f/7a/9f/2f7a9f2ae1af9975ae1fa22289048280.jpg",
  },
];

export default function WishlistScreen() {
  const [wishlist, setWishlist] = useState(mockWishlist);

  const removeFromWishlist = (id: string) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Your Wishlist</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {wishlist.length === 0 && (
          <View style={styles.emptyWrapper}>
            <Ionicons name="heart-outline" size={60} color="#bbb" />
            <Text style={styles.emptyText}>Your wishlist is empty</Text>
          </View>
        )}

        <View style={styles.grid}>
          {wishlist.map((p, index) => (
            <MotiView
              key={p.id}
              from={{ opacity: 0, translateY: 20, scale: 0.95 }}
              animate={{ opacity: 1, translateY: 0, scale: 1 }}
              transition={{ delay: index * 80 }}
              style={styles.card}
            >
              {/* Product Image */}
              <View style={styles.imageWrapper}>
                <Image
                  source={p.thumbnail || p.image}
                  style={styles.image}
                  contentFit="cover"
                />

                {/* Floating Remove Button */}
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => removeFromWishlist(p.id)}
                >
                  <Ionicons name="close" size={20} color="#fff" />
                </TouchableOpacity>

                {/* Badges */}
                {p.isBestSeller && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>Best Seller</Text>
                  </View>
                )}

                {p.isNew && (
                  <View style={[styles.badge, { backgroundColor: "#009fb7" }]}>
                    <Text style={styles.badgeText}>New</Text>
                  </View>
                )}
              </View>

              {/* Info Section */}
              <View style={styles.info}>
                <Text style={styles.name} numberOfLines={2}>
                  {p.name}
                </Text>

                <Text style={styles.brand}>{p.brand}</Text>

                <View style={styles.priceRow}>
                  <Text style={styles.price}>₹{p.price}</Text>

                  {p.oldPrice && (
                    <Text style={styles.oldPrice}>₹{p.oldPrice}</Text>
                  )}
                </View>

                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text style={styles.rating}>{p.rating}</Text>
                </View>
              </View>
            </MotiView>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* STYLES */
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },

  title: {
    fontSize: 28,
    fontWeight: "900",
    margin: 18,
    color: colors.textPrimary,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    paddingHorizontal: 18,
    paddingBottom: 120,
  },

  card: {
    width: "47%",
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.35)",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 5,
  },

  imageWrapper: {
    position: "relative",
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 150,
  },

  removeBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.55)",
    padding: 6,
    borderRadius: 18,
  },

  badge: {
    position: "absolute",
    top: 10,
    left: 10,
    backgroundColor: colors.primary,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    opacity: 0.95,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "800",
  },

  info: {
    padding: 12,
    gap: 4,
  },
  name: {
    fontSize: 14,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  brand: {
    fontSize: 11,
    color: "#666",
    marginBottom: 4,
  },

  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: "900",
    color: colors.primary,
  },
  oldPrice: {
    fontSize: 11,
    textDecorationLine: "line-through",
    color: "#999",
  },

  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 6,
  },
  rating: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.textPrimary,
  },

  emptyWrapper: {
    alignItems: "center",
    marginTop: 80,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 17,
    fontWeight: "800",
    color: "#777",
  },
});
