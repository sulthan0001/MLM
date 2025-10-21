import React, {useState, useEffect, useRef, useCallback} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
  Alert,
} from 'react-native';
import Roadmap from '../assets/yellowdesign.png';
import {Checkbox} from 'react-native-paper';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar} from 'react-native';
import {RefreshControl} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const AccountScreen = () => {
  const navigation = useNavigation();
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [checked, setChecked] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showSend, setShowSend] = useState(true);
  const [showResend, setShowResend] = useState(false);
  const [showSendEmail, setShowSendEmail] = useState(true);
  const [showResendEmail, setShowResendEmail] = useState(false);
  const [resendDisabled, setResendDisabled] = useState(true);
  const [otp, setOtp] = useState(['', '', '', '']);
  const [otpEmail, setOtpEmail] = useState(['', '', '', '']);
  const inputRefs = useRef([]);
  const inputEmailRefs = useRef([]);
  const [showVerified, setShowVerified] = useState(false);
  const [showVerifiedMail, setShowVerifiedMail] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleSend = () => {
    setShowSend(false);
    setShowResend(true);
  };

  const handleSendEmail = () => {
    setShowSendEmail(false);
    setShowResendEmail(true);
  };

  const validateEmail = email => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  const onRefresh = () => {
    setRefreshing(true);
    setFullName('');
    setMobileNumber('');
    setEmail('');
    setReferralCode('');
    setChecked(false);
    setNewPassword('');
    setConfirmPassword('');
    setErrorMessage('');
    setShowSend(true);
    setShowResend(false);
    setShowSendEmail(true);
    setShowResendEmail(false);
    setResendDisabled(true);
    setOtp(['', '', '', '']);
    setOtpEmail(['', '', '', '']);
    setShowVerified(false);
    setShowVerifiedMail(false);
    setRefreshing(false);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  //mobile verification :

  const handleVerify = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp == '1234') {
      //   Alert.alert("OTP Verified", `Entered OTP:  ${enteredOtp}`);
      setShowResend(false);
      setShowVerified(true);
    } else {
      Alert.alert('Error', 'Please enter correct Otp');
    }
  };

  const handleChange = (text, index) => {
    if (text.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleResend = () => {
    setOtp(['', '', '', '']);
    setResendDisabled(true);
    Alert.alert('resent Otp !');
  };

  //email verification:

  const handleVerifyEmail = () => {
    const enteredOtp = otpEmail.join('');
    if (enteredOtp == '5678') {
      //   Alert.alert("OTP Verified", `Entered OTP:  ${enteredOtp}`);
      setShowVerifiedMail(true);
      setShowResendEmail(false);
    } else {
      Alert.alert('Error', 'Please enter correct Otp');
    }
  };

  const handleChangeEmail = (text, index) => {
    if (text.length > 1) return;
    const newOtp = [...otpEmail];
    newOtp[index] = text;
    setOtpEmail(newOtp);

    if (text && index < 3) {
      inputEmailRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPressEmail = (e, index) => {
    if (e.nativeEvent.key === 'Backspace' && !otpEmail[index] && index > 0) {
      inputEmailRefs.current[index - 1]?.focus();
    }
  };

  const handleResendEmail = () => {
    setOtpEmail(['', '', '', '']);
    setResendDisabled(true);
    Alert.alert('resent Otp !');
  };

  //next button:

  const handleNext = () => {
    if (!fullName || !mobileNumber || !newPassword || !confirmPassword) {
      Alert.alert("Please fill in required fields and agree to Terms.");
    } else if (newPassword !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
    } else if(!showVerified){
      Alert.alert("Oops...","Please Verify Your Mobile Number!");
 
    }
    else if(!showVerifiedMail){
      Alert.alert("Oops...","Please Verify Your Email!");
    }
    else{
      setErrorMessage("");
      navigation.navigate("Complete Profile");
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <ScrollView
        style={styles.Container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <Image source={Roadmap} style={styles.RoadMap} />
        <View style={styles.HeadCon}>
          <Text style={styles.HeadText}>Get Started</Text>
          <Text style={styles.subText}>by creating a free account.</Text>
        </View>
        <View style={styles.MainInp}>
          <Text style={styles.heading}>Join our Network</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your full name *"
            placeholderTextColor="#ccc"
            value={fullName}
            onChangeText={setFullName}
          />
          <TextInput
            style={styles.input}
            placeholder="Enter your mobile number *"
            placeholderTextColor="#ccc"
            keyboardType="numeric"
            value={mobileNumber}
            maxLength={10}
            onChangeText={setMobileNumber}
            editable={showResend || showVerified ? false : true}
          />
          <View style={styles.setAlign}>
            {showSend && (
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  {
                    backgroundColor:
                      mobileNumber.length === 10 ? 'green' : '#929292',
                  },
                ]}
                onPress={handleSend}
                disabled={mobileNumber.length === 10 ? false : true}>
                <Text style={{color: '#fff'}}>Send Otp</Text>
              </TouchableOpacity>
            )}
            {showResend && (
              <TouchableOpacity
                style={styles.resentButton}
                onPress={handleResend}>
                <Text style={{color: '#fff'}}>resend</Text>
              </TouchableOpacity>
            )}
            {showVerified && (
              <TouchableOpacity
                style={[styles.sendButton, {backgroundColor: '#929292'}]}
                onPress={handleSend}
                disabled={true}>
                <Text style={{color: '#fff'}}>Verified</Text>
              </TouchableOpacity>
            )}
          </View>
          {showResend && (
            <View style={styles.veriCon}>
              <View style={styles.otpContainer}>
                {otp.map((digit, index) => (
                  <TextInput
                    key={index}
                    style={styles.otpInput}
                    keyboardType="numeric"
                    maxLength={1}
                    value={digit}
                    onChangeText={text => handleChange(text, index)}
                    onKeyPress={e => handleKeyPress(e, index)}
                    ref={ref => (inputRefs.current[index] = ref)}
                  />
                ))}
              </View>
              <TouchableOpacity
                style={styles.verifyButton}
                onPress={handleVerify}>
                <Text style={styles.verifyText}>Verify</Text>
              </TouchableOpacity>
            </View>
          )}
          <TextInput
            style={[styles.input, {marginTop: -30}]}
            placeholder="Enter your email address"
            placeholderTextColor="#ccc"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            editable={showResendEmail || showVerifiedMail ? false : true}
          />
          <View style={styles.setAlign}>
            {showSendEmail && (
              <TouchableOpacity
                style={[
                  styles.sendButton,
                  {backgroundColor: validateEmail(email) ? 'green' : '#929292'},
                ]}
                onPress={handleSendEmail}
                disabled={validateEmail(email) ? false : true}>
                <Text style={{color: '#fff'}}>Send Otp</Text>
              </TouchableOpacity>
            )}
            {showResendEmail && (
              <TouchableOpacity
                style={styles.resentButton}
                onPress={handleResendEmail}>
                <Text style={{color: 'white'}}>resend</Text>
              </TouchableOpacity>
            )}
            {showVerifiedMail && (
              <TouchableOpacity
                style={[styles.sendButton, {backgroundColor: '#929292'}]}
                onPress={handleSend}
                disabled={true}>
                <Text style={{color: '#fff'}}>Verified</Text>
              </TouchableOpacity>
            )}
          </View>
          {showResendEmail && (
            <View style={styles.veriCon}>
              <View style={styles.otpContainer}>
                {otpEmail.map((digit, index) => (
                  <TextInput
                    key={index}
                    style={styles.otpInput}
                    keyboardType="numeric"
                    maxLength={1}
                    value={digit}
                    onChangeText={text => handleChangeEmail(text, index)}
                    onKeyPress={e => handleKeyPressEmail(e, index)}
                    ref={ref => (inputEmailRefs.current[index] = ref)}
                  />
                ))}
              </View>
              <TouchableOpacity
                style={styles.verifyButton}
                onPress={handleVerifyEmail}>
                <Text style={styles.verifyText}>Verify</Text>
              </TouchableOpacity>
            </View>
          )}
          <TextInput
            style={[
              styles.input,
              {
                marginTop: -30,
                borderWidth: errorMessage ? 1 : null,
                borderColor: errorMessage ? 'red' : '#ccc',
              },
            ]}
            placeholder="New Password *"
            placeholderTextColor="#ccc"
            value={newPassword}
            onChangeText={setNewPassword}
          />
          <TextInput
            style={[
              styles.input,
              {
                borderWidth: errorMessage ? 1 : null,
                borderColor: errorMessage ? 'red' : '#ccc',
              },
            ]}
            placeholder="Confirm Password *"
            placeholderTextColor="#ccc"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          {errorMessage && <Text style={styles.error}>{errorMessage}</Text>}
          <TextInput
            style={styles.input}
            placeholder="Enter Referral Code"
            placeholderTextColor="#ccc"
            value={referralCode}
            onChangeText={setReferralCode}
          />
        </View>

        <View style={styles.checkboxContainer}>
          <View style={styles.checkboxWrapper}>
            <Checkbox
              status={checked ? 'checked' : 'unchecked'}
              onPress={() => setChecked(!checked)}
              color="#007AFF"
              uncheckedColor="#888"
            />
          </View>
          <View style={{flexDirection: 'column'}}>
            <Text style={styles.label}>
              By checking the box you agree to our
            </Text>
            <TouchableOpacity>
              <Text style={{color: 'blue', fontSize: 14}}>
                Terms and Conditions
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <TouchableOpacity
          style={[
            styles.NextButton,
            {backgroundColor: checked ? '#E61C1F' : '#929292'},
          ]}
          onPress={handleNext}
          disabled={checked ? false : true}>
          <Text style={styles.NextText}>Next </Text>
          <MaterialIcons name="keyboard-arrow-right" size={24} color="#fff" />
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaProvider>
  );
};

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
  },
  HeadText: {
    //   fontSize: hp("3.5%"),
    fontSize: 24,
    paddingBottom: hp('1%'),
    fontWeight: '800',
  },
  subText: {
    //   fontSize: hp("1.9%"),
    fontSize: 14,
    fontWeight: '300',
    marginRight: wp('5%'),
    marginLeft: wp('-5%'),
    marginTop: hp('0.5%'),
  },
  HeadCon: {
    marginLeft: wp('36%'),
    marginTop: hp('-15.5%'),
    marginBottom: hp('5%'),
  },
  MainInp: {
    padding: wp('4%'),
    // marginTop: hp("2%"),
  },
  heading: {
    //   fontSize: hp("2.2%"),
    fontSize: 17,
    marginBottom: hp('2%'),
  },
  input: {
    backgroundColor: '#F2F3F5',
    padding: wp('4%'),
    borderWidth: 0.5,
    borderColor: '#ccc',
    borderRadius: wp('2%'),
    marginBottom: hp('2%'),
    //   fontSize: hp("2%"),
    fontSize: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: wp('1%'),
    marginTop: hp('-3%'),
    paddingLeft: wp('4%'),
  },
  label: {
    //   fontSize: hp("1.5%"),
    fontSize: 14,
    fontWeight: '400',
  },
  checkboxWrapper: {
    transform: [{scale: 0.9}],
    marginTop: hp('0.5%'),
  },
  NextButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E61C1F',
    width: wp('93%'),
    height: hp('6%'),
    borderRadius: wp('2%'),
    alignSelf: 'center',
    marginTop: hp('3%'),
    marginBottom: hp('4%'),
  },
  NextText: {
    //   fontSize: hp("2.2%"),
    fontSize: 18,
    fontWeight: '500',
    color: '#fff',
  },
  sendButton: {
    height: hp('4%'),
    width: wp('20%'),
    backgroundColor: 'green',
    borderRadius: wp('6%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp('-11.3%'),
  },
  resentButton: {
    height: hp('4%'),
    width: wp('20%'),
    backgroundColor: '#E61C1F',
    borderRadius: wp('6%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp('-11.3%'),
  },
  setAlign: {
    alignSelf: 'flex-end',
    marginRight: wp('2%'),
    marginTop: hp('4%'),
  },
  otpContainer: {
    flexDirection: 'row',
    gap: wp('3%'),
    marginBottom: hp('3%'),
    paddingHorizontal: wp('5%'),
  },
  otpInput: {
    width: wp('11%'),
    height: hp('6.5%'),
    backgroundColor: '#F2F3F5',
    borderRadius: wp('2%'),
    textAlign: 'center',
    //   fontSize: hp("2%"),
    fontSize: 18,
    //   fontWeight: "bold",
    borderWidth: 1,
    borderColor: 'white',
  },
  veriCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: hp('-4%'),
    marginBottom: hp('3%'),
  },
  verifyButton: {
    height: hp('4%'),
    width: wp('20%'),
    backgroundColor: '#E61C1F',
    borderRadius: wp('6%'),
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-end',
    marginRight: wp('1%'),
    marginBottom: hp('4%'),
  },
  verifyText: {
    color: '#FFF',
    //   fontSize: hp("1.8%"),
    fontSize: 16,
  },
  resendLink: {
    color: '#D22',
    //   fontSize: hp("2.2%"),
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: hp('1%'),
  },
});

export default AccountScreen;
