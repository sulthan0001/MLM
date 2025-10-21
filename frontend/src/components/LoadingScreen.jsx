import { Button, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React , {useEffect} from 'react'
import icon from '../assets/loadimage.png'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';

const LoadingScreen = () => {
  const navigation = useNavigation();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('SignInScreen')
    }, 1000)

    return () => clearTimeout(timer) 
  }, [])
  return (
<SafeAreaProvider>
               <StatusBar barStyle="dark-content" backgroundColor="white" />
    <View style={styles.Container} >
     
      <Image source={icon} style={styles.icon} />
      <Text style={styles.quote}>"Join Vidhatha Society to create change through education, health, environment, community, rights. 💡"</Text>
      
    </View>
    </SafeAreaProvider>
  )
}

export default LoadingScreen

const styles = StyleSheet.create({
    Container:{
        flex:1,
        alignItems:"center",
        justifyContent:"center",
        backgroundColor:"#fff",
        padding:20,
    },
    icon:{
      width: 240,
      height: 240,
      // left:40,
    },
    quote:{
      fontSize:16,
      fontWeight:600,
      color:"#6D6565",
      padding:15,
      textAlign:'center',
      top: -40,
    }

})