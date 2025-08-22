//for sign in and sign up

import { useAuth } from "@/lib/auth-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput, useTheme } from "react-native-paper";
export default function AuthScreen() {

    const [isSignUp, setIsSignUp] = useState<boolean>(false);
    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<string | null>("");

    const theme = useTheme();
    const router = useRouter();

    const {signIn, signUp} = useAuth();

    const handleAuth = async () => {
        if (!email || !password) {
            setError("Please fill in all fields.")
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        setError(null);
        if (isSignUp) {
            const error = await signUp(email, password);
            if (error) {
                setError(error);
                return;
            }
        } else {
            const error = await signIn(email, password);
            if (error) {
                setError(error);
                return;
            }
            router.replace("/");
        }

    }

    const handleSwitchMode = () => {
        setIsSignUp((prev) => !prev);
    }


    return (
  <KeyboardAvoidingView
    behavior={Platform.OS === "ios" ? "padding" : "height"}
    style={styles.container}
  >
    <View style={styles.content}>
      <Text style={styles.title} variant="headlineMedium">
        {isSignUp ? "Create Account" : "Welcome Back"}
      </Text>

      <TextInput
        label="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        mode="outlined"
        style={styles.input}
        onChangeText={setEmail}
        value={email}
        textColor="#000"
        theme={{ colors: { background: "#ffffff", text: "#000000" } }}
      />

      <TextInput
        label="Password"
        autoCapitalize="none"
        secureTextEntry
        mode="outlined"
        style={styles.input}
        onChangeText={setPassword}
        value={password}
        textColor="#000"
        theme={{ colors: { background: "#ffffff", text: "#000000" } }}
      />

      {error && <Text style={styles.errorText}>{error}</Text>}

      <Button
        mode="contained"
        style={styles.button}
        labelStyle={{ color: "#fff", fontWeight: "bold" }}
        onPress={handleAuth}
      >
        {isSignUp ? "Sign Up" : "Sign In"}
      </Button>

      <Button
        mode="text"
        onPress={handleSwitchMode}
        style={styles.switchModeButton}
        labelStyle={{ color: "#6200ee" }}
      >
        {isSignUp
          ? "Already have an account? Sign In"
          : "Don't have an account? Sign Up"}
      </Button>
    </View>
  </KeyboardAvoidingView>
);

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff", // bright and clean
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
  },
  title: {
    textAlign: "center",
    marginBottom: 32,
    fontWeight: "bold",
    fontSize: 24,
    color: "#000000", // make the title visible
  },
  input: {
    marginBottom: 16,
    backgroundColor: "#fff",
  },
  button: {
    marginTop: 16,
    backgroundColor: "#6200ee", // modern purple
    borderRadius: 8,
    paddingVertical: 6,
  },
  switchModeButton: {
    marginTop: 16,
    alignSelf: "center",
  },
  errorText: {
    color: "#B00020", // red error
    marginBottom: 8,
    textAlign: "center",
  },
});
