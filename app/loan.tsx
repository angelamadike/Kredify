// import { router } from "expo-router";
// import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// export default function LoansScreen() {
//   return (
//     <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
//       <View style={styles.container}>

//         {/* HEADER BAR */}
//         <View style={styles.header}>
//           <Text style={styles.headerText}>Loans</Text>
//         </View>

//         {/* BLUE SUMMARY BOX */}
//         <View style={styles.blueBox}>
//           <View style={styles.row}>
//             <View>
//               <Text style={styles.smallLabel}>Remaining Debt</Text>
//               <Text style={styles.bigText}>₦1,000,000</Text>
//             </View>

//             <View>
//               <Text style={styles.smallLabel}>Amount Due</Text>
//               <Text style={styles.bigText}>₦1,000,000</Text>
//             </View>
//           </View>

//           <View style={styles.rowBottom}>
//             <Text style={styles.smallLabel}>Next Due Date</Text>
//             <Text style={styles.smallLabel}>20-12-2021</Text>
//           </View>
//         </View>

//         {/* HISTORY + CALCULATOR */}
//         <View style={styles.featureRow}>
//           <TouchableOpacity style={styles.featureBox}>
//             <Image 
//               source={require("../assets/icon1.png")} 
//               style={styles.featureIcon} 
//             />
//             <Text>Loan History</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.featureBox}>
//             <Image 
//               source={require("../assets/icon2.png")} 
//               style={styles.featureIcon}
//             />
//             <Text>Loan Calculator</Text>
//           </TouchableOpacity>
//         </View>

//         {/* LOAN TYPE CARDS */}
//         <View style={styles.card}>
//           <View>
//             <Text style={styles.cardTitle}>Payroll Loans</Text>
//             <Text style={styles.cardSub}>Lorem Ipsum</Text>
//           </View>

//           {/* Placeholder image - adjust angle later */}
//           <Image 
//             source={require("../assets/loanbag.png")}
//             style={styles.cardImage}
//           />
//         </View>

//         <View style={styles.card}>
//           <View>
//             <Text style={styles.cardTitle}>Non-Payroll Loans</Text>
//             <Text style={styles.cardSub}>Lorem Ipsum</Text>
//           </View>

//           <Image 
//             source={require("../assets/shield.png")}
//             style={styles.cardImage}
//           />

//         <TouchableOpacity 
//           style={styles.arrowBtn}
//           onPress={() => router.push("/next")}
//         >
//           <Text style={styles.arrowText}>→</Text>
//         </TouchableOpacity>

//       </View>
//     </ScrollView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     paddingHorizontal: 20,
//     paddingBottom: 40,
//   },

//   header: {
//     paddingVertical: 20,
//     alignItems: "center",
//   },
//   headerText: {
//     fontSize: 20,
//     fontWeight: "bold",
//   },

//   blueBox: {
//     backgroundColor: "#00AEEF",
//     padding: 20,
//     borderRadius: 10,
//     marginBottom: 25,
//   },
//   row: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//   },
//   rowBottom: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 15,
//   },
//   smallLabel: {
//     color: "#fff",
//   },
//   bigText: {
//     fontSize: 22,
//     fontWeight: "bold",
//     color: "#fff",
//     marginTop: 5,
//   },

//   featureRow: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginBottom: 25,
//   },
//   featureBox: {
//     width: "48%",
//     backgroundColor: "#f0f0f0",
//     paddingVertical: 15,
//     alignItems: "center",
//     borderRadius: 10,
//   },
//   featureIcon: {
//     width: 30,
//     height: 30,
//     marginBottom: 5,
//   },

//   card: {
//     backgroundColor: "#fff",
//     padding: 20,
//     borderRadius: 12,
//     marginBottom: 15,
//     elevation: 2,
//     shadowColor: "#000",
//     shadowOpacity: 0.1,
//     flexDirection: "row",
//     justifyContent: "space-between",
//     alignItems: "center",
//   },

//   cardTitle: {
//     fontSize: 18,
//     fontWeight: "bold",
//   },
//   cardSub: {
//     color: "gray",
//   },
//   cardImage: {
//     width: 65,
//     height: 65,
//     transform: [{ rotate: "-10deg" }], 
//   },

//   arrowBtn: {
//     position: "absolute",
//     right: 20,
//     bottom: 20,
//     width: 50,
//     height: 50,
//     borderRadius: 25,
//     backgroundColor: "#00AEEF",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   arrowText: {
//     fontSize: 26,
//     color: "#fff",
//   },
// });