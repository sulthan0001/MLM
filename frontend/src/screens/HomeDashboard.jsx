// import {
//   StyleSheet,
//   Text,
//   View,
//   Image,
//   TouchableOpacity,
//   FlatList,
//   ScrollView,
// } from 'react-native';
// import React, {useState} from 'react';
// import profile from '../assets/Userimage.png';
// import Icon from 'react-native-vector-icons/MaterialIcons';
// import {useNavigation} from '@react-navigation/native';
// import {SafeAreaProvider} from 'react-native-safe-area-context';
// import {StatusBar} from 'react-native';
// import { useFocusEffect } from '@react-navigation/native';
// import { BackHandler } from 'react-native';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// const Dashboard = () => {
//   const navigation = useNavigation();
//   const [username, SetUserName] = useState('Vaibhav Pattar');
//   const [userId, SetUserId] = useState('MLM7127368');
//   const [refId, setRefId] = useState('4789987498');
//   const [currentGrade, SetCurrentGrade] = useState('3');
//   const [nextGrade, SetNextGrade] = useState('4');
//   const [remMem, SetRemMem] = useState('6');
//   const [earnings, SetEarnings] = useState('7,650');
//   const [referrals, SetReferrals] = useState('10');
//   const [rewards, SetRewards] = useState('10');

//   const recentActivities = [
//     {
//       id: '1',
//       title: 'New referral joined',
//       details: 'ID: MLM7127368',
//       ref: 'Ref Id: 983479878',
//       time: '2h ago',
//       iconColor: '#20C65C',
//     },
//     {
//       id: '2',
//       title: 'Commission received',
//       details: "Level 2 commission from balu's network",
//       time: '2h ago',
//       iconColor: '#3B84EC',
//     },
//   ];

//       useFocusEffect(
//           React.useCallback(() => {
//             const onBackPress = () => {
//               console.log("Back press blocked on SignInScreen");
//               return true;
//             };
      
//             const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      
//             return () => subscription.remove();
//           }, [])
//         );

//   return (
//     <SafeAreaProvider>
//       <StatusBar barStyle="dark-content" backgroundColor="#E61C1F" />
//       <View style={styles.DashboardCon}>
//         <View style={styles.ProfileCon}>
//           <TouchableOpacity
//             style={styles.proCon}
//             onPress={() => navigation.navigate('Profile')}>
//             <View style={styles.ImgCon}>
//               <Image source={profile} style={styles.userimage} />
//             </View>
//             <View style={styles.TextCon}>
//               <Text style={{fontSize: 14, fontWeight: '700', color: '#313131'}}>
//                 Welcome, {username}
//               </Text>
//               <Text
//                 style={{fontSize: 10, fontWeight: '600', color: '#00000080'}}>
//                 ID: {userId}
//               </Text>
//               <Text
//                 style={{fontSize: 10, fontWeight: '600', color: '#00000080'}}>
//                 Ref Id: {refId}
//               </Text>
//             </View>
//           </TouchableOpacity>
//           <View style={{left: 40, bottom: 5}}>
//             <TouchableOpacity style={styles.logBtn}   onPress={()=> navigation.navigate('SignInScreen')}>
//               <Text style={{color: 'white'}}> Logout</Text>
//             </TouchableOpacity>
//           </View>
//         </View>

//         <View style={styles.gradeCon}>
//           <View style={styles.gradeLeft}>
//             <Text style={{fontSize: 14, fontWeight: '500', color: '#33363F'}}>
//               Current Grade
//             </Text>
//             <Text style={{fontSize: 14, fontWeight: '500', color: '#691CA9'}}>
//               Grade {currentGrade}
//             </Text>
//           </View>
//           <View style={styles.gradeRight}>
//             <TouchableOpacity style={styles.gradeButton}>
//               <Text style={{fontSize: 10, fontWeight: '600', color: '#6B21A8'}}>
//                 {remMem} to Grade {nextGrade}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//         <View style={styles.buttonCon}>
//           <TouchableOpacity
//             style={[styles.cardbutton, styles.Earning]}
//             onPress={() => navigation.navigate('Earnings Dashboard ')}>
//             <Text>Earnings</Text>
//             <Text
//               style={{
//                 color: '#376AED',
//                 fontSize: 14,
//                 marginLeft: 'auto',
//                 marginRight: 'auto',
//               }}>
//               {earnings}
//             </Text>
//           </TouchableOpacity>
//           <TouchableOpacity style={[styles.cardbutton, styles.Referrals]}>
//             <Text>Referrals</Text>
//             <Text
//               style={{
//                 color: '#16A34A',
//                 fontSize: 14,
//                 marginLeft: 'auto',
//                 marginRight: 'auto',
//               }}>
//               {referrals}
//             </Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={[styles.cardbutton, styles.Rewards]}
//             onPress={() => navigation.navigate('Rewards')}>
//             <Text>Rewards</Text>
//             <Text
//               style={{
//                 color: '#F8A401',
//                 fontSize: 14,
//                 marginLeft: 'auto',
//                 marginRight: 'auto',
//               }}>
//               {rewards}
//             </Text>
//           </TouchableOpacity>
//         </View>
//         <View style={styles.ToggleCon}>
//           <TouchableOpacity
//             style={styles.ToggleBtn}
//             onPress={() => navigation.navigate('Testimonials')}>
//             <Text style={{color: '#fff'}}>Testimonials</Text>
//           </TouchableOpacity>
//           <TouchableOpacity
//             style={styles.ToggleBtn}
//             onPress={() => navigation.navigate('Withdraw Payment')}>
//             <Text style={{color: '#fff'}}>Withdraw</Text>
//           </TouchableOpacity>
//         </View>
//         <View style={styles.BottomCon}>
//           <Text style={styles.recentActivityTitle}>Recent Activity</Text>
//           <FlatList
//             data={recentActivities}
//             keyExtractor={item => item.id}
//             renderItem={({item}) => (
//               <View style={styles.activityItem}>
//                 <View
//                   style={[
//                     styles.activityIcon,
//                     {backgroundColor: item.iconColor},
//                   ]}
//                 />
//                 <View>
//                   <Text style={styles.activityTitle}>{item.title}</Text>
//                   <Text style={styles.activityDetails}>{item.details}</Text>
//                 </View>
//                 <Text style={styles.activityTime}>{item.time}</Text>
//               </View>
//             )}
//           />
//         </View>
//       </View>
//     </SafeAreaProvider>
//   );
// };
// export default Dashboard;

// const styles = StyleSheet.create({
//   DashboardCon: {
//     flex: 1,
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: 'white',
//   },
//   ProfileCon: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginRight: 'auto',
//     marginLeft: 10,
//     gap: 10,
//     marginTop:-60,
//   },
//   proCon: {
//     flexDirection: 'row',
//     gap: 5,
//   },
//   ImgCon: {
//     height: 31,
//     width: 31,
//     borderRadius: '50%',
//     top: 10,
//   },
//   userimage: {
//     width: 31,
//     height: 31,
//   },
//   logBtn: {
//     paddingVertical: 5,
//     paddingHorizontal: 15,
//     borderRadius: 30,
//     fontSize: 14,
//     backgroundColor: '#E61C15',
//     left:15,
//   },
//   gradeCon: {
//     backgroundColor: '#FAF5FF',
//     width: '95%',
//     borderRadius: 10,
//     padding: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginVertical: 30,
//   },
//   gradeButton: {
//     backgroundColor: '#fff',
//     padding: 8,
//     borderRadius: 15,
//     elevation: 5,
//   },
//   buttonCon: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: '95%',
//   },
//   cardbutton: {
//     paddingVertical: 10,
//     paddingHorizontal: 25,
//     elevation: 3,
//     borderRadius: 10,
//     backgroundColor: '#EFF6FF',
//   },
//   Earning: {
//     backgroundColor: '#EFF6FF',
//   },
//   Referrals: {
//     backgroundColor: '#F0FDF4',
//   },
//   Rewards: {
//     backgroundColor: '#FEFBEA',
//   },
//   ToggleCon: {
//     width: '95%',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginVertical: 30,
//   },
//   ToggleBtn: {
//     paddingVertical: 10,
//     paddingHorizontal: 45,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#E61C15',
//     fontSize: 14,
//     color: '#FFFFFF',
//     backgroundColor: '#E61C15',
//   },
//   recentActivityTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 30,
//   },
//   activityItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 20,
//     paddingHorizontal: 10,
//     backgroundColor: '#F9FAFC',
//     marginBottom: 10,
//     borderRadius: 10,
//   },
//   activityIcon: {
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     marginRight: 10,
//   },
//   activityTitle: {
//     fontSize: 12,
//     fontWeight: '400',
//   },
//   activityDetails: {
//     fontSize: 10,
//     color: '#00000080',
//   },
//   activityTime: {
//     marginLeft: 'auto',
//     fontSize: 12,
//     color: '#00000080',
//   },
//   BottomCon: {
//     width: '95%',
//   },
// });


import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';
import React, {useState} from 'react';
import profile from '../assets/Userimage.png';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {useNavigation} from '@react-navigation/native';
import {useFocusEffect} from '@react-navigation/native';
import {BackHandler} from 'react-native';
import {StatusBar} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Dashboard = () => {
  const navigation = useNavigation();
  const [username, SetUserName] = useState('Ravi Teja R');
  const [userId, SetUserId] = useState('MLM7127368');
  const [refId, setRefId] = useState('4789987498');
  const [currentGrade, SetCurrentGrade] = useState('3');
  const [nextGrade, SetNextGrade] = useState('4');
  const [remMem, SetRemMem] = useState('6');
  const [earnings, SetEarnings] = useState('7,650');
  const [referrals, SetReferrals] = useState('10');
  const [rewards, SetRewards] = useState('10');

  const recentActivities = [
    {
      id: '1',
      title: 'New referral joined',
      details: 'ID: MLM7127368',
      ref: 'Ref Id: 983479878',
      time: '2h ago',
      iconColor: '#20C65C',
    },
    {
      id: '2',
      title: 'Commission received',
      details: "Level 2 commission from balu's network",
      time: '2h ago',
      iconColor: '#3B84EC',
    },
  ];

  useFocusEffect(
    React.useCallback(() => {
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
    <View style={styles.DashboardCon}>
      <StatusBar barStyle="dark-content" backgroundColor="#E61C1F" />
      <View style={styles.ProfileCon}>
        <View style={styles.NameCon}>
        <TouchableOpacity style={styles.ImgCon}>
          <Image source={profile} style={styles.userimage} />
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.TextCon}
          onPress={() => navigation.navigate('Profile')}>
          <Text style={{fontSize: wp('4%'), fontWeight: '700', color: '#313131',marginBottom:wp('1.3%'),}}>
            Welcome, {username}
          </Text>
          <Text style={{fontSize: wp('2.5%'), fontWeight: '600', color: '#00000080'}}>
            ID: {userId}
          </Text>
          <Text style={{fontSize: wp('2.5%'), fontWeight: '600', color: '#00000080'}}>
            Ref Id: {refId}
          </Text>
        </TouchableOpacity>
        </View>
        <View style={{left: 60, bottom: 5}}>
          <TouchableOpacity
            style={styles.logBtn}
            onPress={() => navigation.navigate('SignInScreen')}>
            <Text style={{color: 'white'}}> Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.gradeCon}>
        <View style={styles.gradeLeft}>
          <Text style={{fontSize: 14, fontWeight: '500', color: '#33363F'}}>
            Current Grade
          </Text>
          <Text style={{fontSize: 14, fontWeight: '500', color: '#691CA9'}}>
            Grade {currentGrade}
          </Text>
        </View>
        <View style={styles.gradeRight}>
          <TouchableOpacity style={styles.gradeButton}>
            <Text style={{fontSize: 10, fontWeight: '600', color: '#6B21A8'}}>
              {remMem} to Grade {nextGrade}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.buttonCon}>
        <TouchableOpacity
          style={[styles.cardbutton, styles.Earning]}
          onPress={() => navigation.navigate('Earnings Dashboard ')}>
          <Text>Earnings</Text>
          <Text
            style={{
              color: '#376AED',
              fontSize: 14,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}>
            {earnings}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.cardbutton, styles.Referrals]}>
          <Text>Referrals</Text>
          <Text
            style={{
              color: '#16A34A',
              fontSize: 14,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}>
            {referrals}
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.cardbutton, styles.Rewards]}
          onPress={() => navigation.navigate('Rewards')}>
          <Text>Rewards</Text>
          <Text
            style={{
              color: '#F8A401',
              fontSize: 14,
              marginLeft: 'auto',
              marginRight: 'auto',
            }}>
            {rewards}
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.ToggleCon}>
        <TouchableOpacity
          style={styles.ToggleBtn}
          onPress={() => navigation.navigate('Testimonials')}>
          <Text style={{color: '#fff'}}>Testimonials</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.ToggleBtn}
          onPress={() => navigation.navigate('Withdraw Payment')}>
          <Text style={{color: '#fff'}}>Withdraw</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.BottomCon}>
        <Text style={styles.recentActivityTitle}>Recent Activity</Text>
        <FlatList
          data={recentActivities}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <View style={styles.activityItem}>
              <View
                style={[styles.activityIcon, {backgroundColor: item.iconColor}]}
              />
              <View>
                <Text style={styles.activityTitle}>{item.title}</Text>
                <Text style={styles.activityDetails}>{item.details}</Text>
              </View>
              <Text style={styles.activityTime}>{item.time}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
};
export default Dashboard;

// const styles = StyleSheet.create({
//   DashboardCon: {
//     flex: 1,
//     // justifyContent:'center',
//     alignItems: 'center',
//     backgroundColor: 'white',
//     paddingTop: 40,
//   },
//   ProfileCon: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginRight: 'auto',
//     marginTop: 40,
//     marginBottom: 10,
//     marginLeft: 10,
//     gap: 10,
//   },
//   ImgCon: {
//     height: 31,
//     width: 31,
//     borderRadius: '50%',
//   },
//   userimage: {
//     width: 31,
//     height: 31,
//   },
//   logBtn: {
//     paddingVertical: 5,
//     paddingHorizontal: 15,
//     borderRadius: 30,
//     fontSize: 14,
//     backgroundColor: '#E61C15',
//   },
//   gradeCon: {
//     backgroundColor: '#FAF5FF',
//     width: '95%',
//     borderRadius: 10,
//     padding: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginVertical: 30,
//   },
//   gradeButton: {
//     backgroundColor: '#fff',
//     padding: 8,
//     borderRadius: 15,
//     elevation: 5,
//   },
//   buttonCon: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     width: '95%',
//   },
//   cardbutton: {
//     paddingVertical: 10,
//     paddingHorizontal: 25,
//     elevation: 3,
//     borderRadius: 10,
//     backgroundColor: '#EFF6FF',
//   },
//   Earning: {
//     backgroundColor: '#EFF6FF',
//   },
//   Referrals: {
//     backgroundColor: '#F0FDF4',
//   },
//   Rewards: {
//     backgroundColor: '#FEFBEA',
//   },
//   ToggleCon: {
//     width: '95%',
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginVertical: 30,
//   },
//   ToggleBtn: {
//     paddingVertical: 10,
//     paddingHorizontal: 45,
//     borderRadius: 10,
//     borderWidth: 1,
//     borderColor: '#E61C15',
//     fontSize: 14,
//     color: '#FFFFFF',
//     backgroundColor: '#E61C15',
//   },
//   recentActivityTitle: {
//     fontSize: 18,
//     fontWeight: 'bold',
//     marginBottom: 30,
//   },
//   activityItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 20,
//     paddingHorizontal: 10,
//     backgroundColor: '#F9FAFC',
//     marginBottom: 10,
//     borderRadius: 10,
//   },
//   activityIcon: {
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     marginRight: 10,
//   },
//   activityTitle: {
//     fontSize: 12,
//     fontWeight: '400',
//   },
//   activityDetails: {
//     fontSize: 10,
//     color: '#00000080',
//   },
//   activityTime: {
//     marginLeft: 'auto',
//     fontSize: 12,
//     color: '#00000080',
//   },
//   BottomCon: {
//     width: '95%',
//   },
// });

const styles = StyleSheet.create({
  DashboardCon: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: 'white',
    // paddingTop: hp('7%'),
  },
  NameCon:{
    flexDirection:"row",
    gap:wp('2%'),
    width:wp('50%'),
  },
  ProfileCon: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 'auto',
    marginTop: hp('5%'),
    marginLeft: wp('2%'),
    gap: wp('8%'),
  },
  ImgCon: {
    height: hp('5%'),
    width: hp('5%'),
    borderRadius: hp('2%'),
    overflow: 'hidden',
  },
  TextCon:{
    marginTop:wp('-2%'),
  },
  userimage: {
    width: hp('5%'),
    height: hp('5%'),
  },
  logBtn: {
    paddingVertical: hp('0.7%'),
    paddingHorizontal: wp('4%'),
    borderRadius: wp('8%'),
    fontSize: wp('3.5%'),
    backgroundColor: '#E61C15',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  gradeCon: {
    backgroundColor: '#FAF5FF',
    width: wp('95%'),
    borderRadius: wp('2%'),
    padding: wp('5%'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: hp('4.5%'),
  },
  gradeButton: {
    backgroundColor: '#fff',
    padding: wp('2%'),
    borderRadius: wp('4%'),
    elevation: 5,
  },
  buttonCon: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('95%'),
  },
  cardbutton: {
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('7.5%'),
    elevation: 3,
    borderRadius: wp('3%'),
    backgroundColor: '#EFF6FF',
  },
  Earning: {
    backgroundColor: '#EFF6FF',
  },
  Referrals: {
    backgroundColor: '#F0FDF4',
  },
  Rewards: {
    backgroundColor: '#FEFBEA',
  },
  ToggleCon: {
    width: wp('95%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: hp('4%'),
  },
  ToggleBtn: {
    paddingVertical: hp('1.5%'),
    paddingHorizontal: wp('13%'),
    borderRadius: wp('2%'),
    borderWidth: 1,
    borderColor: '#E61C15',
    fontSize: wp('3.5%'),
    color: '#FFFFFF',
    backgroundColor: '#E61C15',
    textAlign: 'center',
  },
  recentActivityTitle: {
    fontSize: wp('4.5%'),
    fontWeight: 'bold',
    marginBottom: hp('3%'),
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('3%'),
    paddingHorizontal: wp('3%'),
    backgroundColor: '#F9FAFC',
    marginBottom: hp('1.2%'),
    borderRadius: wp('2%'),
  },
  activityIcon: {
    width: wp('3%'),
    height: wp('3%'),
    borderRadius: wp('1.5%'),
    marginRight: wp('2%'),
  },
  activityTitle: {
    fontSize: wp('3.3%'),
    fontWeight: '400',
    marginBottom:hp('0.5%'),
  },
  activityDetails: {
    fontSize: wp('2.9%'),
    color: '#00000080',
  },
  activityTime: {
    marginLeft: 'auto',
    fontSize: wp('3%'),
    color: '#00000080',
  },
  BottomCon: {
    width: wp('95%'),
  },
});

