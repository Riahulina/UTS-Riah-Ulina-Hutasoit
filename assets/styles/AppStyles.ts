import { StyleSheet } from "react-native";

export const AppStyles = StyleSheet.create({
  /* LAYOUT */
  container: {
    flex: 1,
    backgroundColor: "#f8fbff",
    padding: 15,
  },

  center: {
    justifyContent: "center",
    alignItems: "center",
  },

  /* CARD */
  card: {
    backgroundColor: "#cadbfe", // putih clean
    marginBottom: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 3,
  },

  section: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },

  /* TEXT */
  title: {
    fontSize: 24,
    fontFamily: "Floraison",
    marginBottom: 10,
    textAlign: "center",
    color: "#333",
  },

  text: {
    fontSize: 14,
    fontFamily: "Poppins",
    color: "#555",
    textAlign: "center",
  },

  text1: {
    fontSize: 14,
    fontFamily: "Poppins",
    color: "#555",
    textAlign: "justify",
  },

  /* BUTTON */
  button: {
    backgroundColor: "#a0c4ff", // soft biru pastel
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },

  button1: {
    backgroundColor: "#bdb2ff", // soft ungu pastel
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "PoppinsBold",
  },

  buttonText1: {
    color: "#fff",
    fontSize: 15,
    fontFamily: "SuperPopstar",
  },

  /* LIST */
  list: {
    gap: 8,
    marginTop: 5,
  },

  image: {
    width: "50%",
    aspectRatio: 16 / 9,
    borderRadius: 15,
    resizeMode: "cover",
    alignSelf: "center",
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    color: "#333",
    textAlign: "center",
  },
});
