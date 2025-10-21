import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Roadmap from '../assets/orangedesign.png'
import google from '../assets/google.png'
import facebook from '../assets/facebook.png'
import twitter from '../assets/twitter.png'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { StatusBar } from 'react-native';

const WelcomePage = () => {
    return (
        <View style={styles.Container}>
             <StatusBar barStyle="dark-content" backgroundColor="white" />
            <Image source={Roadmap} style={styles.RoadMap} />
            <View style={styles.HeadCon}>
                <Text style={styles.HeadText}>Welcome back</Text>
                <Text style={styles.subText}>sign in to access your account</Text>
            </View>
            <View style={styles.PCon}>
                <View style={styles.CouCon}>
                    <Text style={styles.countryCode}>+91</Text>
                </View>
                <TextInput
                    style={styles.PInput}
                    placeholder="Enter your mobile number.."
                    placeholderTextColor="gray"
                    keyboardType="numeric"
                    maxLength={10}

                />
                <TouchableOpacity style={styles.iconInput}>
                    <MaterialIcons name="phone" size={24} color="grey" />
                </TouchableOpacity>

            </View>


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
            
            <TouchableOpacity style={styles.NextButton}>
                <Text style={styles.NextText}>Next</Text>
                <MaterialIcons name="keyboard-arrow-right" size={24} color="#fff" style={{right:140}} />
            </TouchableOpacity>
            <View style={styles.RegCon}>
                <Text style={styles.MemText}>
                    New member?
                </Text>
                <TouchableOpacity>
                    <Text style={styles.RegText}>
                        Register now

                    </Text>
                </TouchableOpacity>


            </View>

        </View>
    )
}

export default WelcomePage

const styles = StyleSheet.create({
    Container: {
        flex: 1,
        backgroundColor: "#fff",
    },
    RoadMap: {
        width: 309,
        height: 251,
        top: 46,
        left: 74,

    },
    HeadText: {
        fontSize: 24,
        fontWeight: 800,
    },
    subText: {
        fontSize: 16,
        fontWeight: 300,
        left: -20,
        paddingTop: 10,

    },
    HeadCon: {
        left: 110,
        top: -67,

    },
    PInput: {
        flex: 1,
        fontSize: 16,
        color: '#00000080',
        padding: 10,
    },
    countryCode: {
        top: 10,
        fontSize: 16,
        color: '#00000080',

    },
    CouCon: {
        backgroundColor: '#5A5A5A33',
        width: 40,
        height: "124%",
        paddingVertical: 5,
        paddingLeft: 5,
        top: 'auto',
        borderTopStartRadius: 10,
        borderBottomStartRadius: 10,


    },
    orText: {
        fontSize: 14,
        fontWeight: 400,
    },
    iconInput:{
 right:10,
    },
    orContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 20,
        padding: 10,
    },
    line: {
        flex: 1,
        height: 1,
        backgroundColor: '#ddd',
    },
    orText: {
        marginHorizontal: 10,
        color: '#666',
    },
    iconCon: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 35,
        paddingBottom: 80,
    },
    icons: {
        width: 30,
        height: 30,
    },
    icons1: {
        width: 25,
        height: 25,
    },
    NextButton: {
        flexDirection:'row',
        justifyContent:'center',
        alignItems:'center',
        backgroundColor: '#E61C1F',
        width: '93%',
        height: 48,
        borderRadius: 10,
        marginTop: 30,
        left: 10,
    },

    NextText: {
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 18,
        fontWeight: 500,
        color: '#fff',
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: 'auto',
        marginBottom: 'auto',
    },
    RegCon: {
        flexDirection: 'row',
        marginTop: 20,
        marginLeft: 'auto',
        marginRight: 'auto',
    },
    RegText: {
        color: '#3A62EA',
        fontSize: 13,
        fontWeight: 500,
        marginLeft: 5,

    },
    MemText: {
        fontSize: 13,
        fontWeight: 400,
    },
    PCon: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        paddingVertical: 5,
        alignItems: 'center',
        width: '90%',
        left: 14,
        backgroundColor: '#5A5A5A33',
    }
})

