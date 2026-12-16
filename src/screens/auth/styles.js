import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    color: "#171A2B",
    fontSize: 30,
    fontWeight: "700",
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "#777F91",
    fontSize: 15,
    marginTop: 8,
  },
  form: {
    width: "70%",
    marginTop: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d6d9df",
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 16,
    marginTop: 10,
  },
  label: {
    color: "#252A3A",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  passwordLabel: {
    marginTop: 22,
  },
  signInButton: {
    width: "40%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e7e7e7",
    paddingVertical: 7,
    marginTop: 40,
    borderRadius: 8,
    backgroundColor: "#3c6eafd1",
  },
  signInButtonText: {
    fontWeight: "bold",
    color: "white",
  },
  textLicenses: {
    textAlign: "center",
    marginTop: 12,
    color: "#3c6eafd1",
  },

  //   passwordContainer: {
  //     height: 54,
  //     flexDirection: "row",
  //     alignItems: "center",
  //     borderWidth: 1,
  //     borderColor: "#E2E5ED",
  //     borderRadius: 12,
  //     backgroundColor: "#FFFFFF",
  //     paddingLeft: 16,
  //     paddingRight: 15,
  //   },
  //   passwordInput: {
  //     flex: 1,
  //     height: "100%",
  //     color: "#171A2B",
  //     fontSize: 15,
  //   },
  //   showPassword: {
  //     color: "#5B5FEF",
  //     fontSize: 13,
  //     fontWeight: "600",
  //     marginLeft: 10,
  //   },
  //   forgotButton: {
  //     alignSelf: "flex-end",
  //     paddingVertical: 16,
  //   },
  //   forgotText: {
  //     color: "#5B5FEF",
  //     fontSize: 13,
  //     fontWeight: "600",
  //   },
  //   signInButton: {
  //     height: 54,
  //     borderRadius: 12,
  //     backgroundColor: "#5B5FEF",
  //     alignItems: "center",
  //     justifyContent: "center",
  //     marginTop: 8,
  //     shadowColor: "#5B5FEF",
  //     shadowOffset: { width: 0, height: 7 },
  //     shadowOpacity: 0.2,
  //     shadowRadius: 12,
  //     elevation: 4,
  //   },
  //   buttonPressed: {
  //     opacity: 0.85,
  //   },
  //   signInButtonText: {
  //     color: "#FFFFFF",
  //     fontSize: 16,
  //     fontWeight: "700",
  //   },
  //   signupRow: {
  //     flexDirection: "row",
  //     justifyContent: "center",
  //     alignItems: "center",
  //     marginTop: 30,
  //   },
  //   signupPrompt: {
  //     color: "#777F91",
  //     fontSize: 14,
  //   },
  //   signupLink: {
  //     color: "#5B5FEF",
  //     fontSize: 14,
  //     fontWeight: "700",
  //   },
});

export default styles;
