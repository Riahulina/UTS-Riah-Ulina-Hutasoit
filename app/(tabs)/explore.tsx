import React from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { AppStyles } from "../../assets/styles/AppStyles";

export default function ExploreScreen() {
  return (
    <ScrollView style={AppStyles.container}>
      <Text style={AppStyles.title}>Explore Medan 🌆</Text>

      {/* CARD */}
      <View style={AppStyles.card}>
        <Image
          source={require("../../assets/images/maimun.png")}
          style={AppStyles.image}
        />
        <Text style={AppStyles.cardTitle}>Istana Maimun</Text>
        <Text style={AppStyles.text}>
          Istana peninggalan Kesultanan Deli yang menjadi ikon kota Medan.
        </Text>
      </View>

      {/* CARD 2 */}
      <View style={AppStyles.card}>
        <Image
          source={require("../../assets/images/danautoba.png")}
          style={AppStyles.image}
        />
        <Text style={AppStyles.cardTitle}>Danau Toba</Text>
        <Text style={AppStyles.text}>
          Danau vulkanik terbesar di Indonesia dengan pemandangan indah.
        </Text>
      </View>
    </ScrollView>
  );
}
