import React, { useEffect, useRef } from 'react';
import { View, Animated, StyleSheet, Text,Button, TouchableOpacity } from 'react-native';
import SuccessImage from '../assets/Successmark.png'; 
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

const PasswordChanged = () => { 
const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1, 
        duration: 500, 
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1, 
        duration: 500, 
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
                   <StatusBar barStyle="dark-content" backgroundColor="white" />
      <Animated.Image
        source={SuccessImage}
        style={[styles.successImage, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}
      />
      <Text style={styles.text}>Password Changed! </Text>
      <Text style={styles.title}>Your password has been changed succesfully</Text>
      <View>
        <TouchableOpacity style={styles.BackButton}  onPress={()=> navigation.navigate('SignInScreen')}>
                       <Text style={styles.BackText}>Back to Sign In</Text>
        </TouchableOpacity>
      </View>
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
  successImage: {
    width: wp('20%'),
    height: hp('10.2%'),
  },
text:{
    fontSize:28,
    fontFamily:'italic',
    marginTop:hp('2%'),
},
title:{
    fontSize:16,
    color:'#8391A1',
},
BackButton: {
    flexDirection: 'column',
    backgroundColor: '#E61C1F',
    borderRadius: 40,
    marginTop:('5%'),
},
BackText: {
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 18,
    fontWeight: 500,
    color: '#fff',
    padding:wp('2.5%'),
},
});
export default PasswordChanged;