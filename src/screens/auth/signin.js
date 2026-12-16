import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "./styles";

const SignInScreen = ({ navigation }) => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [confirmPassword, setConfirmPassword] = React.useState("");
  const [errorMessage, setErrorMessage] = React.useState("");

  const onSignIn = () => {
    // if (!email || !password || !confirmPassword) {
    //   console.log("Please fill in all fields");
    //   setErrorMessage("Please fill in all fields");
    //   return;
    // }
    // if (password !== confirmPassword) {
    //   console.log("Passwords do not match");
    //   setErrorMessage("Passwords do not match");
    //   return;
    // }
    navigation.navigate("Home");
    console.log("sign in successful = email :", email, "password :", password);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setErrorMessage("");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      <View style={styles.form}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          name="email"
          placeholder="Email address"
          style={styles.input}
          onChangeText={(email) => {
            setEmail(email);
          }}
          value={email}
          maxLength={12}
          keyboardType="email-address"
        />

        <Text style={[styles.label, styles.passwordLabel]}>Password</Text>
        <TextInput
          name="password"
          placeholder="Password"
          style={styles.input}
          onChangeText={(password) => {
            setPassword(password);
          }}
          value={password}
          secureTextEntry={true}
        />

        <Text style={[styles.label, styles.passwordLabel]}>
          Confirm Password
        </Text>
        <TextInput
          name="confirmPassword"
          placeholder="Confirm Password"
          style={styles.input}
          onChangeText={(confirmPassword) => {
            setConfirmPassword(confirmPassword);
          }}
          value={confirmPassword}
          secureTextEntry={true}
        />

        {errorMessage ? (
          <Text style={{ color: "red", marginTop: 6 }}>{errorMessage}</Text>
        ) : null}

        <View style={{ alignItems: "center" }}>
          <TouchableOpacity onPress={onSignIn} style={styles.signInButton}>
            <Text style={styles.signInButtonText}>SIGN IN</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.textLicenses}>Read User Licenses Agreement</Text>
      </View>
    </View>
  );
};

export default function SignIn({ navigation }) {
  return <SignInScreen navigation={navigation} />;
}
