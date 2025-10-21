import React from 'react';
import {StyleSheet, Text, View, TimingSpec} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import AccountScreen from './src/components/AccountPage';
import CompleteDetails from './src/components/CompleteProfile';
import CreditDebitDetails from './src/components/CreditCard';
import ForgetPassword from './src/components/ForgetPassword';
import LoadingScreen from './src/components/LoadingScreen';
import NetBanking from './src/components/NetBanking';
import PasswordChanged from './src/components/PasswordChanged';
import ResetPassword from './src/components/ResetPassword';
import SignInScreen from './src/components/SignInScreen';
import Sponsorship from './src/components/Sponsorhip';
import UpiPayment from './src/components/Upi';
import VerifyIdentity from './src/components/VerifyIdentity';
import AdminDashboard from './src/screens/AdminDashboard';
import EarningsScreen from './src/screens/EarningDashboard';
import Dashboard from './src/screens/HomeDashboard';
import ProfileScreen from './src/screens/ProfileScreen';
import RewardsScreen from './src/screens/RewardsDashboard';
import Testimonials from './src/screens/Testimonials';
import WithDraw from './src/screens/WithdrawPayment';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {CardStyleInterpolators} from '@react-navigation/stack';
import Otp from './src/components/Otp';

const Stack = createNativeStackNavigator();
export default function App() {
  return (
    <SafeAreaProvider>
      <View style={styles.container}>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="LoadingScreen">
            <Stack.Screen
              name="LoadingScreen"
              component={LoadingScreen}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="SignInScreen"
              component={SignInScreen}
              options={{headerShown: false}}
            />
            {/* <Stack.Screen name="RegisterNowSCreen" component={RegisterNowSCreen} /> */}
            <Stack.Screen
              name="ForgetPassword"
              component={ForgetPassword}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="ResetPassword"
              component={ResetPassword}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="PasswordChanged"
              component={PasswordChanged}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="AccountScreen"
              component={AccountScreen}
              options={{headerShown: false}}
            />
            <Stack.Screen name="Complete Profile" component={CompleteDetails} />
            <Stack.Screen
              name="Otp"
              component={Otp}
              options={{headerShown: false}}
            />
            <Stack.Screen
              name="Verify your identity"
              component={VerifyIdentity}
              options={{
                headerShown: true,
                headerTitle: 'Verify Your Identity',
                headerTitleAlign: 'flex-start',
                headerTintColor: 'white',
                headerTransparent: true,
                headerBackground: () => (
                  <LinearGradient
                    colors={['#E61C1F', '#942425']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={{flex: 1}}
                  />
                ),
              }}
            />
            <Stack.Screen
              name="Sponsorship"
              component={Sponsorship}
              options={{
                headerShown: true,
                headerTitle: 'Sponsorship',
                headerTitleAlign: 'flex-start',
                headerTintColor: 'white',
                headerTransparent: true,
                headerLeft: () => <View style={{width: 80}} />,
                headerBackground: () => (
                  <LinearGradient
                    colors={['#E61C1F', '#942425']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={{flex: 1}}
                  />
                ),
              }}
            />
            <Stack.Screen name="UpiPayment" component={UpiPayment} />
            <Stack.Screen
              name="CreditDebitDetails"
              component={CreditDebitDetails}
            />
            <Stack.Screen name="NetBanking" component={NetBanking} />
            <Stack.Screen
              name="Home Dashboard"
              component={Dashboard}
              options={{
                headerShown: true,
                headerTitle: ' Home Dashboard',
                headerTitleAlign: 'flex-start',
                headerTintColor: 'white',
                // headerTransparent: true,
                headerLeft: () => <View style={{width: 80}} />,
                headerBackground: () => (
                  <LinearGradient
                    colors={['#E61C1F', '#942425']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={{flex: 1}}
                  />
                ),
              }}
            />

            <Stack.Screen
              name="Earnings Dashboard "
              component={EarningsScreen}
              options={{
                headerShown: true,
                headerTitle: ' Earnings Dashboard',
                headerTitleAlign: 'flex-start',
                headerTintColor: 'white',
                headerTransparent: true,
                headerBackground: () => (
                  <LinearGradient
                    colors={['#E61C1F', '#942425']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={{flex: 1}}
                  />
                ),
              }}
            />
            <Stack.Screen
              name="Rewards"
              component={RewardsScreen}
              options={{
                headerShown: true,
                headerTitle: ' Rewards Center',
                headerTitleAlign: 'flex-start',
                headerTintColor: 'white',
                headerTransparent: true,
                headerBackground: () => (
                  <LinearGradient
                    colors={['#E61C1F', '#942425']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={{flex: 1}}
                  />
                ),
              }}
            />
            <Stack.Screen
              name="Withdraw Payment"
              component={WithDraw}
              options={{
                headerShown: true,
                headerTitle: ' Withdraw Payment',
                headerTitleAlign: 'flex-start',
                headerTintColor: 'white',
                headerTransparent: true,
                headerBackground: () => (
                  <LinearGradient
                    colors={['#E61C1F', '#942425']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={{flex: 1}}
                  />
                ),
              }}
            />
            <Stack.Screen
              name="Testimonials"
              component={Testimonials}
              options={{
                headerShown: true,
                headerTitle: 'Testimonials',
                headerTitleAlign: 'flex-start',
                headerTintColor: 'white',
                headerTransparent: true,
                headerBackground: () => (
                  <LinearGradient
                    colors={['#E61C1F', '#942425']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={{flex: 1}}
                  />
                ),
              }}
            />
            <Stack.Screen
              name="Profile"
              component={ProfileScreen}
              options={{
                headerShown: true,
                headerTitle: 'Profile Screen',
                headerTitleAlign: 'flex-start',
                headerTintColor: 'white',
                headerTransparent: true,
                headerBackground: () => (
                  <LinearGradient
                    colors={['#E61C1F', '#942425']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={{flex: 1}}
                  />
                ),
              }}
            />
            <Stack.Screen
              name="AdminDashboard"
              component={AdminDashboard}
              options={{
                headerShown: true,
                headerTitle: 'Admin Dashboard',
                // headerTitleAlign: 'center',
                headerTintColor: 'white',
                headerTransparent: true,
                // headerLeft: () => false,
                headerLeft: () => <View style={{width: 80}} />,
                headerBackground: () => (
                  <LinearGradient
                    colors={['#E61C1F', '#942425']}
                    start={{x: 0, y: 0}}
                    end={{x: 0, y: 1}}
                    style={{flex: 1}}
                  />
                ),
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
});
