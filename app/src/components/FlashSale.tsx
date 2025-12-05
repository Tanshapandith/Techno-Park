import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../constants/colors";

export default function FlashSale() {
  return (
    <View style={styles.banner}>
      {/* LEFT SIDE TEXT */}
      <View style={styles.left}>
        <Text style={styles.flashText}>🔥 Flash Sale</Text>
        <Text style={styles.bigTitle}>Up to 40% OFF</Text>
        <Text style={styles.subText}>Limited time offer on top products</Text>

        <TouchableOpacity style={styles.shopBtn}>
          <Text style={styles.shopBtnText}>Shop Now</Text>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* RIGHT SIDE PRODUCT IMAGE */}
      <Image
        source="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone15promax-natural-select-202309?wid=940&hei=1112&fmt=png-alpha&qlt=80"
        style={styles.productImg}
        contentFit="contain"
      />

      {/* DISCOUNT BADGE */}
      <View style={styles.discountBadge}>
        <Text style={styles.discountText}>40% OFF</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.primary,
    marginHorizontal: 16,
    marginTop: 20,
    borderRadius: 22,
    flexDirection: "row",
    padding: 18,
    alignItems: "center",
    overflow: "hidden",
  },

  left: { flex: 1 },

  flashText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
    opacity: 0.9,
  },

  bigTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "900",
    marginTop: 2,
  },

  subText: {
    color: "#fefefe",
    marginTop: 4,
    fontSize: 12,
    opacity: 0.85,
  },

  shopBtn: {
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "#ffffff40",
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  shopBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },

  productImg: {
    width: 120,
    height: 120,
    marginLeft: 10,
  },

  discountBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "#ff3e3e",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },

  discountText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "900",
  },
});
