
import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import Toast from 'react-native-toast-message';
import { StatusBar } from 'react-native';

const Otp = () => {
  const navigation = useNavigation('')
  const [otp, setOtp] = useState(['', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [resendDisabled, setResendDisabled] = useState(true);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setResendDisabled(false);
    }
  }, [timer]);

//   const handleChange = (text, index) => {
//     if (text.length > 1) text = text.slice(-1);
//     const newOtp = [...otp];
//     newOtp[index] = text;
//     setOtp(newOtp);

// if (text && index < otp.length - 1) {
//   inputRefs.current[index + 1]?.focus();
// }

//   };

const handleChange = (text, index) => {
  if (text.length > 1) text = text.slice(-1);
  const newOtp = [...otp];
  newOtp[index] = text;
  setOtp(newOtp);

  if (text && index < otp.length - 1) {
    inputRefs.current[index + 1]?.focus();
  }
};




  const handleVerify = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp === '1234') {
      Toast.show({type: 'success', text1: 'OTP Verified!'});
      navigation.navigate('ResetPassword');
    } else {
      Toast.show({type: 'error', text1: 'Invalid OTP. Try again!'});
    }
  };

  const handleResend = () => {
    setOtp(['', '', '', '']);
    setTimer(30);
    setResendDisabled(true);
    Toast.show({type: 'info', text1: 'OTP Resent!'});
  };

  return (
    <View style={styles.container}>
                   <StatusBar barStyle="dark-content" backgroundColor="white" />
      <Text style={styles.title}>Almost there</Text>
      <Text style={styles.subtitle}>
        Please enter the 6-digit code sent to your email{' '}
        <Text style={styles.redColor}>mobile number +91***789  </Text>for
        verification.
      </Text>

      <View style={styles.otpContainer}>
        {otp.map((digit, index) => (
          <TextInput
            key={index}
            style={styles.otpInput}
            keyboardType="numeric"
            maxLength={1}
            value={digit}
            onChangeText={text => handleChange(text, index)}
            onKeyPress={({ nativeEvent }) => {
  if (nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
    inputRefs.current[index - 1]?.focus();
  }
}}
            ref={ref => (inputRefs.current[index] = ref)}
          />
        ))}
      </View>

      <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
        <Text style={styles.verifyText}>Verify</Text>
      </TouchableOpacity>
      <Text style={styles.resendText}>
         Didn’t receive any code? 
        <TouchableOpacity disabled={resendDisabled} onPress={handleResend}>
          <Text style={[styles.resendLink, resendDisabled && styles.disabled]}>
            {' '}
            Resend Again 
          </Text>
        </TouchableOpacity>
      </Text>
      <View style={styles.timerText}>
      <Text style={styles.lowerTimer}> Request a new code in</Text>
      <Text style={styles.timer}>
        {timer > 0 ? `00:${timer < 10 ?` 0${timer}` : timer}`  : ''}
      </Text>
      </View>
      <Toast />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 20,
    paddingRight: 30,
    paddingLeft:10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 30,
    paddingRight: 40,
    paddingLeft: 20,
  },
  redColor: {
    color: 'red',
  },
  otpContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 30,
  },
  otpInput: {
    width: 40,
    height: 40,
    backgroundColor:'#F2F3F5',
    borderRadius: 10,
    textAlign: 'center',
    padding:0,
    fontSize: 22,
    fontWeight: 'bold',
    borderWidth: 1,
    borderColor: 'white',
  },
  timer: {
    fontSize: 14,
    color: '#D22',
    marginBottom: 10,
    marginTop: 10,
  },
  timerText:{
   flexDirection:'row',
   justifyContent:"center",
   alignItems:'center',
   gap:10,
  },
  lowerTimer:{
    fontSize:16,
   color:'rgba(27, 25, 25, 0.5)',
  },
  verifyButton: {
    backgroundColor: '#E61C1F',
    justifyContent:'center',
    alignItems:'center',
    padding: 10,
    borderRadius: 10,
    width: 320,
    marginBottom:10,
  },
  verifyText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resendText: {
    marginTop: 20,
    fontSize: 16,
    color: '#444',
  },
  resendLink: {
    color: '#D22',
    fontSize: 16,
    fontWeight: 'bold',
    top: 5,
  },
  disabled: {
    opacity: 0.7,
  },

});

export default Otp;












