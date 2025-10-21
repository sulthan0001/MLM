import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { StatusBar } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const CreditDebitDetails = () => {
  const [amount, setAmount] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [mmyy, setMMYY] = useState("");
  const [cvv, setCvv] = useState("");

  return (
    <View style={styles.container}>
                   <StatusBar barStyle="dark-content" backgroundColor="white" />
      <Text style={styles.sectionTitle}>Credit/Debit Card</Text>
      <Text style={styles.description}>
        Enter your credit card info into the box below.
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>
          Amount (Min 1000.00 INR / max 50,000.00 INR):
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Enter amount"
          placeholderTextColor="#9CA3AF"
          keyboardType="numeric"
          value={amount} 
          onChangeText={setAmount} 
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Card Number:</Text>
        <TextInput
          style={styles.input}
          placeholder="0000 0000 0000 0000"
          placeholderTextColor="#9CA3AF"
          keyboardType="numeric"
          maxLength={19}
          value={cardNumber} 
          onChangeText={setCardNumber} 
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Name On Card:</Text>
        <TextInput
          style={styles.input}
          placeholder="Name On Card"
          placeholderTextColor="#9CA3AF"
          value={cardName} 
          onChangeText={setCardName} 
        />
      </View>

      <View style={styles.rowContainer}>
        <View style={styles.inputHalf}>
          <Text style={styles.label}>MM/YY</Text>
          <TextInput
            style={styles.input}
            placeholder="00/00"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            maxLength={5}
            value={mmyy} 
            onChangeText={setMMYY} 
          />
        </View>

        <View style={styles.inputHalf}>
          <Text style={styles.label}>CVV</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: 0000"
            placeholderTextColor="#9CA3AF"
            keyboardType="numeric"
            maxLength={4}
            secureTextEntry
            value={cvv} 
            onChangeText={setCvv} 
          />
        </View>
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
    top: 80,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: "500",
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
    fontWeight: "400",
    color: "#252525",
    marginBottom: 40,
  },
  inputContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: "400",
    color: "#252525",
    marginBottom: 5,
    marginLeft: 2,
  },
  input: {
    borderWidth: 1,
    borderColor: "#00000080",
    borderRadius: 8,
    marginBottom: 10,
    padding: 10,
    fontSize: 16,
    color: "#9CA3AF",
  },
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  inputHalf: {
    width: "48%",
  },
  confirmButton: {
    backgroundColor: "#E61C1F",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
    top: 120,
  },
  confirmText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "#FFFFFF",
  },
});

export default CreditDebitDetails;