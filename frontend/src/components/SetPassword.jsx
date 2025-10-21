import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native'
import React, { useState } from 'react'
import Roadmap from '../assets/orangedesign.png'
import { StatusBar } from 'react-native';



const SetPassword = () => {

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
        }
    };

    return (
        <View style={styles.Container}>
             <StatusBar barStyle="dark-content" backgroundColor="white" />
            <Image source={Roadmap} style={styles.RoadMap} />
            <View style={styles.HeadCon}>
                <Text style={styles.HeadText}>Set Password</Text>
                <Text style={styles.subText}>sign in to access your account</Text>
            </View>
            <View style={styles.PCon}>
                <TextInput
                    style={styles.PInput1}
                    placeholder="New Password"
                    placeholderTextColor="grey"
                    value={newPassword}
                    onChangeText={setNewPassword}
                    secureTextEntry={true}
                />
                <TextInput
                    style={styles.PInput1}
                    placeholder="Confirm Password"
                    placeholderTextColor="grey"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry={true}
                />

            </View>

            <TouchableOpacity style={styles.SubmitButton} onPress={handleResetPassword}>
                <Text style={styles.SubmitText}>Submit</Text>
            </TouchableOpacity>
        </View>
    )
}

export default SetPassword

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
        left: 20,
        bottom: 10,
        fontSize: 28,
        fontWeight: 800,
    },
    subText: {
        fontSize: 16,
        fontWeight: 300,
        left: -30,
    },
    HeadCon: {
        left: 110,
        top: -77,
    },
    PCon: {
        flexDirection: 'column',
        gap: 10,
        left:5,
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
    SubmitButton: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#E61C1F',
        width: '93%',
        height: 48,
        borderRadius: 10,
        left: 10,
        top:50,
    },

    SubmitText: {
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 18,
        fontWeight: 500,
        color: '#fff',
    },


})

