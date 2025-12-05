// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import { MotiView } from "moti";
// import React from "react";
// import {
//     Platform,
//     SafeAreaView,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import { categories } from "../data/categories";
// import colors from "../src/constants/colors";

// // Generate a random icon for each category
// const icons = [
//   "pricetag", "shirt", "desktop", "phone-portrait", "gift",
//   "leaf", "home", "bicycle", "albums", "bag", "cart",
// ];

// export default function CategoriesScreen() {
//   return (
//     <SafeAreaView style={styles.screen}>
//       <ScrollView showsVerticalScrollIndicator={false}>
//         {/* 🔍 SEARCH BAR */}
//         <View style={styles.searchWrapper}>
//           <Ionicons name="search" size={20} color="#666" />
//           <TextInput
//             placeholder="Search categories..."
//             placeholderTextColor="#999"
//             style={styles.searchInput}
//           />
//         </View>

//         {/* FILTERS BAR */}
//         <ScrollView
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           contentContainerStyle={styles.filterRow}
//         >
//           {["All", "Popular", "New", "Trending"].map((f, index) => (
//             <LinearGradient
//               key={index}
//               colors={["#ffffff", "#f3f3f3"]}
//               style={styles.filterChip}
//             >
//               <Text style={styles.filterText}>{f}</Text>
//             </LinearGradient>
//           ))}
//         </ScrollView>

//         <Text style={styles.title}>All Categories</Text>

//         <View style={styles.grid}>
//           {categories.map((cat, index) => (
//             <MotiView
//               key={cat.id}
//               from={{ opacity: 0, translateY: 25, scale: 0.9 }}
//               animate={{ opacity: 1, translateY: 0, scale: 1 }}
//               transition={{ delay: index * 120 }}
//               style={{ width: "47%" }}
//             >
//               <TouchableOpacity activeOpacity={0.85} style={styles.touch}>
//                 <LinearGradient
//                   colors={["rgba(255,255,255,0.25)", "rgba(255,255,255,0.12)"]}
//                   style={styles.box}
//                 >
//                   {/* GLASS BORDER */}
//                   <View style={styles.glassBorder} />

//                   {/* ICON */}
//                   <View style={styles.iconWrapper}>
//                     <Ionicons
//                       name={icons[index % icons.length]}
//                       size={30}
//                       color={colors.primary}
//                     />
//                   </View>

//                   {/* NAME */}
//                   <Text style={styles.name} numberOfLines={1}>
//                     {cat.name}
//                   </Text>
//                 </LinearGradient>
//               </TouchableOpacity>
//             </MotiView>
//           ))}
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   screen: {
//     flex: 1,
//     backgroundColor: colors.background,
//   },

//   /* Search Bar */
//   searchWrapper: {
//     marginTop: 20,
//     marginHorizontal: 16,
//     flexDirection: "row",
//     alignItems: "center",
//     backgroundColor: "#fff",
//     borderRadius: 14,
//     paddingHorizontal: 14,
//     paddingVertical: Platform.OS === "ios" ? 10 : 8,
//     shadowColor: "#000",
//     shadowOpacity: 0.07,
//     shadowRadius: 5,
//     elevation: 2,
//     borderWidth: 0.2,
//     borderColor: "#ddd",
//   },
//   searchInput: {
//     flex: 1,
//     marginLeft: 8,
//     fontSize: 14,
//     color: colors.textPrimary,
//   },

//   /* Filter Chips */
//   filterRow: {
//     paddingHorizontal: 16,
//     gap: 10,
//     marginTop: 14,
//   },
//   filterChip: {
//     paddingVertical: 8,
//     paddingHorizontal: 16,
//     borderRadius: 20,
//     shadowColor: "#000",
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   filterText: {
//     fontSize: 12,
//     fontWeight: "700",
//     color: colors.textPrimary,
//   },

//   /* Title */
//   title: {
//     fontSize: 24,
//     fontWeight: "900",
//     marginVertical: 16,
//     marginHorizontal: 16,
//     color: colors.textPrimary,
//   },

//   /* Grid */
//   grid: {
//     flexDirection: "row",
//     flexWrap: "wrap",
//     gap: 16,
//     paddingHorizontal: 16,
//     paddingBottom: 40,
//   },

//   touch: {
//     width: "100%",
//   },

//   /* Category Glass Box */
//   box: {
//     borderRadius: 18,
//     paddingVertical: 26,
//     alignItems: "center",
//     justifyContent: "center",
//     overflow: "hidden",

//     // Soft glass background
//     borderWidth: 1.2,
//     borderColor: "rgba(255,255,255,0.34)",
//     backdropFilter: "blur(14px)", // iOS effect in RN

//     shadowColor: "#000",
//     shadowOpacity: 0.08,
//     shadowRadius: 10,
//     elevation: 4,
//   },

//   /* Glass border glow */
//   glassBorder: {
//     ...StyleSheet.absoluteFillObject,
//     borderRadius: 18,
//     borderWidth: 1.3,
//     borderColor: "rgba(255,255,255,0.4)",
//   },

//   iconWrapper: {
//     width: 55,
//     height: 55,
//     borderRadius: 30,
//     backgroundColor: "rgba(255,255,255,0.75)",
//     alignItems: "center",
//     justifyContent: "center",
//     marginBottom: 10,
//   },

//   name: {
//     fontSize: 14,
//     fontWeight: "700",
//     color: colors.textPrimary,
//     textAlign: "center",
//   },
// });
