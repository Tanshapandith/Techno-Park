// // import { useRouter } from "expo-router";
// // import { Bell, ShoppingCart } from "lucide-react-native";
// // import React from "react";
// // import {
// //     Animated,
// //     StyleSheet,
// //     TextInput,
// //     TouchableOpacity,
// //     View
// // } from "react-native";
// // import { SafeAreaView } from "react-native-safe-area-context";
// // import colors from "../constants/colors";

// // export default function HomeHeader({ scrollY }) {
// //   const router = useRouter();

  
// //   const headerHeight = scrollY.interpolate({
// //     inputRange: [0, 80],
// //     outputRange: [130, 70],
// //     extrapolate: "clamp",
// //   });

// //   const logoSize = scrollY.interpolate({
// //     inputRange: [0, 80],
// //     outputRange: [140, 90], 
// //     extrapolate: "clamp",
// //   });

// //   const searchMargin = scrollY.interpolate({
// //     inputRange: [0, 80],
// //     outputRange: [14, 4],
// //     extrapolate: "clamp",
// //   });

// //   return (
// //     <SafeAreaView edges={["top"]} style={{ width: "100%" }}>
// //   <Animated.View style={[styles.wrapper, { height: headerHeight }]}>
    
    
      
// //       {/* Top Row */}
// //       <View style={styles.row}>
// //         <Animated.Image
// //           source={require("../../../assets/technopark.jpg")}
// //           style={[styles.logoImage, { width: logoSize, height: logoSize }]}
// //           resizeMode="contain"
          
// //         />

// //         <View style={styles.rightIcons}>
// //           <TouchableOpacity style={styles.iconBox}>
// //             <Bell size={20} color={colors.primary} />
// //           </TouchableOpacity>

// //           <TouchableOpacity
// //             style={styles.iconBox}
// //             onPress={() => router.push("/cart")}
// //           >
// //             <ShoppingCart size={20} color={colors.primary} />
// //           </TouchableOpacity>
// //         </View>
// //       </View>

// //       {/* Search Bar */}
// //       <Animated.View style={[styles.searchBox, { marginTop: searchMargin }]}>
// //         <Bell size={18} color={colors.primary} />

// //         <TextInput
// //           placeholder="Search electronics..."
// //           placeholderTextColor="#999"
// //           style={styles.searchInput}
// //         />
// //       </Animated.View>
// // </Animated.View>
// //     </SafeAreaView>
  
// // );

// // }

// // const styles = StyleSheet.create({
// //   wrapper: {
// //   width: "100%",
// //   paddingHorizontal: 16,
// //   backgroundColor: colors.background,
// //   justifyContent: "flex-end",
// //   paddingBottom: 10,
// //   elevation: 2,
// //   zIndex: 50,
// // },



// //   row: {
// //     flexDirection: "row",
// //     justifyContent: "space-between",
// //     alignItems: "center",
// //   },

// //   logoImage: {
// //     width: 140,
// //     height: 140,
// //   },

// //   rightIcons: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     gap: 10,
// //   },

// //   iconBox: {
// //     width: 38,
// //     height: 38,
// //     borderRadius: 19,
// //     backgroundColor: "#FFF",
// //     borderWidth: 1,
// //     borderColor: colors.border,
// //     alignItems: "center",
// //     justifyContent: "center",
// //   },

// //   searchBox: {
// //     flexDirection: "row",
// //     alignItems: "center",
// //     paddingHorizontal: 12,
// //     paddingVertical: 10,
// //     backgroundColor: "#FFF",
// //     borderRadius: 10,
// //     borderWidth: 1,
// //     borderColor: colors.border,
// //     gap: 10,
// //   },

// //   searchInput: {
// //     flex: 1,
// //     fontSize: 14,
// //     color: colors.textPrimary,
// //   },
// // });


// import { Ionicons } from "@expo/vector-icons";
// import React from "react";
// import {
//   Animated,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import colors from "../constants/colors";

// export default function HomeHeader({ scrollY }) {
//   const headerTranslate = scrollY.interpolate({
//     inputRange: [0, 60],
//     outputRange: [0, -50],
//     extrapolate: "clamp",
//   });

//   return (
//     <Animated.View style={[styles.header, { transform: [{ translateY: headerTranslate }] }]}>
//       {/* TOP ROW */}
//       <View style={styles.topRow}>
//         <Text style={styles.logo}>TechnoPark</Text>

//         <View style={styles.iconRow}>
//           <TouchableOpacity style={styles.iconBtn}>
//             <Ionicons name="notifications-outline" size={22} color="#333" />
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.iconBtn}>
//             <Ionicons name="cart-outline" size={22} color="#333" />
//           </TouchableOpacity>
//         </View>
//       </View>

//       {/* SEARCH BAR */}
//       <View style={styles.searchBar}>
//         <Ionicons name="search" size={18} color="#999" />
//         <TextInput
//           placeholder="Search electronics..."
//           placeholderTextColor="#aaa"
//           style={styles.searchInput}
//         />
//       </View>
//     </Animated.View>
//   );
// }

// const styles = StyleSheet.create({
//   header: {
//     width: "100%",
//     paddingHorizontal: 16,
//     paddingTop: 15,
//     paddingBottom: 10,
//     backgroundColor: "#fff",
//     zIndex: 999,
//     elevation: 4,
//   },

//   topRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },

//   logo: {
//     fontSize: 22,
//     fontWeight: "900",
//     color: colors.primary,
//   },

//   iconRow: { flexDirection: "row", gap: 14 },

//   iconBtn: {
//     width: 40,
//     height: 40,
//     borderRadius: 12,
//     backgroundColor: "#f2f2f2",
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   searchBar: {
//     marginTop: 12,
//     flexDirection: "row",
//     backgroundColor: "#f2f2f2",
//     borderRadius: 12,
//     paddingHorizontal: 12,
//     alignItems: "center",
//   },

//   searchInput: {
//     marginLeft: 8,
//     paddingVertical: 8,
//     flex: 1,
//     fontSize: 14,
//     color: "#333",
//   },
// });


import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Animated,
  Image,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeHeader({ scrollY }) {
  const headerTranslate = scrollY.interpolate({
    inputRange: [0, 60],
    outputRange: [0, -50],
    extrapolate: "clamp",
  });

  return (
    <Animated.View
      style={[
        styles.header,
        { transform: [{ translateY: headerTranslate }] },
      ]}
    >
      {/* TOP ROW */}
      <View style={styles.topRow}>
        {/* LOGO IMAGE (instead of text) */}
        <Image
          source={require("../../../assets/technopark.jpg")}
          style={styles.logoImage}
          resizeMode="contain"
        />

        <View style={styles.iconRow}>
          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="notifications-outline" size={22} color="#333" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.iconBtn}>
            <Ionicons name="cart-outline" size={22} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      {/* SEARCH BAR */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#999" />
        <TextInput
          placeholder="Search electronics..."
          placeholderTextColor="#aaa"
          style={styles.searchInput}
        />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    paddingHorizontal: 16,
    paddingTop: 15,
    paddingBottom: 10,
    backgroundColor: "#fff",
    zIndex: 999,
    elevation: 4,
  },

  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  // LOGO IMAGE STYLE
  logoImage: {
    width: 120,
    height: 50,
  },

  iconRow: { flexDirection: "row", gap: 14 },

  iconBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#f2f2f2",
    justifyContent: "center",
    alignItems: "center",
  },

  searchBar: {
    marginTop: 12,
    flexDirection: "row",
    backgroundColor: "#f2f2f2",
    borderRadius: 12,
    paddingHorizontal: 12,
    alignItems: "center",
  },

  searchInput: {
    marginLeft: 8,
    paddingVertical: 8,
    flex: 1,
    fontSize: 14,
    color: "#333",
  },
});
