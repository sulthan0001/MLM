

import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert,
} from 'react-native';
import {launchImageLibrary} from 'react-native-image-picker';
import Icon from 'react-native-vector-icons/MaterialIcons';
import DateTimePicker from '@react-native-community/datetimepicker';
import {StatusBar} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const img = require('../assets/Userimage.png');
const ProfileScreen = () => {

  const navigation = useNavigation();
  const [profileImage, setProfileImage] = useState(
    require('../assets/Userimage.png'),
  );
  const [fullName, setFullName] = useState('Vaibhav');
  const [phone, setPhone] = useState('9999999999');
  const [email, setEmail] = useState('example@gmail.com');
  const [DOB, setDOB] = useState('');
  const [Address, setAddress] = useState('Vijayawada, AP ');
  const [showPicker, setShowPicker] = useState(false);
  const [isEditable, setIsEditable] = useState(false);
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

  const handlePickImage = () => {
    launchImageLibrary({mediaType: 'photo'}, response => {
      if (response.assets && response.assets.length > 0) {
        setProfileImage({uri: response.assets[0].uri});
      }
    });
  };

  const handleShowDatePicker = () => {
    setShowPicker(true);
  };

  const handleDateChange = (event, selectedDate) => {
    if (selectedDate) {
      setDOB(selectedDate.toDateString());
      setShowPicker(Platform.OS === 'ios');
    } else {
      setShowPicker(false);
    }
  };

  const handleEdit = () =>{
    setIsEditable(!isEditable);
    setShowSend(true);
    setShowSendEmail(true);
    setShowResend(false);
    setShowResendEmail(false);
    setResendDisabled(true);
    setShowVerified(false);
    setShowVerifiedMail(false);
  }

  const handleSave = () => {
   navigation.navigate('Home Dashboard')
  };

  const handleSend = () => {
    setShowSend(false);
    setShowResend(true);
  };

  const handleSendEmail = () => {
    setShowSendEmail(false);
    setShowResendEmail(true);
  };

  const handleVerify = () => {
    const enteredOtp = otp.join('');
    if (enteredOtp == '1234') {
      //   Alert.alert("OTP Verified", `Entered OTP:  ${enteredOtp}`);
      setShowResend(false);
      setShowVerified(true);
      setOtp(['', '', '', '']);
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

  const validateEmail = email => {
    return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  };

  const handleVerifyEmail = () => {
    const enteredOtp = otpEmail.join('');
    if (enteredOtp == '5678') {
      //   Alert.alert("OTP Verified", `Entered OTP:  ${enteredOtp}`);
      setShowVerifiedMail(true);
      setShowResendEmail(false);
      setOtpEmail(['', '', '', '']);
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

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#E61C1F" />

      <View style={styles.imageContainer}>
        <TouchableOpacity  disabled={isEditable? false : true } onPress={handlePickImage}>
          <Image source={profileImage} style={styles.profileImage} />
          <View style={styles.editIcon}>
            <Icon
              name="camera-alt"
              size={20}
              color="#fff"
              style={styles.iconCam}
            />
          </View>
        </TouchableOpacity>
      </View>

      <Text style={styles.editText}>{fullName}</Text>

      <TextInput
        style={[
          styles.input,
          {
            borderWidth: isEditable ? 1 : null,
            borderColor: isEditable ? '#929292' : '#ccc',
          },
        ]}
        placeholder="Name"
        placeholderTextColor="#ccc"
        value={fullName}
        onChangeText={setFullName}
        editable={isEditable ? true : false}
      />

      <TextInput
        style={[
          styles.input,
          {
            borderWidth: isEditable ? 1 : null,
            borderColor: isEditable ? '#929292' : '#ccc',
            marginBottom: -10,
          },
        ]}
        placeholder="Phone No"
        placeholderTextColor="#ccc"
        value={phone}
        onChangeText={setPhone}
        editable={isEditable ? true : false}
      />
      <View style={styles.setAlign}>
        {showSend && (
          <TouchableOpacity
            style={[
              styles.sendButton,
              {
                backgroundColor:
                  isEditable && phone.length === 10 ? 'green' : '#929292',
              },
            ]}
            onPress={handleSend}
            disabled={isEditable && phone.length === 10 ? false : true}>
            <Text style={{color: '#fff'}}>Send Otp</Text>
          </TouchableOpacity>
        )}
        {showResend && (
          <TouchableOpacity style={styles.resentButton} onPress={handleResend}>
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
      {isEditable && showResend && (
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
          <TouchableOpacity style={styles.verifyButton} onPress={handleVerify}>
            <Text style={styles.verifyText}>Verify</Text>
          </TouchableOpacity>
        </View>
      )}
      <TextInput
        style={[
          styles.input,
          {
            borderWidth: isEditable ? 1 : null,
            borderColor: isEditable ? '#929292' : '#ccc',
            marginBottom: -10,
          },
        ]}
        placeholder="Email"
        placeholderTextColor="#ccc"
        value={email}
        onChangeText={setEmail}
        editable={isEditable ? true : false}
      />
      <View style={styles.setAlign}>
        {showSendEmail && (
          <TouchableOpacity
            style={[
              styles.sendButton,
              {
                backgroundColor:
                  isEditable && validateEmail(email) ? 'green' : '#929292',
              },
            ]}
            onPress={handleSendEmail}
            disabled={isEditable && validateEmail(email) ? false : true}>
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
      <View>
        {isEditable && showResendEmail && (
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
      </View>

      <TouchableOpacity disabled={isEditable? false : true }  onPress={handleShowDatePicker}>
      <TextInput
        style={[
          styles.input,
          {
            borderWidth: isEditable ? 1 : null,
            borderColor: isEditable ? '#929292' : '#ccc',
          },
        ]}
        placeholder="Date Of Birth"
        placeholderTextColor="#ccc"
        value={DOB}
        onChange={setDOB}
        editable={false}
      />
        <Icon
          name="calendar-today"
          size={24}
          color="#929292"
          style={styles.dateIcon}
        />
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={new Date()}
          mode="date"
          display="default"
          onChange={handleDateChange}
        />
      )}
      <TextInput
        style={[
          styles.address,
          {
            borderWidth: isEditable ? 1 : null,
            borderColor: isEditable ? '#929292' : '#ccc',
          },
        ]}
        placeholder="Address"
        placeholderTextColor="#ccc"
        value={Address}
        onChangeText={setAddress}
        multiline
        row={3}
        editable={isEditable ? true : false}
      />

      <TouchableOpacity style={styles.button} onPress={isEditable?handleSave:handleEdit}>
        <Text style={styles.buttonText}>{isEditable ? 'Save' : 'Edit'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 20,
    // justifyContent: "center",
    paddingTop: 80,
    alignItems: 'center',
  },

  imageContainer: {
    position: 'relative',
    borderWidth: 1,
    borderColor: 'black',
    borderRadius: 50,
    height: 100,
    width: 100,
    marginBottom: 10,
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
  },
  editIcon: {
    position: 'absolute',
    right: 3,
    bottom: 5,
    backgroundColor: 'black',
    borderRadius: 15,
    height: 25,
    width: 25,
  },
  iconCam: {
    top: 3,
    left: 3,
  },
  editText: {
    color: '#00A6FF',
    marginBottom: 30,
  },

  input: {
    backgroundColor: '#F5F5F5',
    // color: "black",
    padding: 15,
    borderRadius: 10,
    width: 340,
    marginBottom: 15,
  },

  dateIcon: {
    top: -53,
    marginLeft:'auto',
    paddingRight:10,
  },
  address: {
    backgroundColor: '#F5F5F5',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    height: 50,
    marginBottom: 15,
    marginTop: -24,
  },

  button: {
    backgroundColor: '#E61C1F',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  sendButton: {
    height: 30,
    width: 70,
    fontSize: 14,
    padding: 5,
    backgroundColor: 'green',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  resentButton: {
    height: 30,
    width: 70,
    fontSize: 14,
    padding: 5,
    backgroundColor: '#E61C1F',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  setAlign: {
    marginLeft: 'auto',
    top: -30,
    right: 7,
  },
  otpContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 30,
    left: 25,
  },
  otpInput: {
    width: 40,
    height: 40,
    backgroundColor: '#F2F3F5',
    borderRadius: 10,
    textAlign: 'center',
    padding: 0,
    fontSize: 17,
    fontWeight: 'bold',
    borderWidth: 1,
    borderColor: 'white',
  },
  veriCon: {
    flexDirection: 'row',
    gap: 60,
    marginVertical: -7,
  },
  verifyButton: {
    height: 30,
    width: 70,
    fontSize: 14,
    backgroundColor: '#E61C1F',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 'auto',
    marginRight: 7,
    top: 4,
  },
  verifyText: {
    color: '#FFF',
    fontSize: 14,
  },
  resendLink: {
    color: '#D22',
    fontSize: 16,
    fontWeight: 'bold',
    top: 5,
  },
});

export default ProfileScreen;
