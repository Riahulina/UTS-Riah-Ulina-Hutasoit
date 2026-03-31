import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      {/* TEXT */}
      <Text style={styles.text}>
        Halo, saya Riah Ulina Hutasoit - [NIM Saya 2405102007]
      </Text>

      <Image
        source={require("../../assets/images/medanbudaya.png")}
        style={styles.image}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f8ff", // warna kalem biru muda
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 18,
    marginBottom: 20,
    textAlign: "center",
  },
  image: {
    width: 250,
    height: 150,
    borderRadius: 10,
  },
});
