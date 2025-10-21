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

const ResetPassword = () => {
  const navigation = useNavigation();
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleResetPassword = () => {
    if (!newPassword || !confirmPassword) {
      setErrorMessage('All fields are required.');
    } else if (newPassword !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
    } else {
      setErrorMessage('');
      navigation.navigate('PasswordChanged');
    }
  };

  return (
    <View style={styles.Container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <Image source={Roadmap} style={styles.RoadMap} />
      <View style={styles.HeadCon}>
        <Text style={styles.HeadText}>Reset Password</Text>
        <Text style={styles.subText}>sign in to access your account</Text>
      </View>
      <View style={styles.PCon}>
        <TextInput
          style={[styles.PInput1, {borderColor: errorMessage ? 'red' : '#ccc'}]}
          placeholder="New Password"
          placeholderTextColor="grey"
          value={newPassword}
          onChangeText={setNewPassword}
          secureTextEntry={true}
        />
        <TextInput
          style={[styles.PInput1, {borderColor: errorMessage ? 'red' : '#ccc'}]}
          placeholder="Confirm Password"
          placeholderTextColor="grey"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry={true}
        />
        {errorMessage && <Text style={styles.error}>{errorMessage}</Text>}
      </View>

      <TouchableOpacity
        style={styles.SubmitButton}
        onPress={handleResetPassword}>
        <Text style={styles.SubmitText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
};

export default ResetPassword;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  RoadMap: {
    width: wp('80%'),
    height: hp('33%'),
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
    paddingBottom:('3%'),
    fontSize: 28,
    fontWeight: 800,
  },
  subText: {
    fontSize: 14,
    fontWeight: 300,
    left: 5,
  },
  HeadCon: {
    marginTop: hp('-16.5%'),
    marginLeft: wp('5%'),
    justifyContent:'center',
    alignItems:'center'
  },
  PCon: {
    marginTop:hp('12%'),
    flexDirection: 'column',
    gap:hp('2%')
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
  SubmitButton: {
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

  SubmitText: {
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 18,
    fontWeight: 500,
    color: '#fff',
  },
});
