import { Ionicons } from "@expo/vector-icons";
import { MotiView } from "moti";
import React from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import colors from "../src/constants/colors";


const Glass = ({ children, style }) => (
  <View
    style={[
      {
        backgroundColor: "rgba(255,255,255,0.2)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.35)",
        borderRadius: 18,
        overflow: "hidden",
      },
      style,
    ]}
  >
    {children}
  </View>
);

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* ⭐ User Header */}
        <MotiView
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ duration: 400 }}
          style={styles.headerWrapper}
        >
          <Glass style={styles.headerCard}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>T</Text>
            </View>
            <View>
              <Text style={styles.name}>Techno Park</Text>
              <Text style={styles.email}>technopark@gmail.com</Text>
            </View>
          </Glass>
        </MotiView>

        {/* ⭐ Account Section */}
        <Section title="Account">
          <ProfileRow icon="cart-outline" label="My Orders" />
          <ProfileRow icon="heart-outline" label="Wishlist" />
          <ProfileRow icon="location-outline" label="Saved Addresses" />
          <ProfileRow icon="wallet-outline" label="Payments" />
        </Section>

        {/* ⭐ Settings */}
        <Section title="Settings">
          <ProfileRow icon="moon-outline" label="Dark Mode" />
          <ProfileRow icon="notifications-outline" label="Notifications" />
          <ProfileRow icon="shield-checkmark-outline" label="Privacy" />
        </Section>

        {/* ⭐ Support */}
        <Section title="Support">
          <ProfileRow icon="help-circle-outline" label="Help & Support" />
          <ProfileRow icon="chatbubble-ellipses-outline" label="Chat with Support" />
          <ProfileRow icon="information-circle-outline" label="About App" />
        </Section>

        {/* ⭐ Logout Button */}
        <MotiView
          from={{ opacity: 0, translateY: 15 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ delay: 200 }}
          style={{ marginTop: 20, marginHorizontal: 16 }}
        >
          <TouchableOpacity style={styles.logoutBtn}>
            <Ionicons name="log-out-outline" size={20} color="#FFF" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </MotiView>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }) {
  return (
    <View style={styles.sectionWrapper}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <Glass style={styles.sectionCard}>{children}</Glass>
    </View>
  );
}

function ProfileRow({ icon, label }) {
  return (
    <TouchableOpacity activeOpacity={0.7} style={styles.row}>
      <View style={styles.rowLeft}>
        <Ionicons name={icon} size={22} color={colors.primary} />
        <Text style={styles.rowLabel}>{label}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#aaa" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },

  /* ⭐ Header Card */
  headerWrapper: {
    marginTop: 20,
    paddingHorizontal: 16,
  },
  headerCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 18,
    borderRadius: 20,
  },
  avatar: {
    width: 70,
    height: 70,
    borderRadius: 40,
    backgroundColor: colors.primary,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 18,
  },
  avatarText: { fontSize: 32, color: "#FFF", fontWeight: "900" },
  name: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.textPrimary,
  },
  email: {
    fontSize: 13,
    marginTop: 4,
    color: colors.textSecondary,
  },

  /* ⭐ Sections */
  sectionWrapper: {
    marginTop: 26,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: "#777",
    marginBottom: 8,
  },
  sectionCard: {
    borderRadius: 18,
    paddingHorizontal: 0,
    overflow: "hidden",
  },


  row: {
    paddingVertical: 16,
    paddingHorizontal: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    borderBottomWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rowLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textPrimary,
  },

  /* ⭐ Logout */
  logoutBtn: {
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 999,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 15,
  },
});
