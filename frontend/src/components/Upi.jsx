import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet,Image } from "react-native";
import phonepay from "../assets/phonepay.jpg";
import paytm from "../assets/paytm.jpg";
import googlepay from "../assets/googlepay.jpg";
import bhim from "../assets/bhim.jpg";
import { StatusBar } from 'react-native';

const UpiPayment = () => {
  const [upiId, setUpiId] = useState("");
  const [amount, setAmount] = useState("");
  const [showVerify,setShowVerify] = useState(false);
  const [showVerifyButton,setShowVerifyButton] = useState(true);

  const handleVerify = () => {
    setShowVerify(!showVerify);
    setShowVerifyButton(!showVerifyButton);
    };

  return (
    <View style={styles.container}>
       <StatusBar barStyle="dark-content" backgroundColor="white" />
      <Text style={styles.label}>UPI</Text>
      <Text style={styles.subText}>Enter your UPI info into the box below.</Text>

      <Text style={styles.amountLabel}>Amount (Min 1000.00INR / max 50 000.00INR):</Text>
      <TextInput style={styles.input} 
      placeholder="1,000.00"
      keyboardType="numeric" 
      value={amount} 
      onChangeText={setAmount} 
      placeholderTextColor='#9CA3AF' />

      <Text style={styles.amountLabel}>UPI ID:</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Enter UPI ID"
        placeholderTextColor='#9CA3AF' 
        value={upiId} 
        onChangeText={setUpiId} 
      />
      <View style={styles.VerifyCon}>
      {showVerifyButton && 
      <TouchableOpacity style={styles.verifyButton}
      onPress={handleVerify}>
        <Text style={styles.buttonText}
        >Verify</Text>
      </TouchableOpacity>
      }
      {showVerify &&
      <Text style={styles.verifyText}>Verification Completed</Text>
      }
      </View>
      <View style={styles.imgCon}>
        <Image source={phonepay} style={[styles.logoSize,{top:7}]}/>
        <Image source={paytm} style={styles.logoSize}/>
        <Image source={googlepay}  style={[styles.logoSize,{top:7}]}/>
        <Image source={bhim} style={[styles.logoSize,{bottom:6}]}/>

      </View>


      <TouchableOpacity style={[styles.confirmButton,{backgroundColor: showVerify ? "#E61C1F" : "#929292" }]}
      disabled={showVerify ? false : true}
      >
        <Text style={styles.confirmText}>Confirm</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
    justifyContent:'center',
  },
  label: {
    fontSize: 26,
    fontWeight: "500",
    color: "#000",
    marginBottom: 5,
  },
  subText: {
    fontSize: 14,
    fontWeight:'400',
    color: "#252525",
    marginBottom: 30,
  },
  amountLabel: {
    fontSize: 12,
    fontWeight:'400',
    color: "#252525",
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    color:'black',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    marginTop: 5,
    marginBottom:10,
  },
  verifyButton: {
    backgroundColor: "#E61C1F",
    padding: 10,
    width:'50%',
    borderRadius: 10,
    alignItems: "center",
    marginRight:'auto',
    marginLeft:'auto',
  },
  verifyText:{
    color:'#1BBF1B',
    fontSize:16,
    fontWeight:'500',
    marginLeft:'auto',
    marginRight:'auto',
    marginTop:20,
  },
  VerifyCon:{
    marginTop:30,

  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  confirmButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  confirmText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  imgCon:{
    flexDirection:'row',
    justifyContent:'center',
    gap:10,
    marginTop:150,
    marginBottom:30,
  },
});

export default UpiPayment;