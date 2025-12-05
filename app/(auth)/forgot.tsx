// import { useRouter } from "expo-router";
// import React, { useState } from "react";
// import {
//   SafeAreaView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import colors from "../src/constants/colors";

// export default function ForgotPasswordScreen() {
//   const router = useRouter();
//   const [email, setEmail] = useState("");

//   return (
//     <SafeAreaView style={styles.screen}>
//       <View style={styles.container}>
//         <Text style={styles.title}>Reset Password</Text>
//         <Text style={styles.subtitle}>
//           Enter your email address to receive a reset link.
//         </Text>

//         <View style={{ marginTop: 24 }}>
//           <Text style={styles.label}>Email</Text>
//           <TextInput
//             placeholder="you@example.com"
//             placeholderTextColor="#999"
//             style={styles.input}
//             value={email}
//             onChangeText={setEmail}
//           />
//         </View>

//         <TouchableOpacity style={styles.primaryButton}>
//           <Text style={styles.primaryButtonText}>Send Reset Link</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           onPress={() => router.replace("/login")}
//           style={styles.footer}
//         >
//           <Text style={styles.footerText}>
//             ← Back to{" "}
//             <Text style={{ color: colors.primary, fontWeight: "600" }}>
//               Login
//             </Text>
//           </Text>
//         </TouchableOpacity>
//       </View>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: colors.background },
//   container: { flex: 1, paddingHorizontal: 24, paddingTop: 80 },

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
//   primaryButton: {
//     marginTop: 28,
//     backgroundColor: colors.primary,
//     paddingVertical: 12,
//     borderRadius: 999,
//     alignItems: "center",
//   },
//   primaryButtonText: { color: "#FFF", fontWeight: "700", fontSize: 15 },

//   footer: { marginTop: 30, alignItems: "center" },
//   footerText: { fontSize: 13, color: colors.textSecondary },
// });
