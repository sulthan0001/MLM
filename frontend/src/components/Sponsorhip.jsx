import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    CheckBox,
  } from "react-native";
  import React, { useState } from "react";
  import { RadioButton, Checkbox } from "react-native-paper";
  import { StatusBar } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { useFocusEffect } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
  
  const Sponsorship = () => {

    const navigation = useNavigation('');
    const [selectedValue, setSelectedValue] = useState("option1");
    const [checked, setChecked] = useState(false);

      useFocusEffect(
                  React.useCallback(() => {
                    const onBackPress = () => {
                      console.log("Back press blocked on SignInScreen");
                      return true;
                    };
              
                    const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
              
                    return () => subscription.remove();
                  }, [])
                );
                
    return (
      <View style={styles.MainCon}>
         <StatusBar barStyle="dark-content" backgroundColor="#E61C1F" />
        <View style={styles.SponCard}>
          <View style={styles.CardTop}>
            <View style={styles.TopLeft}>
              <Text
                style={{ fontSize: 16, fontWeight: "700", color: "#060606CC" }}
              >
                Sponsorship Fee
              </Text>
              <Text
                style={{ fontSize: 12, fontWeight: "400", color: "#00000080" }}
              >
                One-time payment for lifetime membership
              </Text>
            </View>
            <View style={styles.TopRight}>
              <Text style={{ fontSize: 16, fontWeight: "700" }}>
                &#8377; 1000
              </Text>
            </View>
          </View>
          <View style={styles.CardMiddle}>
            <View style={styles.MiddleTop}>
              <Text
                style={{ fontSize: 12, fontWeight: "400", color: "#00000080" }}
              >
                Processing Fee
              </Text>
              <Text
                style={{ fontSize: 12, fontWeight: "700", color: "#000000B2" }}
              >
                &#8377; 0
              </Text>
            </View>
            <View style={styles.MiddleBottom}>
              <Text
                style={{ fontSize: 12, fontWeight: "400", color: "#00000080" }}
              >
                GST (0%)
              </Text>
              <Text
                style={{ fontSize: 12, fontWeight: "700", color: "#000000B2" }}
              >
                &#8377; 0
              </Text>
            </View>
          </View>
          <View style={styles.CardBottom}>
            <Text style={{ fontSize: 14, fontWeight: "700", color: "#060606CC" }}>
              Payable Amount
            </Text>
            <Text style={{ fontSize: 16, fontWeight: "700" }}>&#8377; 1000</Text>
          </View>
        </View>
  
        <View style={styles.radioGroup}>
          <Text style={styles.RadioHead}>How Would you like to Pay?</Text>
  
          <View style={styles.radioButton}>
            <RadioButton
              value="upi"
              status={selectedValue === "option1" ? "checked" : "unchecked"}
              onPress={() => setSelectedValue("option1")}
              color="#007BFF"
              style={styles.Checkbox}
            />
            <Text style={styles.radioLabel}>UPI</Text>
          </View>
  
          <View style={styles.radioButton}>
            <RadioButton
              value="card"
              status={selectedValue === "option2" ? "checked" : "unchecked"}
              onPress={() => setSelectedValue("option2")}
              color="#007BFF"
            />
            <Text style={styles.radioLabel}>Credit/Debit Card</Text>
          </View>
  
          <View style={styles.radioButton}>
            <RadioButton
              value="netBanking"
              status={selectedValue === "option3" ? "checked" : "unchecked"}
              onPress={() => setSelectedValue("option3")}
              color="#007BFF"
            />
            <Text style={styles.radioLabel}>Net Banking</Text>
          </View>
          <View>
            <View style={styles.checkboxContainer}>
              <View style={styles.checkboxWrapper}>
                <Checkbox
                  status={checked ? "checked" : "unchecked"}
                  onPress={() => setChecked(!checked)}
                  color="#007AFF"
                  uncheckedColor="#888"
                />
              </View>
              <View style={{ flexDirection: "column" }}>
                <Text style={styles.label}>
                  I Understand this is a one-time membership fee and I have read
                  the
                </Text>
                <TouchableOpacity>
                  <Text
                    style={{ fontSize: 13, fontWeight: "400", color: "#3B84EC" }}
                  >
                    refund policy
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
        <TouchableOpacity style={[styles.PayButtonCon,{backgroundColor:checked ? "#E61C1F" : "#929292"}]}
        disabled={checked ? false : true} onPress={()=> navigation.navigate('SignInScreen')}>
          <Text style={styles.PayButtonText}>Pay &#8377; 1,000</Text>
        </TouchableOpacity>
      </View>
    );
  };
  
  export default Sponsorship;
  
  // const styles = StyleSheet.create({
  //   MainCon: {
  //     flex: 1,
  //     justifyContent: "center",
  //     alignItems: "center",
  //     backgroundColor:'white'
  //   },
  //   SponCard: {
  //     width: "90%",
  //     borderRadius: 10,
  //     backgroundColor: "#FAF3FF",
  //     padding: 10,
  //     top:20,
  //   },
  //   CardTop: {
  //     flexDirection: "row",
  //     justifyContent: "space-between",
  //     padding: 10,
  //     borderBottomColor: "#CAC1C1",
  //     borderBottomWidth: 0.5,
  //   },
  //   MiddleTop: {
  //     flexDirection: "row",
  //     justifyContent: "space-between",
  //   },
  //   MiddleBottom: {
  //     flexDirection: "row",
  //     justifyContent: "space-between",
  //   },
  //   CardBottom: {
  //     flexDirection: "row",
  //     justifyContent: "space-between",
  //     padding: 10,
  //   },
  //   CardMiddle: {
  //     padding: 10,
  //     borderBottomColor: "#CAC1C1",
  //     borderBottomWidth: 0.5,
  //   },
  //   PayButtonCon: {
  //     width: "90%",
  //     height: 48,
  //     // left:20,
  //     borderRadius: 10,
  //     marginTop: 40,
  //   },
  //   PayButtonText: {
  //     margin: "auto",
  //     color: "#FFFFFF",
  //     fontSize: 16,
  //     fontWeight: 600,
  //   },
  //   radioGroup: {
  //     alignItems: "center",
  //     marginTop: 20,
  //     width: "100%",
  //     padding: 16,
  //     gap: 20,
  //   },
  //   radioButton: {
  //     flexDirection: "row",
  //     alignItems: "center",
  //     width: "100%",
  //     borderWidth: 0.5,
  //     borderColor: "#00000080",
  //     borderRadius: 10,
  //     padding: 8,
  //   },
  //   radioLabel: {
  //     marginLeft: 4,
  //     fontSize: 14,
  //     fontWeight: "600",
  //     color: "#000",
  //   },
  //   RadioHead: {
  //     fontSize: 15,
  //     fontWeight: "600",
  //     left: -70,
  //   },
  //   checkboxContainer: {
  //     flexDirection: "row",
  //     alignItems: "center",
  //   },
  //   label: {
  //     fontSize: 10,
  //     fontWeight: "400",
  //     // marginLeft: 3,
  //   },
  //   checkboxWrapper: {
  //     transform: [{ scale: 0.8 }],
  //   },
  // });

  const styles = StyleSheet.create({
    MainCon: {
        flex: 1,
        justifyContent: "center",
        alignItems: 'center',
        backgroundColor: 'white',
    },
    SponCard: {
        width: wp('90%'),
        borderRadius: wp('2%'),
        backgroundColor: '#FAF3FF',
        padding: wp('3%'),
    },
    CardTop: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: wp('3%'),
        borderBottomColor: '#CAC1C1',
        borderBottomWidth: 0.5,
    },
    MiddleTop: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    MiddleBottom: {
        flexDirection: "row",
        justifyContent: "space-between",
    },
    CardBottom: {
        flexDirection: "row",
        justifyContent: "space-between",
        padding: wp('3%'),
    },
    CardMiddle: {
        padding: wp('3%'),
        borderBottomColor: '#CAC1C1',
        borderBottomWidth: 0.5,
    },
    PayButtonCon: {
        width: wp('90%'),
        height: hp('6%'),
        borderRadius: wp('2%'),
        backgroundColor: '#E61C1F',
        marginTop: hp('5%'),
    },
    PayButtonText: {
        textAlign: 'center',
        color: '#FFFFFF',
        // fontSize: wp('4%'),
        fontSize:16,
        fontWeight: '500',
        lineHeight: hp('6%'),
    },
    radioGroup: {
        alignItems: 'center',
        marginTop: hp('2%'),
        width: '100%',
        padding: wp('4%'),
        gap: hp('2%'),
    },
    radioButton: {
        flexDirection: 'row',
        alignItems: 'center',
        width: '100%',
        borderWidth: 0.5,
        borderColor: '#00000080',
        borderRadius: wp('2%'),
        padding: wp('2%'),
    },
    radioLabel: {
        marginLeft: wp('2%'),
        fontSize: wp('3.5%'),
        fontWeight: '600',
        color: '#000',
    },
    RadioHead: {
        fontSize: wp('4%'),
        fontWeight: '600',
        marginLeft: wp('-40%'),
    },
    checkboxContainer: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: wp('5%'),
    },
    label: {
        fontSize: wp('2.5%'),
        fontWeight: '400',
    },
    checkboxWrapper: {
        transform: [{ scale: 0.9 }],
        bottom: hp('0.5%'),
    },
});