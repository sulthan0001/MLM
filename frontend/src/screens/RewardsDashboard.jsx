import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    FlatList,
    Alert,
    Modal,
    ScrollView,
  } from "react-native";
  import React, { useState } from "react";
  import { StatusBar } from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
  
  const RewardsScreen = () => {
    const navigation = useNavigation();
    const [currentGrade, setcurrentGrade] = useState("3");
    const [rewards, SetRewards] = useState("Indoor Plant Set");
    const [claimDisplay, setClaimDisplay] = useState({});
    const [rewVisible, setRewVisible] = useState(false);
  
    const handleAlert = (deptName) => {
      setClaimDisplay((prev) => ({ ...prev, [deptName]: !prev[deptName] }));
    };
  
    const earnings = [
      {
        id: "1",
        title: "Grade 1",
        details: "Indoor Plant",
        amount: "180",
        iconColor: "#20C65C",
        color: "#0B8F14",
      },
      {
        id: "2",
        title: "Grade 2",
        details: "",
        amount: "180",
        iconColor: "#3B84EC",
        color: "#3A62EA",
      },
      {
        id: "3",
        title: "Grade 3",
        details: "",
        amount: "180",
        iconColor: "#20C65C",
        color: "#0B8F14",
      },
      {
        id: "4",
        title: "Grade 12",
        details: "Mahindra Thar Car",
        amount: "180",
        iconColor: "#3B84EC",
        color: "#3A62EA",
      },
    ];
    const Modalearnings = [
      {
        id: "1",
        title: "Grade 1",
        details: "Indoor Plant",
        amount: "180",
        iconColor: "#20C65C",
        color: "#0B8F14",
      },
      {
        id: "2",
        title: "Grade 2",
        details: "",
        amount: "180",
        iconColor: "#3B84EC",
        color: "#3A62EA",
      },
      {
        id: "3",
        title: "Grade 3",
        details: "",
        amount: "180",
        iconColor: "#20C65C",
        color: "#0B8F14",
      },
      {
        id: "4",
        title: "Grade 4",
        details: "",
        amount: "180",
        iconColor: "#20C65C",
        color: "#0B8F14",
      },
      {
        id: "5",
        title: "Grade 5",
        details: "",
        amount: "180",
        iconColor: "#3B84EC",
        color: "#3A62EA",
      },
      {
        id: "6",
        title: "Grade 6",
        details: "Smart Phone",
        amount: "180",
        iconColor: "#20C65C",
        color: "#0B8F14",
      },
      {
        id: "7",
        title: "Grade 7",
        details: "Refridgerator",
        amount: "180",
        iconColor: "#20C65C",
        color: "#0B8F14",
      },
      {
        id: "8",
        title: "Grade 8",
        details: "Laptop",
        amount: "180",
        iconColor: "#3B84EC",
        color: "#3A62EA",
      },
      {
        id: "9",
        title: "Grade 9",
        details: "Motor Bike",
        amount: "180",
        iconColor: "#20C65C",
        color: "#0B8F14",
      },
      {
        id: "10",
        title: "Grade 10",
        details: "Tata Tiago Car",
        amount: "180",
        iconColor: "#20C65C",
        color: "#0B8F14",
      },
      {
        id: "11",
        title: "Grade 11",
        details: "Swift Dzire Car",
        amount: "180",
        iconColor: "#3B84EC",
        color: "#3A62EA",
      },
      {
        id: "12",
        title: "Grade 12",
        details: "Mahindra Thar Car",
        amount: "180",
        iconColor: "#3B84EC",
        color: "#3A62EA",
      },
    ];
  
    return (
<ScrollView nestedScrollEnabled={true}>
         <StatusBar barStyle="dark-content" backgroundColor="#E61C1F" />
      <View style={styles.RewardCon}>
        <View style={styles.gradeCon}>
          <View style={styles.gradeLeft}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: "#000000",
                marginBottom: 10,
              }}
            >
              Your Current Level
            </Text>
            <Text style={{ fontSize: 24, fontWeight: "400", color: "#691CA9" }}>
              Grade {currentGrade}
            </Text>
          </View>
          <View style={styles.gradeRight}>
            <TouchableOpacity
              style={styles.gradeButton}
              onPress={() => setRewVisible(true)}
            >
              <Text style={{ fontSize: 10, fontWeight: "600", color: "#6B21A8" }}>
                Next: {rewards}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.BottomCon}>
          <Text style={styles.recentActivityTitle}>Rewards Journey</Text>
          <View style={styles.conditionCon}>
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                marginBottom: 5,
                color: "",
              }}
            >
              Special Rewards :
            </Text>
            <Text style={styles.conText}>
              1. Complete Level 12 in 30 days to get 1 Acre of Land
            </Text>
            <Text style={styles.conText}>
              2. Complete Level 12 in 60 days to get Half Acre of Land
            </Text>
            <Text style={styles.conText}>
              3. Complete Level 12 in 90 days to get Quarter Acre of Land
            </Text>
          </View>
  
          <FlatList
            data={earnings}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            renderItem={({ item }) => {
              const isClaimed = claimDisplay[item.title];
  
              return (
                <View
                  style={[
                    styles.MainactivityItem,
                    {
                      backgroundColor: isClaimed
                        ? "#F0FDF4"
                        : item.title === "Grade 12"
                        ? "#F9FAFB"
                        : "#FFFBEB",
                    },
                  ]}
                >
                  <View>
                    <TouchableOpacity onPress={() => handleAlert(item.title)}>
                      <Text style={styles.activityTitle}>{item.title}</Text>
                      <Text style={styles.activityDetails}>{item.details}</Text>
                    </TouchableOpacity>
                  </View>
                  {isClaimed && (
                    <View style={styles.ClaimCon}>
                      <Text style={styles.ClaimText}>Claimed</Text>
                    </View>
                  )}
                </View>
              );
            }}
          />
        </View>
        <TouchableOpacity
          style={styles.RewButtonCon}
          onPress={() => setRewVisible(true)}
        >
          <Text style={styles.RewButtonText}>View All Rewards</Text>
        </TouchableOpacity>
  
        <Modal
          animationType="fade"
          transparent={true}
          visible={rewVisible}
          onRequestClose={() => {
            setRewVisible(false);
          }}
        >
          <View style={styles.modalBackground}>
            <View style={styles.delmodalView}>
              <FlatList
                data={Modalearnings}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                  const isClaimed = claimDisplay[item.title];
  
                  return (
                    <View
                      style={[
                        styles.ModalactivityItem,
                        {
                          backgroundColor: isClaimed
                            ? "#F0FDF4"
                            : item.title === "Grade 12"
                            ? "#F9FAFB"
                            : "#FFFBEB",
                        },
                      ]}
                    >
                      <View>
                        <TouchableOpacity onPress={() => handleAlert(item.title)}>
                          <Text style={styles.activityTitle}>{item.title}</Text>
                          <Text style={styles.activityDetails}>
                            {item.details}
                          </Text>
                        </TouchableOpacity>
                      </View>
                      {isClaimed && (
                        <View style={styles.ClaimCon}>
                          <Text style={styles.ClaimText}>Claimed</Text>
                        </View>
                      )}
                    </View>
                  );
                }}
              />
  
              <View style={styles.PCon}>
                <TouchableOpacity
                  onPress={() => setRewVisible(!rewVisible)}
                  style={styles.ConButton}
                >
                  <Text style={styles.textStyle}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
      </ScrollView>
    );
  };
  
  export default RewardsScreen;
  
  // const styles = StyleSheet.create({
  //   centeredView: {
  //     flex: 1,
  //     backgroundColor:'white',
  //     justifyContent: "center",
  //     alignItems: "center",
  //   },
  //   modalBackground: {
  //     flex: 1,
  //     backgroundColor: "rgba(0,0,0,0.8)",
  //     justifyContent: "center",
  //     alignItems: "center",
  //   },
  //   delmodalView: {
  //     marginVertical: 45,
  //     backgroundColor: "white",
  //     borderRadius: 20,
  //     paddingHorizontal: 20,
  //     paddingVertical: 30,
  //     alignItems: "center",
  //     shadowColor: "#000",
  //     shadowOffset: { width: 0, height: 2 },
  //     shadowOpacity: 0.25,
  //     shadowRadius: 4,
  //     elevation: 5,
  //   },
  //   button: {
  //     borderRadius: 20,
  //     padding: 10,
  //     elevation: 2,
  //   },
  //   buttonOpen: {
  //     backgroundColor: "#F194FF",
  //   },
  //   textStyle: {
  //     color: "white",
  //     fontSize: 14,
  //     fontWeight: "600",
  //     textAlign: "center",
  //   },
  //   delmodalText: {
  //     fontSize: 16,
  //     fontWeight: "500",
  //     textAlign: "center",
  //   },
  //   RewardCon: {
  //     backgroundColor:'#fff',
  //     justifyContent: "center",
  //     alignItems: "center",
  //     paddingTop:30,
  //   },
  //   gradeCon: {
  //     backgroundColor: "#FAF5FF",
  //     width: "95%",
  //     borderRadius: 10,
  //     padding: 20,
  //     flexDirection: "row",
  //     alignItems: "center",
  //     justifyContent: "space-between",
  //     marginVertical: 20,
  //     top:20,
  //     marginBottom:30,
  //   },
  //   conditionCon: {
  //     backgroundColor: "#F9FAFB",
  //     width: "100%",
  //     borderRadius: 10,
  //     padding: 15,
  //     marginTop: 10,
  //     marginBottom: 10,
  //   },
  //   gradeButton: {
  //     backgroundColor: "#fff",
  //     padding: 8,
  //     borderRadius: 15,
  //     elevation: 5,
  //     top: 10,
  //   },
  //   recentActivityTitle: {
  //     fontSize: 18,
  //     fontWeight: "700",
  //     color: "#252525",
  //   },
  //   ModalactivityItem: {
  //     flexDirection: "row",
  //     alignItems: "center",
  //     width: 280,
  //     paddingVertical: 20,
  //     paddingHorizontal: 20,
  //     backgroundColor: "#F9FAFC",
  //     marginBottom: 10,
  //     borderRadius: 10,
  //   },
  //   activityIcon: {
  //     width: 12,
  //     height: 12,
  //     borderRadius: 6,
  //     marginRight: 10,
  //     elevation: 5,
  //   },
  //   MainactivityItem: {
  //     flexDirection: "row",
  //     alignItems: "center",
  //     paddingVertical: 20,
  //     paddingHorizontal: 10,
  //     backgroundColor: "#F9FAFC",
  //     marginBottom: 10,
  //     borderRadius: 10,
  //   },
  //   activityTitle: {
  //     fontSize: 16,
  //     fontWeight: "500",
  //   },
  //   activityDetails: {
  //     fontSize: 16,
  //     color: "#00000080",
  //     paddingTop: 3,
  //   },
  //   conText: {
  //     color: "#000000",
  //     fontSize: 11.5,
  //     fontWeight: "500",
  //     marginBottom: 3,
  //   },
  
  //   ClaimCon: {
  //     marginLeft: "auto",
  //     backgroundColor: "#22C55E",
  //     borderRadius: 4,
  //   },
  //   ClaimText: {
  //     padding: 4,
  //     fontSize: 10,
  //     color: "#fff",
  //   },
  //   BottomCon: {
  //     width: "90%",
  //   },
  //   RewButtonCon: {
  //     width: "90%",
  //     height: 48,
  //     // left:20,
  //     borderRadius: 10,
  //     backgroundColor: "#E61C1F",
  //     marginTop: 40,
  //     marginBottom:10
  //   },
  //   RewButtonText: {
  //     margin: "auto",
  //     color: "#FFFFFF",
  //     fontSize: 16,
  //     fontWeight: 500,
  //   },
  //   PCon: {
  //     flexDirection: "row",
  //     alignItems: "center",
  //     borderWidth: 1,
  //     borderColor: "#ccc",
  //     borderRadius: 10,
  //     width: "50%",
  //     backgroundColor: "#C4C4C433",
  //     top: 15,
  //   },
  //   ConButton: {
  //     flex: 1,
  //     fontSize: 16,
  //     backgroundColor: "#E61C1F",
  //     padding: 10,
  //     borderRadius: 10,
  //   },
  //   textStyle: {
  //     color: "white",
  //     fontSize: 14,
  //     fontWeight: "600",
  //     textAlign: "center",
  //   },
  // });

  const styles = StyleSheet.create({
    centeredView: {
      flex: 1,
      backgroundColor: 'white',
      justifyContent: "center",
      alignItems: "center",
    },
    modalBackground: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.8)",
      justifyContent: "center",
      alignItems: "center",
    },
    delmodalView: {
      marginVertical: hp('5%'),
      backgroundColor: "white",
      borderRadius: wp('5%'),
      paddingHorizontal: wp('5%'),
      paddingVertical: hp('4%'),
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: { width: 0, height: hp('0.3%') },
      shadowOpacity: 0.25,
      shadowRadius: wp('1%'),
      elevation: 5,
    },
    button: {
      borderRadius: wp('5%'),
      padding: hp('1.2%'),
      elevation: 2,
    },
    buttonOpen: {
      backgroundColor: "#F194FF",
    },
    textStyle: {
      color: "white",
      fontSize: wp('3.5%'),
      fontWeight: "600",
      textAlign: "center",
    },
    delmodalText: {
      fontSize: wp('4%'),
      fontWeight: "500",
      textAlign: "center",
    },
    RewardCon: {
      backgroundColor: '#fff',
      justifyContent: "center",
      alignItems: "center",
      paddingTop: hp('6%'),
      paddingBottom:hp('2%'),
    },
    gradeCon: {
      backgroundColor: "#FAF5FF",
      width: wp('95%'),
      borderRadius: wp('5%'),
      padding: wp('5%'),
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      marginVertical: hp('2%'),
      marginBottom: hp('3%'),
      marginTop: hp('5%'),
    },
    conditionCon: {
      backgroundColor: "#F9FAFB",
      width: '100%',
      borderRadius: wp('5%'),
      padding: wp('4.5%'),
      marginTop: hp('1.5%'),
      marginBottom: hp('2%'),
    },
    gradeButton: {
      backgroundColor: "#fff",
      padding: wp('2.5%'),
      borderRadius: wp('5%'),
      elevation: 5,
      top: hp('1%'),
    },
    recentActivityTitle: {
      fontSize: wp('4.5%'),
      fontWeight: "700",
      color: "#252525",
    },
    ModalactivityItem: {
      flexDirection: "row",
      alignItems: "center",
      width: wp('75%'),
      paddingVertical: hp('2.5%'),
      paddingHorizontal: wp('5%'),
      backgroundColor: "#F9FAFC",
      marginBottom: hp('1.5%'),
      borderRadius: wp('3%'),
    },
    activityIcon: {
      width: wp('3%'),
      height: wp('3%'),
      borderRadius: wp('1.5%'),
      marginRight: wp('3%'),
      elevation: 5,
    },
    MainactivityItem: {
      flexDirection: "row",
      alignItems: "center",
      paddingVertical: hp('2.5%'),
      paddingHorizontal: wp('3%'),
      backgroundColor: "#F9FAFC",
      marginBottom: hp('1.5%'),
      borderRadius: wp('3%'),
    },
    activityTitle: {
      fontSize: wp('4%'),
      fontWeight: "500",
    },
    activityDetails: {
      fontSize: wp('4%'),
      color: "#00000080",
      paddingTop: hp('0.5%'),
    },
    conText: {
      color: "#000000",
      fontSize: wp('3%'),
      fontWeight: "500",
      marginBottom: hp('0.5%'),
    },
    ClaimCon: {
      marginLeft: "auto",
      backgroundColor: "#22C55E",
      borderRadius: wp('1%'),
    },
    ClaimText: {
      padding: wp('1%'),
      fontSize: wp('2.5%'),
      color: "#fff",
    },
    BottomCon: {
      width: wp('90%'),
    },
    RewButtonCon: {
      width: wp('90%'),
      height: hp('6%'),
      borderRadius: wp('3%'),
      backgroundColor: "#E61C1F",
      marginTop: hp('5%'),
      marginBottom: hp('1.5%'),
      justifyContent: 'center',
      alignItems: 'center',
    },
    RewButtonText: {
      color: "#FFFFFF",
      fontSize: wp('4%'),
      fontWeight: '500',
    },
    PCon: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: "#ccc",
      borderRadius: wp('3%'),
      width: wp('50%'),
      backgroundColor: "#C4C4C433",
      top: hp('2%'),
    },
    ConButton: {
      flex: 1,
      fontSize: wp('4%'),
      backgroundColor: "#E61C1F",
      padding: hp('1.5%'),
      borderRadius: wp('3%'),
      textAlign: "center",
      color: "white",
    },
  });
  