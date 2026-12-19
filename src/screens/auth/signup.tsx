import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import styles from "./styles";

type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  Home: undefined;
};

type SignUpScreenProps = {
  navigation: NativeStackScreenProps<
    RootStackParamList,
    "SignUp"
  >["navigation"];
};

interface GitHubUser {
  name: string | null;
  company: string | null;
  location: string | null;
}

const SignUpScreen: React.FC<SignUpScreenProps> = ({ navigation }) => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const fetchData = async () => {
      const url = "https://api.github.com/users/1";
      try {
        const response = await axios.get<GitHubUser>(url);
        console.log("name :", response.data?.name);
        console.log("company :", response.data?.company);
        console.log("location :", response.data?.location);
      } catch (error) {
        console.log("error :", error);
      }
    };

    fetchData();
  }, []);

  const onSignUp = () => {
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
          placeholder="Email address"
          style={styles.input}
          onChangeText={(value: string) => setEmail(value)}
          value={email}
          maxLength={12}
          keyboardType="email-address"
        />

        <Text style={[styles.label, styles.passwordLabel]}>Password</Text>
        <TextInput
          placeholder="Password"
          style={styles.input}
          onChangeText={(value: string) => setPassword(value)}
          value={password}
          secureTextEntry={true}
        />

        <Text style={[styles.label, styles.passwordLabel]}>
          Confirm Password
        </Text>
        <TextInput
          placeholder="Confirm Password"
          style={styles.input}
          onChangeText={(value: string) => setConfirmPassword(value)}
          value={confirmPassword}
          secureTextEntry={true}
        />

        {errorMessage ? (
          <Text style={{ color: "red", marginTop: 6 }}>{errorMessage}</Text>
        ) : null}

        <View style={{ alignItems: "center" }}>
          <TouchableOpacity onPress={onSignUp} style={styles.signUpButton}>
            <Text style={styles.signUpButtonText}>SIGN UP</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.textLicenses}>Read User Licenses Agreement</Text>
      </View>
    </View>
  );
};

export default function SignUp({
  navigation,
}: NativeStackScreenProps<RootStackParamList, "SignUp">) {
  return <SignUpScreen navigation={navigation} />;
}
/*
When the SignUp screen opens through Stack.Navigator, React Navigation automatically passes core props to it—most notably navigation and route. In your code, you destructured just navigation ({ navigation }) so you can use it inside onSignUp to call navigation.navigate("Home").
The NativeStackScreenProps<RootStackParamList, "SignUp"> type tells TypeScript:
This component is a screen inside a Stack Navigator named "SignUp".
Its route map and params definitions come from RootStackParamList.
Therefore, navigation (and route, if you use it later) must match the exact definition for "SignUp".
*/
