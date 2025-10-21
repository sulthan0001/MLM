import {
    Image,
    StyleSheet,
    Text,
    View,
    TextInput,
    TouchableOpacity,
    ScrollView,
    Alert
  } from 'react-native';
  import { StatusBar } from 'react-native';
  import React, {useState} from 'react';
  import UserImage from '../assets/Userimage.png';
  import {Menu} from 'react-native-paper';
  import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
  import DateTimePicker from '@react-native-community/datetimepicker';
  import Icon from 'react-native-vector-icons/MaterialIcons';
  import { useNavigation } from '@react-navigation/native';
  import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
  
  const indianStates = [
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal',
  ];
  
  const CompleteProfile = () => {
    const navigation = useNavigation();
    const [profileName, setProfileName] = useState('Vaibhav Pattar');
    const [profileEmail, setProfileEmail] = useState(
      'vaibhavpattar@srnritsolutions',
    );
    const [stateMenuVisible, setStateMenuVisible] = useState(false);
    const [selectedState, setSelectedState] = useState('');
    const [pinCode, changePinCode] = useState('');
    const [city, setCity] = useState('');
    const [address, setAddress] = useState('');
    const [DOB, setDOB] = useState('');
    const [showPicker, setShowPicker] = useState(false);
    const [errorMessage, setErrorMessage] = useState();
  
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
  
    const handleComplete = () =>{
      if (!selectedState || !pinCode || !city || !address || !DOB){
            Alert.alert("Please fill in required fields.");
      }
      else{
             
              if(pinCode.length === 6 ){
                navigation.navigate('Sponsorship');
              }else{
                return 
              }
      }
    }
  
    return (
      <ScrollView style={styles.MainCon}>
                     <StatusBar barStyle="dark-content" backgroundColor="white" />
        <View style={styles.ProfileCon}>
         <TouchableOpacity onPress={()=> navigation.navigate('Verify your identity')}>
         <Image source={UserImage} style={styles.ProfileImg} />
         </TouchableOpacity>
          <Text style={styles.ProfileName}>{profileName}</Text>
          <Text style={styles.ProfileEmail}>{profileEmail}</Text>
        </View>

        <View style={styles.FormCon}>
        <TouchableOpacity onPress={handleShowDatePicker}>
          <TextInput
            style={styles.Dobinput}
            placeholder="Date of Birth"
            placeholderTextColor="#00000080"
            value={DOB}
            onChangeText={setDOB}
            editable={false}
          />

            <Icon
              name="calendar-today"
              size={24}
              color="grey"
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
            multiline={true}
            numberOfLines={5}
            style={styles.Addressinput}
            placeholder="Enter your full address"
            placeholderTextColor="#00000080"
            value={address}
            onChangeText={setAddress}
          />
  
          <TextInput
            style={styles.Dobinput}
            placeholder="Enter your city"
            placeholderTextColor="#00000080"
            value={city}
            onChangeText={setCity}
          />

          
          <Menu
            visible={stateMenuVisible}
            onDismiss={() => setStateMenuVisible(false)}
            anchor={
              <TouchableOpacity onPress={() => setStateMenuVisible(true)}>
                <View style={styles.dropdownInput}>
                  <Text style={{color: selectedState ? '#000' : '#00000080'}}>
                    {selectedState || 'Select State'}
                  </Text>
                  <MaterialIcons name="arrow-drop-down" size={24} color="grey" />
                </View>
              </TouchableOpacity>
            }>
            <ScrollView style={{maxHeight: 200}}>
              {indianStates.map((state, index) => (
                <Menu.Item
                  key={index}
                  title={state}
                  onPress={() => {
                    setSelectedState(state);
                    setStateMenuVisible(false);
                  }}
                />
              ))}
            </ScrollView>
          </Menu>
  
          <TextInput
            style={styles.Dobinput}
            placeholder="Enter pin code"
            placeholderTextColor="#00000080"
            value={pinCode}
            maxLength={6}
            keyboardType={'numeric'}
            onChangeText={changePinCode}
          />
  
          {/* <View style={styles.VerifyCon}>
                      <Text style={styles.VerifyHead}>Verify your identity</Text>
                      <Text style={styles.VerifyBody}>
                          We use facial recognition for security. This helps prevent fraud and ensures fair distribution of rewards
                      </Text>
                      <TouchableOpacity style={styles.VerButtonCon}>
                          <Text style={styles.VerButtonText}>Complete face verification</Text>
                      </TouchableOpacity>
                  </View> */}
  
          <TouchableOpacity style={styles.ComButtonCon} onPress={handleComplete}>
            <Text style={styles.ComButtonText}>Complete & Proceed</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };
  
  // const styles = StyleSheet.create({
  //   MainCon: {flex: 1, padding: 10, backgroundColor: '#fff'},
  //   ProfileCon: {justifyContent: 'center', alignItems: 'center'},
  //   ProfileImg: {width: 72, height: 72, borderWidth: 1, borderRadius: 50},
  //   ProfileName: {
  //     marginVertical: 5,
  //     fontSize: 20,
  //     fontWeight: '700',
  //     color: '#181D27',
  //   },
  //   ProfileEmail: {fontSize: 16, color: '#ABABAB'},
  //   Dobinput: {
  //     width: '95%',
  //     height: 48,
  //     borderRadius: 10,
  //     backgroundColor: '#C4C4C433',
  //     paddingLeft: 20,
  //     left: 10,
  //     marginTop: 10,
  //   },
  //   Addressinput: {
  //     width: '95%',
  //     height: '17%',
  //     borderRadius: 10,
  //     paddingLeft: 15,
  //     backgroundColor: '#C4C4C433',
  //     left: 10,
  //     textAlignVertical: 'top',
  //     marginTop: 10,
  //   },
  //   VerifyCon: {
  //     width: '95%',
  //     padding: 10,
  //     backgroundColor: '#EFF6FF',
  //     borderRadius: 10,
  //     left: 10,
  //     marginTop: 10,
  //   },
  //   VerifyHead: {
  //     color: '#252525',
  //     fontSize: 14,
  //     fontWeight: '600',
  //     marginBottom: 3,
  //   },
  //   VerifyBody: {color: '#535050', fontSize: 12, marginBottom: 5},
  //   VerButtonCon: {
  //     backgroundColor: '#FFFFFF',
  //     width: '45%',
  //     borderRadius: 10,
  //     left: '50%',
  //   },
  //   VerButtonText: {fontSize: 10, padding: 8, color: '#3A62EA'},
  //   ComButtonCon: {
  //     width: '95%',
  //     height: 48,
  //     left: 10,
  //     borderRadius: 10,
  //     backgroundColor: '#E61C1F',
  //     marginTop: 40,
  //     justifyContent: 'center',
  //     alignItems: 'center',
  //   },
  //   ComButtonText: {color: '#FFFFFF', fontSize: 16, fontWeight: '600'},
  //   dropdownInput: {
  //     flexDirection: 'row',
  //     justifyContent: 'space-between',
  //     alignItems: 'center',
  //     width: '95%',
  //     height: 48,
  //     borderRadius: 10,
  //     backgroundColor: '#C4C4C433',
  //     paddingHorizontal: 20,
  //     left: 10,
  //     marginTop: 10,
  //   },
  //   dateIcon: {position: 'absolute', bottom: 13, left: 300},
  // });

  const styles = StyleSheet.create({
  MainCon: {
    flex: 1,
    padding: wp("4%"),
    backgroundColor: "#fff",
  },
  ProfileCon: {
    justifyContent: "center",
    alignItems: "center",
  },
  ProfileImg: {
    width: wp("18%"),
    height: wp("18%"),
    borderWidth: 1,
    borderRadius: wp("9%"),
  },
  ProfileName: {
    marginVertical: hp("1%"),
    fontSize: hp("2.5%"),
    fontWeight: "700",
    color: "#181D27",
  },
  ProfileEmail: {
    fontSize: hp("2%"),
    color: "#ABABAB",
  },
  Dobinput: {
    width: wp("95%"),
    height: hp("6%"),
    borderRadius: wp("2%"),
    backgroundColor: "#F2F3F5",
    paddingLeft: wp("5%"),
    marginTop: hp("1.5%"),
    alignSelf: "center",
  },
  Addressinput: {
    width: wp("95%"),
    height: hp("17%"),
    borderRadius: wp("2%"),
    paddingLeft: wp("4%"),
    backgroundColor: "#F2F3F5",
    textAlignVertical: "top",
    marginTop: hp("2%"),
    alignSelf: "center",
  },
  // VerifyCon: {
  //   width: wp("95%"),
  //   padding: wp("3%"),
  //   backgroundColor: "#EFF6FF",
  //   borderRadius: wp("2%"),
  //   marginTop: hp("1.5%"),
  //   alignSelf: "center",
  // },
  // VerifyHead: {
  //   color: "#252525",
  //   fontSize: hp("1.8%"),
  //   fontWeight: "600",
  //   marginBottom: hp("0.5%"),
  // },
  // VerifyBody: {
  //   color: "#535050",
  //   fontSize: hp("1.5%"),
  //   marginBottom: hp("1%"),
  // },
  // VerButtonCon: {
  //   backgroundColor: "#FFFFFF",
  //   width: wp("45%"),
  //   borderRadius: wp("2%"),
  //   alignSelf: "flex-end",
  // },
  // VerButtonText: {
  //   fontSize: hp("1.4%"),
  //   padding: hp("1%"),
  //   color: "#3A62EA",
  //   textAlign: "center",
  // },
  ComButtonCon: {
    width: wp("95%"),
    height: hp("6%"),
    borderRadius: wp("2%"),
    backgroundColor: "#E61C1F",
    marginTop: hp("10%"),
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },
  ComButtonText: {
    color: "#FFFFFF",
    fontSize: hp("2%"),
    fontWeight: "600",
  },
  dropdownInput: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: wp("95%"),
    height: hp("6%"),
    borderRadius: wp("2%"),
    backgroundColor: "#F2F3F5",
    paddingHorizontal: wp("5%"),
    marginTop: hp("2%"),
    alignSelf: "center",
  },
  dateIcon: {
    position: "absolute",
    bottom: hp("1.7%"),
    left: wp("80%"),
  },
});
  
  import {Provider as PaperProvider} from 'react-native-paper';
  
  export default function CompleteDetails() {
    return (
      <PaperProvider>
        <CompleteProfile />
      </PaperProvider>
    );
  }
  