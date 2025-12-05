// import { useRouter } from "expo-router";
// import React, { useState } from "react";
// import {
//     SafeAreaView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import colors from "../src/constants/colors";

// export default function LoginScreen() {
//   const router = useRouter();
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   return (
//     <SafeAreaView style={styles.screen}>
//       <View style={styles.container}>
        
//         <Text style={styles.title}>Login</Text>
//         <Text style={styles.subtitle}>Access your account</Text>

//         <View style={{ marginTop: 24 }}>
//           <Text style={styles.label}>Email</Text>
//           <TextInput
//             placeholder="you@example.com"
//             placeholderTextColor="#999"
//             style={styles.input}
//             value={email}
//             onChangeText={setEmail}
//           />

//           <Text style={[styles.label, { marginTop: 16 }]}>Password</Text>
//           <TextInput
//             placeholder="••••••••"
//             placeholderTextColor="#999"
//             style={styles.input}
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//           />

//           <TouchableOpacity
//             onPress={() => router.push("/forgot")}
//             style={styles.forgotWrapper}
//           >
//             <Text style={styles.forgotText}>Forgot password?</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={styles.primaryButton}
//           onPress={() => router.replace("/home")}
//         >
//           <Text style={styles.primaryButtonText}>Login</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.footer}
//           onPress={() => router.push("/signup")}
//         >
//           <Text style={styles.footerText}>
//             Don’t have an account?{" "}
//             <Text style={{ color: colors.primary, fontWeight: "600" }}>
//               Sign Up
//             </Text>
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: colors.background },
//   container: { flex: 1, padding: 24, paddingTop: 80 },

//   title: { fontSize: 28, fontWeight: "800", color: colors.textPrimary },
//   subtitle: { fontSize: 14, color: colors.textSecondary, marginTop: 6 },

//   label: { fontSize: 13, color: colors.textSecondary, marginBottom: 6 },
//   input: {
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: colors.border,
//     padding: 12,
//     fontSize: 14,
//   },
//   forgotWrapper: { alignItems: "flex-end", marginTop: 6 },
//   forgotText: { fontSize: 12, color: colors.primary },

//   primaryButton: {
//     marginTop: 28,
//     backgroundColor: colors.primary,
//     paddingVertical: 12,
//     borderRadius: 999,
//     alignItems: "center",
//   },
//   primaryButtonText: { color: "#FFF", fontWeight: "700", fontSize: 15 },

//   footer: { marginTop: "auto", alignItems: "center" },
//   footerText: { fontSize: 13, color: colors.textSecondary },
// });
