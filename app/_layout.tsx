// app/_layout.tsx
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import colors from "./src/constants/colors";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />

      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="splash" />

        {/* MAIN APP TABS */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* PRODUCT DETAILS */}
        <Stack.Screen name="product/[id]" />

        {/* ORDER SCREENS */}
        <Stack.Screen name="order/details" />
        <Stack.Screen name="order/payment-options" />
        <Stack.Screen name="order/payment-method" />

        {/* SUCCESS SCREEN */}
        <Stack.Screen name="success" />
      </Stack>
    </>
  );
}
