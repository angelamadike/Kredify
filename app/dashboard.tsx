import { router } from 'expo-router';
import React from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function DashboardScreen() {
  return (
    <View style={styles.container}>

      {/* TOP CARD */}
      <View style={styles.card}>

        {/* HEADER */}
        <View style={styles.headerRow}>
          <TouchableOpacity>
            <Text style={styles.menuIcon}>☰</Text>
          </TouchableOpacity>

          <View style={styles.userBox}>
          <Image
            source={require("../assets/images/avater.png")}
            style={styles.avatar}
        />
            <View>
              <Text style={styles.username}>Oluwatobi Modupe</Text>
              <Text style={styles.subtext}>Good morning</Text>
            </View>
          </View>

          <TouchableOpacity>
            <Text style={styles.bellIcon}>🔔</Text>
          </TouchableOpacity>
        </View>

        {/* BLUE INFO BOX */}
        <View style={styles.blueBox}>
          <View style={styles.rowBetween}>
            <View>
              <Text style={styles.label}>Remaining Debt</Text>
              <Text style={styles.amount}>N1,000,000</Text>
            </View>

            <View>
              <Text style={styles.label}>Amount Due</Text>
              <Text style={styles.amount}>N1,000,000</Text>
            </View>
          </View>

          <View style={styles.rowBetween}>
            <Text style={styles.label}>Next Due Date</Text>
            <Text style={styles.label}>20-12-2021</Text>
          </View>
        </View>
      </View>

      <View style={styles.balanceImageContainer}>
        <Image
          source={require("../assets/images/balance.png")}
          style={styles.balanceImage}
        />
      </View>
           
     <TouchableOpacity
       style={styles.floatingArrow}
        onPress={() => router.push('/sideMenuBar')}
      >
        <Text style={styles.arrowText}>Next</Text>
     </TouchableOpacity>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f2f6",
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 12,
    marginBottom: 20,
    overflow: "hidden",
  },

  headerRow: {
    flexDirection: "row",
    padding: 15,
    alignItems: "center",
    justifyContent: "space-between",
  },

  userBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },

  username: {
    fontWeight: "700",
    fontSize: 14,
  },

  subtext: {
    fontSize: 12,
    color: "#888",
  },

  menuIcon: { fontSize: 22 },

  bellIcon: { fontSize: 22 },

  blueBox: {
    backgroundColor: "#0094FF",
    padding: 20,
  },

  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },

  label: { color: "white", fontSize: 12 },
  
  amount: { color: "white", fontSize: 18, fontWeight: "700" },

balanceImageContainer: {
  width: "100%",
  borderRadius: 10,
  marginTop: 20,
},

  balanceImage: {
  width: "100%",
  height: 300,
  aspectRatio: 1.4,  
  resizeMode: "contain",
},
floatingArrow: {
  position: "absolute",
  bottom: 30,
  right: 20,
  backgroundColor: "#0094FF",
  width: 50,
  height: 50,
  borderRadius: 25,
  justifyContent: "center",
  alignItems: "center",
  elevation: 5,
  shadowColor: "#000",
  shadowOpacity: 0.2,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
},

arrowText: {
  fontSize: 20,
  color: "white",
  fontWeight: "900",
  marginBottom: 2,
},
});