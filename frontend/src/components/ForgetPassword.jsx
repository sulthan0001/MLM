import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
} from 'react-native';
import React, {useState} from 'react';
import Roadmap from '../assets/orangedesign.png';
import {useNavigation} from '@react-navigation/native';
import {StatusBar} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';  
import {RFPercentage, RFValue} from 'react-native-responsive-fontsize';

const ForgetPassword = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const validateEmail = email => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  const handleForgot = () => {  
    let isValid = true;

    if (!email) {
      setEmailError('Email is required');
      isValid = false;
    } else if (!validateEmail(email)) {
      setEmailError('Invalid email address format');
      isValid = false;
    } else {
      setEmailError('');
    }

    if (isValid) {
      // Alert.alert('Success', 'Validation Successful!');
      navigation.navigate('Otp');
    }
  };

  return (
    <View style={styles.Container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <Image source={Roadmap} style={styles.RoadMap} />
      <View style={styles.HeadCon}>
        <Text style={styles.HeadText}>Forget Password</Text>
        <Text style={styles.subText}>
          Please enter the email address or Mobile number
        </Text>
      </View>
      <View style={styles.PCon}>
        <TextInput
          style={[styles.PInput1, {borderColor: emailError ? 'red' : '#ccc'}]}
          placeholder="Enter your mobile number / Email"
          keyboardType="email-address"
          value={email}
          onChangeText={text => {
            setEmail(text);
          }}
          placeholderTextColor="#979797"
        />
        {emailError && <Text style={styles.error}>{emailError}</Text>}
      </View>

      <TouchableOpacity style={styles.ContinueButton} onPress={handleForgot}>
        <Text style={styles.ContinueText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ForgetPassword;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  RoadMap: {
    width: wp('80%'),
    height: hp('32%'),
    marginTop: hp('4%'),
    marginLeft: wp('23%'),
  },
  error: {
    color: 'red',
    fontSize: 14,
    paddingTop:hp('1%'),
    alignSelf: 'center',
  },
  HeadText: {
    // bottom: 10,
    paddingBottom:hp('3%'),
    marginLeft:wp('10%'),
    fontSize: 24,
    fontWeight: 800,
  },
  subText: {
    fontSize: 14,
    fontWeight: 300,
    // justifyContent:'center'
    // marginRight:wp('5%')
  },
  HeadCon: {
    marginTop: hp('-15.5%'),
    // marginLeft: wp('3%'),
    justifyContent:'center',
    alignItems:'center'
  },
  PCon: {
    marginTop:hp('12%'),
    flexDirection: 'column',
  },
  PInput1: {
    fontSize: 16,
    color: '#00000080',
    borderWidth: wp('0.3%'),
    borderColor: '#ccc',
    borderRadius: 10,
    width: wp('90%'),
    // left: 14,
    marginLeft:wp('5%'),
    backgroundColor: '#C4C4C433',
    // padding: 10,
  },
  ContinueButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E61C1F',
    width: wp('90%'),
    height: hp('6.5%'),
    marginTop:hp('2%'),
    marginLeft:wp('5%'),
    borderRadius: 10,
  },
  ContinueText: {
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 18,
    fontWeight: 500,
    color: '#fff',
  },
});
