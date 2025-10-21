import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native'
import React, { useState } from 'react'
import Roadmap from '../assets/orangedesign.png';
import { StatusBar } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';


const RegisterNowSCreen = () => {

    const [email, setEmail] = useState('');
    const [emailError, setEmailError] = useState('');

    const validateEmail = (email) => {
        return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
    };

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

        if (isValid) {
            Alert.alert('Success', 'Validation Successful!');
        }
    };

    return (
        <View style={styles.Container}>
             <StatusBar barStyle="dark-content" backgroundColor="white" />
            <Image source={Roadmap} style={styles.RoadMap} />
            <View style={styles.HeadCon}>
                <Text style={styles.HeadText}>Register Now</Text>
                <Text style={styles.subText}>Please enter the  email address or Mobile number</Text>
            </View>         
            <View style={styles.PCon}>
                <TextInput
                    style={styles.PInput1}
                    placeholder="Enter your mobile number / Email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    placeholderTextColor="gray"
                />
                 {emailError ? <Text style={styles.errorText}>{emailError}</Text> : null}
            
            </View>

            <TouchableOpacity style={styles.ContinueButton} onPress={handleLogin}>
                <Text style={styles.ContinueText}>Continue</Text>
            </TouchableOpacity>

        </View>
    )
}

export default RegisterNowSCreen

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    RoadMap: {
        width: 309,
        height: 251,
        top: 36,
        left: 74,
    },
    errorBorder: {
        borderColor: 'red',
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        alignSelf: 'flex-start',
        marginLeft: 15,
    },
    HeadText: {
        bottom: 10,
        fontSize: 28,
        fontWeight: 800,
    },
    subText: {
        fontSize: 16,
        fontWeight: 300,
        right:100,
        bottom:5,
    },
    HeadCon: {
        left: 110,
        top: -77,
    },
    PCon: {
        top:30,
        flexDirection: 'column',
        gap:10,
    },
    PInput1: {
        fontSize: 16,
        color: '#00000080',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        width: '90%',
        left: 14,
        backgroundColor: '#5A5A5A33',
        padding: 10,
    },
    ContinueButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#E61C1F',
        width: '93%',
        height: 48,
        borderRadius: 10,
        left: 10,
        top:70,
    },
    ContinueText: {
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 18,
        fontWeight: 500,
        color: '#fff',
    },
})

