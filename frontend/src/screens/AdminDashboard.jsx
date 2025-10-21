import {
    StyleSheet,
    Text,
    View,
    TouchableOpacity,
    Image,
    TextInput,
    ActivityIndicator,
    Modal,
    Alert,
    ScrollView,
  }  from "react-native";
  import React, { useState, useEffect, useRef } from "react";
  import analyticsChart from "../assets/analytic.jpg";
  import Icon from "react-native-vector-icons/MaterialIcons";
  import { StatusBar } from 'react-native';
  import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { BackHandler } from 'react-native';
import {  RefreshControl } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
  
  const AdminDashboard = () => {
    const [dummyUsers, setDummyUsers] = useState([
      {
        id: 1,
        name: "Ravi Teja",
        grade: 3,
        referrals: 5,
        earnings: 500,
        email: "ravi@gmail.com",
        phoneno: "9182535538",
        password: "ravi123",
        conpassword: "ravi123",
      },
      {
        id: 2,
        name: "Sulthan Basha",
        grade: 2,
        referrals: 3,
        earnings: 200,
        email: "basha@gmail.com",
        phoneno: "9191919191",
        password: "basha123",
        conpassword: "basha123",
      },
      {
        id: 3,
        name: "Suneel",
        grade: 1,
        referrals: 10,
        earnings: 300,
        email: "suneel@gmail.com",
        phoneno: "9292929292",
        password: "suneel123",
        conpassword: "suneel123",
      },
    ]);
  
    const navigation = useNavigation();
    const [totalMem, setTotalMem] = useState("1,234");
    const [activeMem, setActiveMem] = useState("1,100");
    const [recentTran, setRecentTran] = useState("45");
    const [totalEarnings, setTotalEarnings] = useState("10,000");
    const [commision, setCommision] = useState("2,000");
    const [Pendingwithdrawals, setPendingWithdrawals] = useState("500");
    const [query, setQuery] = useState("");
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
  
    const [delMessageVisible, setDelMessageVisible] = useState(false);
  
    const [editModalVisible, setEditModalVisible] = useState(false);
    const [delModalVisible, setDelModalVisible] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [editName, setEditName] = useState("");
    const [editEmail, setEditEmail] = useState("");
    const [editPhoneNo, setEditPhoneNo] = useState("");
    const [editPassword, setEditPassword] = useState("");
    const [editConfirmPassword, setEditConfirmPassword] = useState("");
    const [showPhoneSendOtp, setShowPhoneSendOtp] = useState(true);
    const [showPhoneSent, setShowPhoneSent] = useState(false);
    const [showMailSendOtp, setShowMailSendOtp] = useState(true);
    const [showMailSent, setShowMailSent] = useState(false);
    const [phoneOTPVer, setPhoneOTPVer] = useState(false);
    const [mailOTPVer, setMailOTPVer] = useState(false);
    const [showVerified,setShowVerified] = useState(false);
    const [showVerifiedEmail,setShowVerifiedEmail] = useState(false);
    const [refreshing, setRefreshing] = useState(false);
  
    const [mailotp, setMailOtp] = useState(["", "", "", ""]);
    const [phoneotp, setPhoneOtp] = useState(["", "", "", ""]);
    const inputPhoneRefs = useRef([]);
    const inputMailRefs = useRef([]);


  
    const handlePhoneOtpChange = (text, index) => {
      if (text.length > 1) return;
      const newPhoneOtp = [...phoneotp];
      newPhoneOtp[index] = text;
      setPhoneOtp(newPhoneOtp);
  
      if (text && index < 3) {
        inputPhoneRefs.current[index + 1]?.focus();
      }
    };
    const handleMailOtpChange = (text, index) => {
      if (text.length > 1) return;
      const newMailOtp = [...mailotp];
      newMailOtp[index] = text;
      setMailOtp(newMailOtp);

      if (text && index < 3) {
        inputMailRefs.current[index + 1]?.focus();
      }
    };
  
    const handlePhoneKeyPress = (e, index) => {
      if (e.nativeEvent.key === "Backspace" && !phoneotp[index] && index > 0) {
        inputPhoneRefs.current[index - 1]?.focus();
      }
    };
    const handleMailKeyPress = (e, index) => {
      if (e.nativeEvent.key === "Backspace" && !mailotp[index] && index > 0) {
        inputMailRefs.current[index - 1]?.focus();
      }
    };
  
    const verifyPhoneOtp = () => {
      const enteredOtp = phoneotp.join("");
      if (enteredOtp === "1234") {
        Alert.alert("OTP Verified Successfully");
        setShowVerified(true);
        setShowPhoneSent(false);
    
        setPhoneOTPVer(true);
      } else {
        Alert.alert("Error", "Incorrect OTP");
      }
    };
  
    const verifyMailOtp = () => {
      const enteredOtp = mailotp.join("");
      if (enteredOtp === "5678") {
        Alert.alert("OTP Verified Successfully");
        setMailOTPVer(true);
        setShowVerifiedEmail(true);
        setShowMailSent(false);
      } else {
        Alert.alert("Error", "Incorrect OTP");
      }
    };
  
    useEffect(() => {
      if (query.length > 0) {
        const delayDebounce = setTimeout(() => {
          fetchUser(query);
        }, 500);
  
        return () => clearTimeout(delayDebounce);
      } else {
        setUser(null);
      }
    }, [query]);
  
    const fetchUser = async (searchQuery) => {
      setLoading(true);
      try {
        setTimeout(() => {
          const searchLower = searchQuery.toLowerCase();
  
          const foundUser = dummyUsers.find(
            (user) =>
              user.name.toLowerCase().includes(searchLower) ||
              user.id.toString() === searchLower
          );
  
          setUser(foundUser || null);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error("Error fetching user:", error);
        setUser(null);
        setLoading(false);
      }
    };
  
    useEffect(() => {
      let timer;
      if (delMessageVisible) {
        timer = setTimeout(() => {
          setDelMessageVisible(false);
        }, 1000);
      }
      return () => clearTimeout(timer);
    }, [delMessageVisible]);
  
  
    const handleEdit = (user) => {
      setSelectedUser(user);
      setEditName(user.name);
      setEditEmail(user.email);
      setEditPhoneNo(user.phoneno ? user.phoneno.toString() : "");
      setEditPassword(user.password);
      setEditConfirmPassword(user.conpassword);
      setEditModalVisible(true);
    };
  
    const saveEdit = () => {
      if (editPassword !== editConfirmPassword) {
        Alert.alert("Error", "Passwords do not match!");
        return;
      }
  
      if (selectedUser) {
        setDummyUsers((prevUsers) =>
          prevUsers.map((user) =>
            user.id === selectedUser.id
              ? {
                  ...user,
                  name: editName,
                  email: editEmail,
                  phoneno: editPhoneNo,
                  password: editPassword,
                }
              : user
          )
        );
      }
      setEditModalVisible(false);
      setPhoneOTPVer(false);
      setMailOTPVer(false);
      setShowPhoneSent(false);
      setShowMailSent(false);
      setShowPhoneSendOtp(true);
      setShowMailSendOtp(true);
      setMailOtp(["", "", "", ""]);
      setPhoneOtp(["", "", "", ""]);
      setShowVerified(false);
      setShowVerifiedEmail(false);
    };
  
    const handleDelete = (id) => {
      setDummyUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
      setDelModalVisible(false);
      setDelMessageVisible(true);
    };
    const handlePhoneOtpPress = () => {
      setShowPhoneSendOtp(false);
      setShowPhoneSent(true);
    };
    const handleMailOtpPress = () => {
      setShowMailSendOtp(false);
      setShowMailSent(true);
    };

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
            const onRefresh=()=>{
              console.log("refreshing...");
              setRefreshing(true);
              setTimeout(() => {
                const updatedUser = [...dummyUsers]
                setDummyUsers(updatedUser);
                setRefreshing(false);
              }, 1000);
            }

    return (
      <ScrollView refreshControl={
                                  <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                              }>
        <View style={styles.MainCon}>
         <StatusBar barStyle="dark-content" backgroundColor="#E61C1F" />
       
      <TouchableOpacity style={styles.logCon}   onPress={()=> navigation.navigate('SignInScreen')} >
      <Text style={styles.logButton}>Logout</Text>
      </TouchableOpacity>
      <Text style={styles.HeadingText}>Overview</Text>
        <View style={styles.OverCon}>
          <View style={[styles.cardbutton, styles.Earning]}>
            <Text style={styles.cardText}>Total Members</Text>
            <Text
              style={{
                color: "#376AED",
                fontSize: 14,
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: 5,
              }}
            >
              {totalMem}
            </Text>
          </View>
          <View style={[styles.cardbutton, styles.Referrals]}>
            <Text style={styles.cardText}>Active Members</Text>
            <Text
              style={{
                color: "#16A34A",
                fontSize: 14,
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: 5,
              }}
            >
              {activeMem}
            </Text>
          </View>
          <View style={[styles.cardbutton, styles.Rewards]}>
            <Text style={styles.cardText}>Recent Transactions</Text>
            <Text
              style={{
                color: "#F8A401",
                fontSize: 14,
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: 5,
              }}
            >
              {recentTran}
            </Text>
          </View>
        </View>

        <Modal
          animationType="fade"
          transparent={true}
          visible={editModalVisible}
          onRequestClose={() => {
            setEditModalVisible(!editModalVisible);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>Edit Details :</Text>
              <TouchableOpacity
                style={styles.closeIcon}
                onPress={() => setEditModalVisible(!editModalVisible)}
              >
                <Icon name="close" size={24} color="#929292" style={{bottom:10}} />
              </TouchableOpacity>

              <View style={styles.PCon}>
                <TextInput
                  style={styles.PInput}
                  placeholder="Name"
                  placeholderTextColor="#00000080"
                  value={editName}
                  onChangeText={setEditName}
                />
              </View>

              <View style={styles.PCon}>
                <TextInput
                  style={styles.PInput}
                  placeholder="Phone Number"
                  placeholderTextColor="#00000080"
                  keyboardType="numeric"
                  maxLength={10}
                  value={editPhoneNo}
                  onChangeText={setEditPhoneNo}
                  editable={showVerified?false:true}
                />
                {showPhoneSendOtp && (
                  <TouchableOpacity
                    style={styles.OtpButton}
                    onPress={handlePhoneOtpPress}
                  >
                    <Text style={styles.OtpButtonText}>Send OTP</Text>
                  </TouchableOpacity>
                )}
                {showPhoneSent && (
                  <TouchableOpacity style={styles.sentOtpButton}>
                    <Text style={styles.OtpButtonText}>Resend</Text>
                  </TouchableOpacity>
                )}
                {showVerified && (
                          <TouchableOpacity
                            style={[styles.OtpButton, { backgroundColor: "#929292" }]}
                            disabled={true}
                          >
                            <Text style={{ color: "#fff" }}>Verified</Text>
                          </TouchableOpacity>
                        )}
              </View>
              {showPhoneSent && (
                <View style={styles.OtpCon}>
                  {phoneotp.map((maildigit, index) => (
                    <TextInput
                      key={index}
                      ref={(ref) => (inputPhoneRefs.current[index] = ref)}
                      style={styles.otpInput}
                      keyboardType="number-pad"
                      maxLength={1}
                      value={maildigit}
                      onChangeText={(text) => handlePhoneOtpChange(text, index)}
                      onKeyPress={(e) => handlePhoneKeyPress(e, index)}
                      autoFocus={index === 0}
                    />
                  ))}
                  <TouchableOpacity
                    style={styles.Verifybutton}
                    onPress={verifyPhoneOtp}
                  >
                    <Text style={styles.VerifybuttonText}>Verify OTP</Text>
                  </TouchableOpacity>
                </View>
              )}

              <View style={styles.PCon}>
                <TextInput
                  style={styles.PInput}
                  placeholder="Email Address"
                  placeholderTextColor="#00000080"
                  value={editEmail}
                  onChangeText={setEditEmail}
                  editable={showVerifiedEmail?false:true}
                />
                {showMailSendOtp && (
                  <TouchableOpacity
                    style={styles.OtpButton}
                    onPress={handleMailOtpPress}
                  >
                    <Text style={styles.OtpButtonText}>Send OTP</Text>
                  </TouchableOpacity>
                )}
                {showMailSent && (
                  <TouchableOpacity style={styles.sentOtpButton}>
                    <Text style={styles.OtpButtonText}>Resend</Text>
                  </TouchableOpacity>
                )}
                {showVerifiedEmail && (
                          <TouchableOpacity
                            style={[styles.OtpButton, { backgroundColor: "#929292" }]}
                            disabled={true}
                          >
                            <Text style={{ color: "#fff" }}>Verified</Text>
                          </TouchableOpacity>
                        )}
              </View>
              {showMailSent && (
                <View style={styles.OtpCon}>
                  {mailotp.map((pnodigit, index) => (
                    <TextInput
                      key={index}
                      ref={(ref) => (inputMailRefs.current[index] = ref)}
                      style={styles.otpInput}
                      keyboardType="number-pad"
                      maxLength={1}
                      value={pnodigit}
                      onChangeText={(text) => handleMailOtpChange(text, index)}
                      onKeyPress={(e) => handleMailKeyPress(e, index)}
                      autoFocus={index === 0}
                    />
                  ))}
                  <TouchableOpacity
                    style={styles.Verifybutton}
                    onPress={verifyMailOtp}
                  >
                    <Text style={styles.VerifybuttonText}>Verify OTP</Text>
                  </TouchableOpacity>
                </View>
              )}
              <View style={styles.PCon}>
                <TextInput
                  style={styles.PInput}
                  placeholder="Password"
                  placeholderTextColor="gray"
                  value={editPassword}
                  onChangeText={setEditPassword}
                />
              </View>
              <View style={styles.PCon}>
                <TextInput
                  style={styles.PInput}
                  placeholder="Confirm Password"
                  placeholderTextColor="gray"
                  value={editConfirmPassword}
                  onChangeText={setEditConfirmPassword}
                />
              </View>
              <View style={styles.PCon}>
                <TouchableOpacity
                  onPress={saveEdit}
                  style={[
                    styles.ConButton,
                    {
                      backgroundColor:
                        editName &&
                        editPassword &&
                        editPassword &&
                        editConfirmPassword &&
                        phoneOTPVer &&
                        mailOTPVer
                          ? "#E61C15"
                          : "#929292",
                    },
                  ]}
                  disabled={
                    editName &&
                    editEmail &&
                    editPhoneNo &&
                    editPassword &&
                    editConfirmPassword &&
                    phoneOTPVer &&
                    mailOTPVer
                      ? false
                      : true
                  }
                >
                  <Text style={styles.textStyle}>Confirm</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
  
      
        <Modal
          animationType="fade"
          transparent={true}
          visible={delMessageVisible}
          onRequestClose={() => {
            setDelModalVisible(!delMessageVisible);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.delmodalView}>
              <View style={styles.iconContainer}>
              <Icon name="delete-outline" size={44} color="white" style={{top:10,left:11}} />
              </View>
              <Text style={styles.delmodalText}>
                The member you are selected has been deleted !
              </Text>
            </View>
          </View>
        </Modal>
  
        <Modal visible={delModalVisible} transparent animationType="fade">
          <View
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgba(0,0,0,0.8)",
            }}
          >
            <View
              style={{ backgroundColor: "white", padding: 20, borderRadius: 10 }}
            >
              <Text style={{ fontSize: 14, fontWeight: "500" }}>
                Are you sure you want to delete this user?
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  marginTop: 30,
                }}
              >
                <TouchableOpacity onPress={() => handleDelete(selectedUser?.id)}>
                  <Text
                    style={{ color: "#E61C15", fontWeight: "500", fontSize: 14 }}
                  >
                    Yes, Delete
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setDelModalVisible(false)}>
                  <Text
                    style={{
                      color: "#00000080",
                      fontWeight: "500",
                      fontSize: 14,
                    }}
                  >
                    Cancel
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
  
        <View style={styles.memCon}>
          <Text style={styles.memtitle}>Member Management</Text>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search.."
              placeholderTextColor="gray"
              value={query}
              onChangeText={setQuery}
              loading={loading}
            />
            {loading && (
              <ActivityIndicator
                size="small"
                style={{
                  marginTop: 10,
                  bottom: 41,
                  marginLeft: "auto",
                  marginRight: 10,
                }}
              />
            )}
          </View>
          {user ? (
            <View style={styles.SearchSuggs}>
              <View style={styles.searchID}>
                <Text style={styles.searchTitle}>ID</Text>
                <Text style={styles.searchSubTitle}>{user.id}</Text>
              </View>
              <View style={styles.searchName}>
                <Text style={styles.searchTitle}>Name</Text>
                <Text style={styles.searchSubTitle}>{user.name}</Text>
              </View>
              <View style={styles.searchGrade}>
                <Text style={styles.searchTitle}>Grade</Text>
                <Text style={styles.searchSubTitle}>{`Grade ${user.grade}`}</Text>
              </View>
              <View style={styles.searchRef}>
                <Text style={styles.searchTitle}>Referrals</Text>
                <Text style={styles.searchSubTitle}>{user.referrals}</Text>
              </View>
              <View style={styles.searchEar}>
                <Text style={styles.searchTitle}>Earnings</Text>
                <Text style={styles.searchSubTitle}>{`₹ ${user.earnings}`}</Text>
              </View>
              <View style={styles.searchAc}>
                <TouchableOpacity onPress={() => handleEdit(user)}>
                    <Icon name="edit-square" size={18} color="#FF3D00" style={styles.searchIcon}/>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => {
                    setSelectedUser(user);
                    setDelModalVisible(true);
                  }}
                >
                    <Icon name="delete" size={20} color="#FF3D00" style={styles.searchIcon}/>
                </TouchableOpacity>
        
              </View>
            </View>
          ) : query.length > 0 && !loading ? (
            <Text style={{ marginTop: 10, textAlign: "center" }}>
              No user found
            </Text>
          ) : null}
  
          
        </View>
  
        <Text style={styles.HeadingText}>Financial Overview</Text>
  
        <View style={styles.FinOverCon}>
          <View style={styles.Finbutton}>
            <Text style={styles.FinText}>Total Earnings</Text>
            <Text
              style={{
                color: "#fff",
                fontSize: 12,
                fontWeight: "400",
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: 7,
              }}
            >
              &#8377; {totalEarnings}
            </Text>
          </View>
          <View style={styles.Finbutton}>
            <Text style={styles.FinText}>Comminsions Paid</Text>
            <Text
              style={{
                color: "#fff",
                fontSize: 12,
                fontWeight: "400",
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: 7,
              }}
            >
              &#8377; {commision}
            </Text>
          </View>
          <View style={styles.Finbutton}>
            <Text style={styles.FinText}>Pending Withdrawals</Text>
            <Text
              style={{
                color: "#fff",
                fontSize: 12,
                fontWeight: "400",
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: 7,
              }}
            >
              &#8377; {Pendingwithdrawals}
            </Text>
          </View>
        </View>
        <View style={styles.BottomPart}>
          <Text style={styles.HeadingText}>Analytics</Text>
          <View style={styles.imgCon}>
            <Image
              source={analyticsChart}
              style={{ width: "100%", height: 220, borderRadius: 10}}
            />
          </View>
        </View>
        </View>
      </ScrollView>
    );
  };
  
  export default AdminDashboard;
  
  const styles = StyleSheet.create({
    MainCon: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor:'white',
      paddingTop:40,
    },
    OverCon: {
      flexDirection: "row",
      justifyContent: "space-between",
      width: "95%",
    },
    cardbutton: {
      paddingVertical: 10,
      // paddingHorizontal:15,
      width: "30%",
      elevation: 3,
      borderRadius: 10,
      backgroundColor: "#EFF6FF",
    },
    Earning: {
      backgroundColor: "#EFF6FF",
    },
    Referrals: {
      backgroundColor: "#F0FDF4",
    },
    Rewards: {
      backgroundColor: "#FEFBEA",
    },
    HeadingText: {
      fontSize: 16,
      fontWeight: "600",
      marginRight: "auto",
      marginLeft: 10,
      marginBottom: 40,
      top:20,
    },
    cardText: {
      fontSize: 11,
      fontWeight: "500",
      color: "#5B5F62",
      marginLeft: "auto",
      marginRight: "auto",
    },
    cardSubText: {
      color: "#F8A401",
      fontSize: 14,
      marginLeft: "auto",
      marginRight: "auto",
    },
    Finbutton: {
      paddingVertical: 13,
      // paddingHorizontal:15,
      width: "31%",
      elevation: 3,
      borderRadius: 10,
      backgroundColor: "#E61C15",
    },
    FinText: {
      fontSize: 11,
      fontWeight: "700",
      color: "#fff",
      marginLeft: "auto",
      marginRight: "auto",
    },
    FinOverCon: {
      flexDirection: "row",
      justifyContent: "space-between",
      width: "95%",
    },
    memtitle: {
      fontSize: 16,
      fontWeight: "600",
      textAlign: "left",
      alignSelf: "flex-start",
      marginRight: "auto",
      marginBottom: 15,
      marginLeft: -5,
    },
    searchContainer: {
      // flex: 1,
      backgroundColor: "#ffffff",
      borderRadius: 16,
      borderWidth: 1,
      borderColor: "#ccc",
      overflow: "hidden",
      width: 340,
      alignSelf: "flex-start",
      height: 33,
      marginLeft: 2,
      marginBottom: 15,
    },
    searchInput: {
      height: 40,
      borderRadius: 16,
      textAlignVertical: "center",
      backgroundColor: "white",
      width: "100%",
      marginTop: -3,
      marginLeft: 20,
    },
    searchSuggCon: {
      // backgroundColor:"blue",
      height: 80,
    },
    headView: {
      alignItems: "flex-start",
      padding: 10,
      backgroundColor: "#fff",
      width: "100%",
    },
    memCon: {
      paddingVertical: 20,
    },
    SearchSuggs: {
      width: "95%",
      backgroundColor: "#FAF5FF",
      height: "auto",
      flexDirection: "row",
      justifyContent: "space-between",
      paddingHorizontal: 10,
      paddingVertical: 20,
      borderRadius: 12,
    },
    searchTitle: {
      fontSize: 12,
      fontWeight: "500",
      color: "#691CA9",
      marginBottom: 20,
    },
    searchSubTitle: {
      fontSize: 11,
      fontWeight: "500",
      color: "#5B5F62",
    },
    BottomPart: {
      marginTop: 20,
      paddingBottom:40,
      width: "95%",
    },
    centeredView: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.8)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalView: {
      margin: 30,
      backgroundColor: "white",
      borderRadius: 20,
      padding: 20,
      alignItems: "center",
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    button: {
      borderRadius: 20,
      padding: 10,
      elevation: 2,
    },
    buttonOpen: {
      backgroundColor: "#F194FF",
    },
    buttonClose: {
      backgroundColor: "#E61C1F",
    },
    textStyle: {
      color: "white",
      fontSize: 14,
      fontWeight: "600",
      textAlign: "center",
    },
    modalText: {
      marginBottom: 15,
      fontSize: 16,
      fontWeight: "600",
      marginRight: "auto",
    },
    modalInput: {
      width: "100%",
      paddingVertical: 20,
      paddingHorizontal: 100,
      height: 40,
      backgroundColor: "#C4C4C433",
    },
    modalInputCon: {
      width: "70%",
      height: 20,
    },
    PCon: {
      flexDirection: "row",
      alignItems: "center",
      borderWidth: 1,
      borderColor: "#ccc",
      borderRadius: 10,
      width: "100%",
      backgroundColor: "#C4C4C433",
      marginVertical: 8,
    },
    PInput: {
      flex: 1,
      fontSize: 14,
      color: "#00000080",
      padding: 10,
    },
    ConButton: {
      flex: 1,
      fontSize: 16,
      backgroundColor: "#E61C1F",
      padding: 10,
      borderRadius: 10,
    },
    delmodalText: {
      fontSize: 16,
      fontWeight: "500",
      textAlign: "center",
    },
    delmodalView: {
      margin: 45,
      backgroundColor: "white",
      borderRadius: 20,
      paddingHorizontal: 20,
      paddingBottom: 30,
      paddingTop: -10,
      alignItems: "center",
      borderTopWidth: 4,
      borderTopColor: "#E61C1F",
      shadowColor: "#000",
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,
    },
    iconContainer: {
      width: 65,
      height: 65,
      borderRadius: "50%",
      backgroundColor: "#E61C1F",
      textAlign: "center",
      top: -35,
    },
    closeIcon: {
      marginLeft: "auto",
      top: -35,
      padding: 5,
    },
    OtpButton: {
      backgroundColor: "darkgreen",
      padding: 6,
      borderRadius: 10,
      marginRight: 3,
    },
    sentOtpButton: {
      backgroundColor: "darkgreen",
      paddingVertical: 6,
      paddingHorizontal: 20,
      borderRadius: 10,
      marginRight: 3,
    },
    OtpButtonText: {
      fontSize: 10,
      fontWeight: "500",
      color: "#fff",
    },
    OtpCon: {
      flexDirection: "row",
      flexDirection: "row",
      gap: 10,
      marginBottom: 10,
    },
    otpInput: {
      width: 40,
      height: 40,
      backgroundColor: "#F2F3F5",
      borderRadius: 10,
      textAlign: "center",
      padding: 0,
      fontSize: 14,
      fontWeight: "bold",
      borderWidth: 1,
      borderColor: "white",
    },
    Verifybutton: {
      height: 28,
      width: 70,
      padding: 8,
      backgroundColor: "#E61C15",
      borderRadius: 20,
      top: 5,
    },
    VerifybuttonText: {
      fontSize: 11,
      margin: "auto",
      color: "#fff",
    },
    searchAc: {
      justifyContent: "space-between",
    },
    searchIcon: {
      color: "#691CA9",
    },
    logButton: {
      width: 70,
      height: 30,
      borderRadius: 10,
      color:'white',
      backgroundColor: '#E61C15',
      borderWidth: 1,
      borderColor: "#E61C15",
      textAlign:'center',
      paddingTop:5,
    },
    logCon:{
      top:40,
      left:130,
    }
  });