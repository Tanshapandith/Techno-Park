// import { Ionicons } from "@expo/vector-icons";
// import { useRouter } from "expo-router";
// import React, { useEffect, useRef, useState } from "react";
// import {
//   Animated,
//   Dimensions,
//   Image,
//   SafeAreaView,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// import { products } from "../data/products";
// import FlashSale from "../src/components/FlashSale";
// import HomeHeader from "../src/components/HomeHeader";
// import colors from "../src/constants/colors";

// const SCREEN_WIDTH = Dimensions.get("window").width;

// export default function HomeScreen() {
//   const router = useRouter();
//   const scrollY = useRef(new Animated.Value(0)).current;

//   const sliderRef = useRef<ScrollView | null>(null);
//   const [activeSlide, setActiveSlide] = useState(0);

//   const sliderImages = [
//     "https://i.pinimg.com/1200x/51/a3/01/51a301dafb836a968f90d469a09abeed.jpg",
//     "https://i.pinimg.com/736x/71/7b/c2/717bc2960281c66df663de0ce1748e40.jpg",
//     "https://i.pinimg.com/736x/a9/ec/d4/a9ecd43816fa2b49c61ee081c9bac59e.jpg",
//   ];

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setActiveSlide((prev) => {
//         const next = (prev + 1) % sliderImages.length;
//         sliderRef.current?.scrollTo({ x: next * SCREEN_WIDTH, animated: true });
//         return next;
//       });
//     }, 3200);
//     return () => clearInterval(interval);
//   }, []);

//   const popular = products.slice(0, 6);

//   return (
//     <SafeAreaView style={styles.screen}>
//       <HomeHeader scrollY={scrollY} />

//       <Animated.ScrollView
//         showsVerticalScrollIndicator={false}
//         stickyHeaderIndices={[4]}
//         onScroll={Animated.event(
//           [{ nativeEvent: { contentOffset: { y: scrollY } } }],
//           { useNativeDriver: false }
//         )}
//         contentContainerStyle={{ paddingBottom: 120 }}
//       >
//         {/* Slider */}
//         <ScrollView
//           ref={sliderRef}
//           horizontal
//           pagingEnabled
//           showsHorizontalScrollIndicator={false}
//           style={styles.sliderContainer}
//         >
//           {sliderImages.map((img, idx) => (
//             <View key={idx} style={styles.sliderItem}>
//               <Image source={{ uri: img }} style={styles.sliderImage} />
//             </View>
//           ))}
//         </ScrollView>

//         <View style={styles.dotsRow}>
//           {sliderImages.map((_, idx) => (
//             <View key={idx} style={[styles.dot, idx === activeSlide && styles.dotActive]} />
//           ))}
//         </View>

//         {/* Category Shortcuts */}
//         <View style={styles.categoryContainer}>
//           {[
//             { name: "Laptop", icon: "laptop-outline" },
//             { name: "Mobile", icon: "phone-portrait-outline" },
//             { name: "Headset", icon: "headset-outline" },
//             { name: "Camera", icon: "camera-outline" },
//           ].map((item, i) => (
//             <TouchableOpacity key={i} style={styles.categoryItem}>
//               <View style={styles.categoryIconWrapperEnhanced}>
//                 <Ionicons name={item.icon} size={22} color={colors.primary} />
//               </View>
//               <Text style={styles.categoryText}>{item.name}</Text>
//             </TouchableOpacity>
//           ))}
//         </View>

//         {/* Flash Sale Banner */}
//         <FlashSale />

//         {/* Tabs */}
//         <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabRow}>
//           {["All", "Popular", "Latest", "New"].map((t, i) => {
//             const active = i === 0;
//             return (
//               <TouchableOpacity key={i} style={[styles.tabBox, active && styles.tabBoxActive]}>
//                 <Text style={[styles.tabBoxText, active && styles.tabBoxTextActive]}>{t}</Text>
//               </TouchableOpacity>
//             );
//           })}
//         </ScrollView>

//         {/* Popular Section - DOWNWARD SCROLL */}
//         <View style={styles.popularWrapper}>
//           <Text style={styles.popularTitle}>Popular Products</Text>

//           <View style={styles.popularGrid}>
//             {popular.map((p, index) => (
//               <TouchableOpacity
//                 key={p.id}
//                 onPress={() => router.push(`/product/${p.id}`)}
//                 style={styles.popularCard}
//               >
//                 <Image source={{ uri: p.thumbnail || p.image }} style={styles.popularImage} />
//                 <Text numberOfLines={2} style={styles.popularName}>{p.name}</Text>
//                 <Text style={styles.popularPrice}>₹{p.price}</Text>
//               </TouchableOpacity>
//             ))}
//           </View>
//         </View>
//       </Animated.ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: "#f8f9fb" },

//   sliderContainer: { marginTop: 10 },
//   sliderItem: { width: SCREEN_WIDTH, alignItems: "center" },
//   sliderImage: {
//     width: SCREEN_WIDTH - 28,
//     height: 180,
//     borderRadius: 18,
//     borderWidth: 1,
//     borderColor: "#eee",
//     shadowColor: "#000",
//     shadowOpacity: 0.12,
//     shadowRadius: 10,
//   },

//   dotsRow: { flexDirection: "row", justifyContent: "center", marginTop: 10, gap: 6 },
//   dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: "#c9c9c9" },
//   dotActive: { width: 22, backgroundColor: colors.primary },

//   categoryContainer: {
//     marginTop: 20,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     paddingHorizontal: 22,
//   },
//   categoryItem: { alignItems: "center" },

//   categoryIconWrapperEnhanced: {
//     width: 54,
//     height: 54,
//     borderRadius: 18,
//     backgroundColor: "#fff",
//     justifyContent: "center",
//     alignItems: "center",
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 6,
//     elevation: 3,
//   },

//   categoryText: { marginTop: 6, fontSize: 12, fontWeight: "600", color: "#444" },

//   tabRow: { flexDirection: "row", paddingHorizontal: 16, gap: 10, marginVertical: 20 },
//   tabBox: {
//     paddingHorizontal: 18,
//     height: 38,
//     borderRadius: 12,
//     backgroundColor: "#fff",
//     justifyContent: "center",
//     borderWidth: 1,
//     borderColor: "rgba(0,0,0,0.1)",
//   },
//   tabBoxActive: {
//     backgroundColor: colors.primary,
//     borderColor: colors.primary,
//     shadowColor: colors.primary,
//     shadowOpacity: 0.25,
//     shadowRadius: 8,
//   },
//   tabBoxText: { fontSize: 12, fontWeight: "600", color: "#444" },
//   tabBoxTextActive: { color: "#fff", fontWeight: "700" },

//   /* Popular Grid (Downward Scroll) */
//   popularWrapper: { paddingHorizontal: 16, marginTop: 10 },
//   popularTitle: {
//     fontSize: 20,
//     fontWeight: "900",
//     marginBottom: 12,
//     color: "#222",
//   },

//   popularGrid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 16,
//   },

//   popularCard: {
//     width: "47%",
//     backgroundColor: "#fff",
//     padding: 10,
//     borderRadius: 14,
//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 6,
//     elevation: 3,
//   },

//   popularImage: {
//     width: "100%",
//     height: 120,
//     borderRadius: 12,
//   },

//   popularName: {
//     marginTop: 6,
//     fontWeight: "600",
//     color: "#333",
//     fontSize: 12,
//   },

//   popularPrice: {
//     marginTop: 4,
//     fontSize: 15,
//     fontWeight: "900",
//     color: colors.primary,
//   },
// });



import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { products } from "../data/products";
import FlashSale from "../src/components/FlashSale";
import HomeHeader from "../src/components/HomeHeader";
import colors from "../src/constants/colors";

const SCREEN_WIDTH = Dimensions.get("window").width;

export default function HomeScreen() {
  const router = useRouter();
  const scrollY = useRef(new Animated.Value(0)).current;

  const sliderRef = useRef<ScrollView | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const sliderImages = [
    "https://i.pinimg.com/1200x/51/a3/01/51a301dafb836a968f90d469a09abeed.jpg",
    "https://i.pinimg.com/736x/71/7b/c2/717bc2960281c66df663de0ce1748e40.jpg",
    "https://i.pinimg.com/736x/a9/ec/d4/a9ecd43816fa2b49c61ee081c9bac59e.jpg",
  ];

  // Auto-slider
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => {
        const next = (prev + 1) % sliderImages.length;
        sliderRef.current?.scrollTo({ x: next * SCREEN_WIDTH, animated: true });
        return next;
      });
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const popular = products.slice(0, 6);

  return (
    <SafeAreaView style={styles.screen}>
      <HomeHeader scrollY={scrollY} />

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[4]}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        {/* Slider */}
        <ScrollView
          ref={sliderRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          style={styles.sliderContainer}
        >
          {sliderImages.map((img, idx) => (
            <View key={idx} style={styles.sliderItem}>
              <Image source={{ uri: img }} style={styles.sliderImage} />
            </View>
          ))}
        </ScrollView>

        <View style={styles.dotsRow}>
          {sliderImages.map((_, idx) => (
            <View
              key={idx}
              style={[styles.dot, idx === activeSlide && styles.dotActive]}
            />
          ))}
        </View>

        {/* Category Shortcuts */}
        <View style={styles.categoryContainer}>
          {[
            { name: "Laptop", icon: "laptop-outline" },
            { name: "Mobile", icon: "phone-portrait-outline" },
            { name: "Headset", icon: "headset-outline" },
            { name: "Camera", icon: "camera-outline" },
          ].map((item, i) => (
            <TouchableOpacity key={i} style={styles.categoryItem}>
              <View style={styles.categoryIconWrapperEnhanced}>
                <Ionicons name={item.icon} size={22} color={colors.primary} />
              </View>
              <Text style={styles.categoryText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Flash Sale Banner */}
        <FlashSale />

        {/* Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabRow}
        >
          {["All", "Popular", "Latest", "New"].map((t, i) => {
            const active = i === 0;
            return (
              <TouchableOpacity
                key={i}
                style={[styles.tabBox, active && styles.tabBoxActive]}
              >
                <Text
                  style={[
                    styles.tabBoxText,
                    active && styles.tabBoxTextActive,
                  ]}
                >
                  {t}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Popular Section (2-column downward grid) */}
        <View style={styles.popularWrapper}>
          <Text style={styles.popularTitle}>Popular Products</Text>

          <View style={styles.popularGrid}>
            {popular.map((p) => (
              <TouchableOpacity
                key={p.id}
                onPress={() => router.push(`/product/${p.id}`)}
                style={styles.popularCard}
              >
                <Image
                  source={{uri:  p.image ||  p.thumbnail  }}
                  style={styles.popularImage}
                />

                <Text numberOfLines={2} style={styles.popularName}>
                  {p.name}
                </Text>

                <Text style={styles.popularBrand}>{p.brand}</Text>

                <Text style={styles.popularPrice}>₹{p.price}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#f8f9fb" },

  /* Slider */
  sliderContainer: { marginTop: 10 },
  sliderItem: { width: SCREEN_WIDTH, alignItems: "center" },
  sliderImage: {
    width: SCREEN_WIDTH - 28,
    height: 180,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#eee",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 3,
  },

  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#c9c9c9",
  },
  dotActive: { width: 22, backgroundColor: colors.primary },

  /* Category */
  categoryContainer: {
    marginTop: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 22,
  },
  categoryItem: { alignItems: "center" },

  categoryIconWrapperEnhanced: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },

  categoryText: {
    marginTop: 6,
    fontSize: 12,
    fontWeight: "600",
    color: "#444",
  },

  /* Tabs */
  tabRow: {
    flexDirection: "row",
    paddingHorizontal: 16,
    gap: 10,
    marginVertical: 20,
  },

  tabBox: {
    paddingHorizontal: 18,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#fff",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.1)",
  },
  tabBoxActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },

  tabBoxText: { fontSize: 12, fontWeight: "600", color: "#444" },
  tabBoxTextActive: { color: "#fff", fontWeight: "700" },

  /* Popular (2-column grid) */
  popularWrapper: { paddingHorizontal: 16, marginTop: 10 },
  popularTitle: {
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 12,
    color: "#222",
  },

  popularGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 16,
  },

  popularCard: {
    width: "47%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },

  popularImage: {
    width: "100%",
    height: 120,
    borderRadius: 12,
    marginBottom: 8,
  },

  popularName: {
    fontSize: 13,
    fontWeight: "700",
    color: "#333",
  },

  popularBrand: {
    fontSize: 11,
    color: "#777",
    marginTop: 2,
  },

  popularPrice: {
    fontSize: 15,
    fontWeight: "900",
    color: colors.primary,
    marginTop: 6,
  },
});
