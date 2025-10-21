import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
  RefreshControl,
  Alert,
} from 'react-native';
import React, {useState, useCallback} from 'react';
import Roadmap from '../assets/orangedesign.png';
import google from '../assets/google.png';
import facebook from '../assets/facebook.png';
import twitter from '../assets/twitter.png';
import {useNavigation, useFocusEffect} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {StatusBar, BackHandler} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import {RFPercentage, RFValue} from 'react-native-responsive-fontsize';

const SignInScreen = () => {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const validateEmail = (email) =>
    /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);

const handleLogin = () => {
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
 
    if (!password) {
      setPasswordError('Password is required');
      isValid = false;
    } else {
      setPasswordError('');
    }
 
    if (isValid) {
      if (email === 'admin@gmail.com'&&password==="1234") {
        navigation.navigate('AdminDashboard');
      } else {
        navigation.navigate('Home Dashboard');
      }
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    setEmail('');
    setPassword('');
    setEmailError('');
    setPasswordError('');
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => {
        console.log('Back press blocked on SignInScreen');
        return true;
      };

      const subscription = BackHandler.addEventListener(
        'hardwareBackPress',
        onBackPress,
      );
      return () => subscription.remove();
    }, []),
  );

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }>
        <View style={styles.Container}>
          <Image source={Roadmap} style={styles.RoadMap} />
          <View style={styles.HeadCon}>
            <Text style={styles.HeadText}>Sign In</Text>
            <Text style={styles.subText}>sign in to access your account</Text>
          </View>
          <View style={styles.PCon}>
            <TextInput
              style={[
                styles.PInput1,
                {borderColor: emailError ? 'red' : '#ccc'},
              ]}
              placeholder="Enter your mobile number / Email"
              value={email}
              onChangeText={setEmail}
              keyboardType="default"
              autoCapitalize="none"
              placeholderTextColor="gray"
            />
            {emailError && <Text style={styles.errorText}>{emailError}</Text>}
            <TextInput
              style={[
                styles.PInput1,
                {borderColor: passwordError ? 'red' : '#ccc'},
              ]}
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              placeholderTextColor="gray"
              autoCapitalize="none"
            />
            {passwordError && (
              <Text style={styles.errorText}>{passwordError}</Text>
            )}
          </View>

          <TouchableOpacity>
            <Text
              onPress={() => navigation.navigate('ForgetPassword')}
              style={styles.forgotPassword}>
              Forgotten password?
            </Text>
          </TouchableOpacity>

          <View style={styles.orContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>or continue with</Text>
            <View style={styles.line} />
          </View>

          <View style={styles.iconCon}>
            <TouchableOpacity>
              <Image source={google} style={styles.icons} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image source={facebook} style={styles.icons} />
            </TouchableOpacity>
            <TouchableOpacity>
              <Image source={twitter} style={styles.icons1} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.NextButton} onPress={handleLogin}>
            <Text style={styles.NextText}>Login</Text>
          </TouchableOpacity>

          <View style={styles.RegCon}>
            <Text style={styles.MemText}>New member?</Text>
            <TouchableOpacity
              onPress={() => navigation.navigate('AccountScreen')}>
              <Text style={styles.RegText}>Register now</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaProvider>
  );
};

export default SignInScreen;

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: hp('3%'),
    paddingBottom: hp('5%'),
    paddingHorizontal: wp('5%'),
    alignItems: 'center',
  },
  RoadMap: {
    width: wp('77%'),
    height: hp('30.1%'),
    marginTop: hp('4%'),
    marginLeft: wp('39%'),
    alignSelf: 'center',
  },
  HeadCon: {
    alignItems: 'center',
    marginBottom: hp('10%'),
    marginTop: hp('-14%'),
    marginLeft: wp('1%'),
  },
  HeadText: {
    // fontSize: wp('7%'),
    fontSize: RFValue(22),
    fontWeight: 'bold',
    paddingBottom: hp('2%'),
  },
  subText: {
    // fontSize: wp('4.2%'),
    fontSize: RFValue(14),
    color: 'gray',
  },
  PCon: {
    width: '100%',
    gap: hp('1.5%'),
    marginBottom: hp('2%'),
    marginTop: hp('-4.5%'),
  },
  PInput1: {
    fontSize: wp('4%'),
    borderWidth: 1,
    borderRadius: wp('2%'),
    backgroundColor: '#C4C4C433',
    padding: wp('3%'),
    width: '100%',
  },
  errorText: {
    color: 'red',
    fontSize: wp('3.5%'),
    marginLeft: wp('2%'),
  },
  forgotPassword: {
    color: 'gray',
    fontSize: wp('3.5%'),
    alignSelf: 'flex-end',
    marginLeft: wp('55%'),
    marginVertical: hp('1%'),
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: hp('1.5%'),
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#ddd',
  },
  orText: {
    marginHorizontal: wp('3%'),
    color: '#666',
    // fontSize: wp('3.8%'),
    fontSize: RFValue(12),
  },
  iconCon: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: wp('12%'),
    marginBottom: hp('15%'),
    marginTop: hp('2%'),
  },
  icons: {
    width: wp('8%'),
    height: wp('8%'),
  },
  icons1: {
    width: wp('7%'),
    height: wp('7%'),
  },
  NextButton: {
    backgroundColor: '#E61C1F',
    width: '100%',
    height: hp('6.5%'),
    borderRadius: wp('2%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  NextText: {
    color: '#fff',
    // fontSize: wp('4.5%'),
    fontSize: RFValue(15),
    fontWeight: '600',
  },
  RegCon: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: hp('2.5%'),
    marginBottom: hp('3%'),
  },
  MemText: {
    // fontSize: wp('3.8%'),
    fontSize: RFValue(12),
  },
  RegText: {
    fontSize: RFValue(12),
    color: '#3A62EA',
    marginLeft: wp('2%'),
    fontWeight: '600',
  },
});
