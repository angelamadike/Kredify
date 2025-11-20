// // @ts-nocheck
// import { Link } from "expo-router";
// import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

// export default function MenuScreen() {
//   return (
//     <View style={styles.container}>
//       <View style={styles.menuBox}>
//         <Text style={styles.title}>Unionbank</Text>

//         <TouchableOpacity style={styles.item}>
//           <Text style={styles.itemText}>Dashboard</Text>
//         </TouchableOpacity>

//         {/* Go to Loans page */}
//         <Link href="/loans" asChild>
//           <TouchableOpacity style={styles.item}>
//             <Text style={styles.itemText}>Loans</Text>
//           </TouchableOpacity>
//         </Link>

//         <TouchableOpacity style={styles.item}>
//           <Text style={styles.itemText}>Target Savings</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.item}>
//           <Text style={styles.itemText}>Cards</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.item}>
//           <Text style={styles.itemText}>Support</Text>
//         </TouchableOpacity>

//         <TouchableOpacity style={styles.item}>
//           <Text style={styles.itemText}>Settings</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#f2f2f2",
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   menuBox: {
//     width: "70%",
//     backgroundColor: "#00AEEF",
//     paddingVertical: 30,
//     paddingHorizontal: 20,
//     borderRadius: 10,
//   },
//   title: {
//     fontSize: 28,
//     fontWeight: "bold",
//     color: "#fff",
//     marginBottom: 30,
//   },
//   item: {
//     paddingVertical: 12,
//   },
//   itemText: {
//     fontSize: 18,
//     color: "#fff",
//   },
// });