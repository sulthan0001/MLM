


import { StyleSheet, Text, View, FlatList, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { useNavigation } from '@react-navigation/native';
import { StatusBar } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const EarningsScreen = () => {
  const navigation = useNavigation();
  const [total, setTotal] = useState('1,180');
  const [available, setAvailable] = useState('5,750');
  const [withdraw, setWithdraw] = useState('1,500');

  const earnings = [
    { id: "1", title: "Grade 1", details: "3 direct refferals", amount: "180", iconColor: "#20C65C", color: '#0B8F14' },
    { id: "2", title: "Grade 2", details: "9 direct refferals", amount: "180", iconColor: "#3B84EC", color: '#3A62EA' },
  ];
  const recentTransactions = [
    { id: "1", title: "Commision", details: "From Amit's referal", amount: "180", iconColor: "#0B8F14", color: '#0B8F14' },
    { id: "2", title: "Withdrawl", details: "To HDFC Bank xxxx6789", amount: "180", iconColor: "#E61C15", color: '#E61C15' },
  ];

  return (
    <View style={styles.EarningMain}>
      <StatusBar barStyle="dark-content" backgroundColor="#E61C1F" />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.TopCon}>
          <View style={styles.TopPart}>
            <Text style={{ fontSize: 14, color: '#00000080', fontWeight: '500' }}>Total Earnings</Text>
            <Text style={{ fontSize: 22, color: '#691CA9', fontWeight: '700' }}>₹ {total}</Text>
          </View>
          <View style={styles.BottomPart}>
            <View>
              <Text style={{ fontSize: 14, color: '#00000080', fontWeight: '400' }} >Available</Text>
              <Text style={{ fontSize: 14, color: '#000000B2', fontWeight: '700' }}>₹ {available}</Text>
            </View>
            <View>
              <Text style={{ fontSize: 14, color: '#00000080', fontWeight: '400' }} >Withdraw</Text>
              <Text style={{ fontSize: 14, color: '#000000B2', fontWeight: '700' }}>₹ {withdraw}</Text>
            </View>
          </View>
        </View>

        <View style={styles.BottomCon}>
    <Text style={styles.recentActivityTitle}>Earning by Level</Text>
    <View style={{ height: 200 }}> 
      <FlatList
        data={earnings}
        keyExtractor={(item) => item.id}
        nestedScrollEnabled={true}
        renderItem={({ item }) => (
          <View style={styles.activityItem}>
            <View>
              <Text style={styles.activityTitle}>{item.title}</Text>
              <Text style={styles.activityDetails}>{item.details}</Text>
            </View>
            <Text style={[styles.activityAmount, { color: item.color }]}>₹ {item.amount}</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false} 
      />
    </View>
  </View>

  <View style={styles.BottomCon}>
    <Text style={styles.recentActivityTitle}>Recent Transactions</Text>
    <View style={{ height: 200 }}> 
      <FlatList
        data={recentTransactions}
        nestedScrollEnabled={true}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.activityItem}>
            <View style={[styles.activityIcon, { backgroundColor: item.iconColor }]} />
            <View>
              <Text style={styles.activityTitle}>{item.title}</Text>
              <Text style={styles.activityDetails}>{item.details}</Text>
            </View>
            <Text style={[styles.activityAmount, { color: item.color }]}>₹ {item.amount}</Text>
          </View>
        )}
        showsVerticalScrollIndicator={false}
        scrollEnabled={false} 
      />
    </View>
  </View>

        <TouchableOpacity style={styles.PayButtonCon} onPress={() => navigation.navigate('Withdraw Payment')}>
          <Text style={styles.PayButtonText}>
            Withdraw Earnings
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  )
}

export default EarningsScreen

// const styles = StyleSheet.create({
//   EarningMain: {
//     flex: 1,
//     backgroundColor: 'white',
//     marginTop:60,
//   },
//   scrollContent: {
//     alignItems: 'center',
//     // paddingTop: 120,
//     paddingBottom: 40,
//   },
//   TopCon: {
//     width: '90%',
//     backgroundColor: '#FAF5FF',
//     paddingHorizontal: 30,
//     paddingVertical: 20,
//     marginBottom: 20,
//   },
//   BottomPart: {
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//   },
//   TopPart: {
//     marginLeft: 'auto',
//     marginRight: 'auto',
//     marginBottom: 20,
//   },
//   recentActivityTitle: {
//     fontSize: 18,
//     fontWeight: "700",
//     marginBottom: 10,
//     color: '#252525',
//   },
//   activityItem: {
//     flexDirection: "row",
//     alignItems: "center",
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
//     elevation: 5,
//   },
//   activityTitle: {
//     fontSize: 12,
//     fontWeight: "400",
//   },
//   activityDetails: {
//     fontSize: 12,
//     color: "#00000080",
//     paddingTop: 3,
//   },
//   activityAmount: {
//     marginLeft: "auto",
//     fontSize: 12,
//     fontWeight: '700',
//     color: "#00000080",
//   },
//   BottomCon: {
//     width: '90%',
//   },
//   PayButtonCon: {
//     width: '90%',
//     height: 48,
//     borderRadius: 10,
//     backgroundColor: '#E61C1F',
//     marginTop: 40,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   PayButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: '500',
//   },
// });


const styles = StyleSheet.create({
  EarningMain: {
    flex: 1,
    backgroundColor: 'white',
    paddingTop: hp('10%'),
  },
  scrollContent: {
    alignItems: 'center',
    paddingBottom: hp('5%'),
  },
  TopCon: {
    width: wp('90%'),
    backgroundColor: '#FAF5FF',
    paddingHorizontal: wp('5%'),
    paddingVertical: hp('3%'),
    marginBottom: hp('2%'),
    borderRadius: wp('4%'),
  },
  BottomPart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  TopPart: {
    marginLeft: 'auto',
    marginRight: 'auto',
    marginBottom: hp('2%'),
  },
  recentActivityTitle: {
    fontSize: wp('5%'),
    fontWeight: '700',
    marginBottom: hp('2%'),
    color: '#252525',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: hp('2.5%'),
    paddingHorizontal: wp('5%'),
    backgroundColor: '#F9FAFC',
    marginBottom: hp('1.5%'),
    borderRadius: wp('6%'),
  },
  activityIcon: {
    width: wp('3%'),
    height: wp('3%'),
    borderRadius: wp('1.5%'),
    marginRight: wp('3%'),
    elevation: 5,
  },
  activityTitle: {
    fontSize: wp('3.9%'),
    fontWeight: '400',
  },
  activityDetails: {
    fontSize: wp('3.5%'),
    color: '#00000080',
    paddingTop: hp('0.5%'),
  },
  activityAmount: {
    marginLeft: 'auto',
    fontSize: wp('4%'),
    fontWeight: '700',
    color: '#00000080',
  },
  BottomCon: {
    width: wp('90%'),
    marginTop:wp('1%'),
    marginBottom:wp('-5%'),
  },
  PayButtonCon: {
    width: wp('90%'),
    height: hp('6%'),
    borderRadius: wp('2%'),
    backgroundColor: '#E61C1F',
    marginTop: hp('2%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  PayButtonText: {
    color: '#FFFFFF',
    fontSize: wp('4.5%'),
    fontWeight: '500',
  },
});
