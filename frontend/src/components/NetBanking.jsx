import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { StatusBar } from 'react-native';

const NetBanking = () => {
  return (
    <View style={styles.container}>
                   <StatusBar barStyle="dark-content" backgroundColor="white" />
      <Text style={styles.sectionTitle}>Net Banking</Text>
      <Text style={styles.description}>Enter your UPI info into the box below.</Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Amount (Min 1000.00 INR / max 50,000.00 INR):</Text>
        <TextInput style={styles.input} placeholder="Enter amount" 
        placeholderTextColor="#9CA3AF" keyboardType="numeric" />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Name of the Bank</Text>
        <TextInput style={styles.input} placeholder="Enter bank name"
        placeholderTextColor="#9CA3AF"
          />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Bank Account Number</Text>
        <TextInput style={styles.input} placeholder="Enter Account number"
        placeholderTextColor="#9CA3AF" keyboardType="numeric" />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Branch Name</Text>
        <TextInput style={styles.input} placeholder="Enter name of the branch"
        placeholderTextColor="#9CA3AF" />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>IFSC CODE</Text>
        <TextInput style={styles.input} placeholder="XXXX0000000"
        placeholderTextColor="#9CA3AF" />
      </View>

      <TouchableOpacity style={styles.confirmButton}>
        <Text style={styles.confirmText}>Confirm</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "500",
    marginTop: 20,
    marginBottom:10,
  },
  description: {
    fontSize: 14,
    fontWeight:'400',
    color: "#252525",
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight:'400',
    color: "#252525",
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#00000080",
    color:'#9CA3AF',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  confirmButton: {
    backgroundColor: "#E61C1F",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    top:130,
  },
  confirmText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default NetBanking;