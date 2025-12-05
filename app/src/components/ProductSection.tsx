// src/components/ProductSection.tsx

import { Ionicons } from "@expo/vector-icons";
import { MotiView } from "moti";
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
import colors from "../constants/colors";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function ProductSection({
  title,
  products,
  onFilterPress,
  onPressItem,
  showFilter = true,
  horizontal = false,
}) {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>

        {showFilter && (
          <TouchableOpacity
            onPress={onFilterPress}
            activeOpacity={0.7}
            style={styles.filterButton}
          >
            <Ionicons name="options-outline" size={16} color={colors.primary} />
            <Text style={styles.filterText}>Filters</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* PRODUCT LIST */}
      {horizontal ? (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          {products.map((item, index) => (
            <MotiView
              key={item.id}
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: index * 90 }}
            >
              <TouchableOpacity
                style={styles.hCard}
                onPress={() => onPressItem(item)}
                activeOpacity={0.9}
              >
                {/* PRODUCT IMAGE */}
                <View style={styles.imageWrapper}>
                  <Image source={{ uri: item.image }} style={styles.hImage} />
                  {item.isBestSeller && (
                    <View style={styles.bestBadge}>
                      <Text style={styles.bestText}>BEST</Text>
                    </View>
                  )}
                </View>

                {/* NAME */}
                <Text numberOfLines={2} style={styles.name}>
                  {item.name}
                </Text>

                {/* BRAND */}
                <Text style={styles.brand}>{item.brand || "Brand"}</Text>

                {/* PRICE ROW */}
                <View style={styles.row}>
                  <Text style={styles.price}>₹{item.price}</Text>

                  {item.oldPrice && (
                    <Text style={styles.oldPrice}>₹{item.oldPrice}</Text>
                  )}
                </View>

                {/* RATING */}
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text style={styles.rating}>{item.rating}</Text>
                </View>
              </TouchableOpacity>
            </MotiView>
          ))}
        </ScrollView>
      ) : (
        // GRID VIEW
        <View style={styles.grid}>
          {products.map((item, index) => (
            <MotiView
              key={item.id}
              from={{ opacity: 0, translateY: 20 }}
              animate={{ opacity: 1, translateY: 0 }}
              transition={{ delay: index * 80 }}
            >
              <TouchableOpacity
                style={styles.card}
                onPress={() => onPressItem(item)}
                activeOpacity={0.9}
              >
                {/* IMAGE */}
                <View style={styles.imageWrapper}>
                  <Image source={{ uri: item.image }} style={styles.image} />

                  {item.discount && (
                    <View style={styles.discountBadge}>
                      <Ionicons name="pricetag-outline" size={12} color="#fff" />
                      <Text style={styles.discountText}>-{item.discount}%</Text>
                    </View>
                  )}

                  {item.isBestSeller && (
                    <View style={styles.bestBadge}>
                      <Text style={styles.bestText}>BEST</Text>
                    </View>
                  )}
                </View>

                {/* NAME */}
                <Text numberOfLines={2} style={styles.name}>
                  {item.name}
                </Text>

                {/* BRAND */}
                <Text style={styles.brand}>{item.brand || "Brand"}</Text>

                {/* PRICE */}
                <View style={styles.row}>
                  <Text style={styles.price}>₹{item.price}</Text>

                  {item.oldPrice && (
                    <Text style={styles.oldPrice}>₹{item.oldPrice}</Text>
                  )}
                </View>

                {/* RATING */}
                <View style={styles.ratingRow}>
                  <Ionicons name="star" size={14} color="#FFD700" />
                  <Text style={styles.rating}>{item.rating}</Text>
                </View>
              </TouchableOpacity>
            </MotiView>
          ))}
        </View>
      )}
    </View>
  );
}

/* ---------------------- STYLES ----------------------- */

const styles = StyleSheet.create({
  container: {
    marginTop: 26,
  },

  header: {
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  title: {
    fontSize: 20,
    fontWeight: "900",
    color: colors.textPrimary,
    letterSpacing: 0.4,
  },

  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    backgroundColor: "rgba(0,0,0,0.05)",
  },

  filterText: {
    color: colors.primary,
    fontWeight: "700",
    fontSize: 13,
  },

  /* GRID LIST */
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    gap: 16,
  },

  /* CARD MODERNIZED */
  card: {
    width: (SCREEN_WIDTH - 16 * 2 - 16) / 2,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  imageWrapper: {
    position: "relative",
  },

  image: {
    width: "100%",
    height: 170,
    backgroundColor: "#f0f0f0",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },

  /* Horizontal Cards */
  horizontalScroll: {
    paddingHorizontal: 16,
    gap: 14,
  },

  hCard: {
    width: 175,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.06)",
    overflow: "hidden",
    elevation: 3,
  },

  hImage: {
    width: "100%",
    height: 120,
  },

  /* TEXT */
  name: {
    fontSize: 13.5,
    fontWeight: "700",
    paddingHorizontal: 8,
    marginTop: 8,
    minHeight: 38,
    color: colors.textPrimary,
  },

  brand: {
    fontSize: 12,
    paddingHorizontal: 8,
    color: "#666",
    marginBottom: 4,
  },

  /* PRICE */
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    gap: 6,
  },

  price: {
    fontSize: 16,
    fontWeight: "900",
    color: colors.primary,
  },

  oldPrice: {
    fontSize: 12,
    textDecorationLine: "line-through",
    color: "#999",
  },

  /* RATING */
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    marginVertical: 10,
  },

  rating: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.textPrimary,
  },

  /* BADGES */
  bestBadge: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: colors.primary,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 50,
  },

  bestText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "800",
  },

  discountBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#ff5252",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 50,
  },

  discountText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "800",
  },
});
