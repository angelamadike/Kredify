// @ts-nocheck
import { router } from "expo-router";
import React, { useState } from "react";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function PasswordScreen() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const getStrength = () => {
    let score = 0;
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  };

  const strength = getStrength();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose a New Password</Text>

      <Image
        source={require("../assets/images/createPasswordLogo.png")}
        style={styles.Logo}
      />

      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="New Password"
          secureTextEntry={!showPassword}
          onChangeText={setPassword}
        />
        <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
          <Text style={styles.eye}>{showPassword ? "🙈" : "👁"}</Text>
        </TouchableOpacity>
      </View>

    
     <View style={styles.colorLine}>
  {[0, 1, 2, 3, 4].map((i) => (
    <View
      key={i}
      style={[
        styles.segment,
        {
          backgroundColor:
            strength === 0
              ? "#ddd"
              : i < strength
              ? ["#ff3b30", "#ff9500", "#ffcc00", "#34c759", "#34c759"][strength - 1]
              : "#ddd",
        },
      ]}
    />
  ))}
</View>

      <Text style={styles.hint}>
        Password should contain uppercase, lowercase, digit, symbol and minimum of 8 characters
      </Text>

      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          secureTextEntry={!showConfirm}
          onChangeText={setConfirm}
        />
        <TouchableOpacity onPress={() => setShowConfirm(!showConfirm)}>
          <Text style={styles.eye}>{showConfirm ? "🙈" : "👁"}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/success2")}>
        <Text style={styles.buttonText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    paddingTop: 60,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 30,
  },
  Logo: {
    width: 200,
    height: 160,
    alignSelf: "center",
    marginBottom: 20,
  },
  colorLine: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginVertical: 6,
  paddingHorizontal: 5,
},
segment: {
  flex: 1,
  height: 6,
  borderRadius: 3,
  marginHorizontal: 2,
},
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginVertical: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 12,
  },
  eye: {
    fontSize: 18,
    padding: 5,
  },
  strengthContainer: {
    flexDirection: "row",
    gap: 5,
    marginTop: -5,
    marginBottom: 5,
  },
  bar: {
    flex: 1,
    height: 6,
    borderRadius: 4,
  },
  hint: {
    fontSize: 12,
    color: "#666",
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#0094FF",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "600",
  },
});