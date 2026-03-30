// Login.tsx
// @ts-nocheck
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function Login() {
  const router = useRouter();
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      
      {/* BACK → Goes to SPLASH 3 */}
      <TouchableOpacity 
        style={styles.backBtn}
        onPress={() => router.push("/splash3")}
      >
        <Ionicons name="arrow-back" size={26} color="#fff" />
      </TouchableOpacity>

      <Text style={styles.title}>KREDIFY</Text>

      <Text style={styles.header}>Sign into your account</Text>

      <Text style={styles.subtext}>
        You can log in with your email address or mobile number.
      </Text>

      {/* ACCOUNT NUMBER */}
      <View style={styles.inputContainer}>
        <TextInput 
          placeholder="Account Number"
          style={styles.input}
        />
      </View>

      {/* PASSWORD */}
      <View style={styles.inputContainer}>
        <TextInput 
          placeholder="Password"
          style={styles.input}
          secureTextEntry={!passwordVisible}
        />

        <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
          <Ionicons 
            name={passwordVisible ? "eye-off" : "eye"} 
            size={22} 
            color="#333" 
            style={{ marginRight: 12 }}
          />
        </TouchableOpacity>
      </View>

      {/* LOGIN BUTTON — Goes to OpenAccount */}
      <View style={styles.loginRow}>
        
        <TouchableOpacity 
          style={styles.loginBtn}
          onPress={() => router.push("/accountDetails")}
        >
          <Text style={styles.loginText}>Login</Text>
        </TouchableOpacity>

      </View>

      {/* Bottom Links */}
      <View style={styles.bottomLinks}>
        <TouchableOpacity>
          <Text style={styles.linkText}>Activate Account</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.linkText}>Forgot Password?</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#00AEEF",
    alignItems: "center",
    paddingTop: 70,
  },

  backBtn: { position: "absolute", top: 40, left: 20, padding: 4 },
  title: { fontSize: 40, fontWeight: "bold", color: "#fff", marginBottom: 25 },
  header: { fontSize: 20, fontWeight: "bold", color: "#fff" },

  subtext: {
    color: "#f1f1f1",
    fontSize: 13,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 30,
    width: "80%"
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginBottom: 15,
    justifyContent: "space-between"
  },

  input: {
    height: 50,
    paddingHorizontal: 15,
    flex: 1,
  },

  loginRow: {
    flexDirection: "row",
    width: "80%",
    marginTop: 15,
    alignItems: "center"
  },

  loginBtn: {
    flex: 1,
    backgroundColor: "#00AEEF",
    borderWidth: 2,
    borderColor: "#fff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  loginText: { color: "#fff", fontSize: 17, fontWeight: "bold" },

  bottomLinks: {
    flexDirection: "row",
    width: "80%",
    justifyContent: "space-between",
    marginTop: 25
  },

  linkText: {
   color: "#fff",
   fontWeight: "bold",
   fontSize: 13
   }
});


