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

// export default function SignupScreen() {
//   const router = useRouter();
//   const [name, setName] = useState("");

//   return (
//     <SafeAreaView style={styles.screen}>
//       <View style={styles.container}>
//         <Text style={styles.title}>Sign Up</Text>
//         <Text style={styles.subtitle}>Create your account</Text>

//         <View style={{ marginTop: 24 }}>
//           <Text style={styles.label}>Full name</Text>
//           <TextInput
//             placeholder="John Doe"
//             placeholderTextColor="#999"
//             style={styles.input}
//             value={name}
//             onChangeText={setName}
//           />

//           <Text style={[styles.label, { marginTop: 16 }]}>Email</Text>
//           <TextInput
//             placeholder="you@example.com"
//             placeholderTextColor="#999"
//             style={styles.input}
//           />

//           <Text style={[styles.label, { marginTop: 16 }]}>Password</Text>
//           <TextInput
//             placeholder="••••••••"
//             placeholderTextColor="#999"
//             style={styles.input}
//             secureTextEntry
//           />
//         </View>

//         <TouchableOpacity
//           style={styles.primaryButton}
//           onPress={() => router.replace("/home")}
//         >
//           <Text style={styles.primaryButtonText}>Sign Up</Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           onPress={() => router.push("/login")}
//           style={styles.footer}
//         >
//           <Text style={styles.footerText}>
//             Already have an account?{" "}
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
//   primaryButtonText: { color: "#FFF", fontSize: 15, fontWeight: "700" },

//   footer: { marginTop: "auto", marginBottom: 24, alignItems: "center" },
//   footerText: { fontSize: 13, color: colors.textSecondary },
// });
