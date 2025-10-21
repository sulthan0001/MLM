
import React , {useRef} from 'react';
import {View, Text, TouchableOpacity, Alert, Platform, StyleSheet} from 'react-native';
import {NavigationContainer, } from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Video from 'react-native-video';
import { StatusBar } from 'react-native';
import { PermissionsAndroid } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const Tab = createBottomTabNavigator();
const VideoMain = require('../assets/video.mp4');
const requestCameraPermissions = async () => {
  try {
    const granted = await PermissionsAndroid.requestMultiple([
      PermissionsAndroid.PERMISSIONS.CAMERA,
      PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
    ]);

    return Object.values(granted).every(result => result === PermissionsAndroid.RESULTS.GRANTED);
  } catch (err) {
    console.warn(err);
    return false;
  }
};

function DummyScreen() {

    const videoRef = useRef(null);
    const handleBuffer = (bufferObj) => {
      console.log('Buffering:', bufferObj);
    };
    const handleError = (error) => {
      console.error('Video Error:', error);
    };

  return(
    
    <View style={{flex: 1, padding:10,backgroundColor:'white', paddingTop:40}}>
       <StatusBar barStyle="dark-content" backgroundColor="#E61C1F" />
        <Text style={{fontSize:22, top:20}}>My videos</Text>
        <Video
        source={VideoMain}
        ref={videoRef}
        onBuffer={handleBuffer}
        onError={handleError}
        controls={true}
        resizeMode="contain"
        style={styles.video}
      />
      <Text style={styles.videoText}>
      Endorsement Clip
      </Text>
      <Text>
        01: 28 . 2025-02-15
      </Text>
    </View>
  );
}

export default function Testimonials() {


  const handleRecord = async () => {
    if (Platform.OS === 'android') {
      const permissionGranted = await requestCameraPermissions();
      // if (!permissionGranted) {
      //   Alert.alert('Permission denied', 'Please grant camera and storage permissions.');
      //   return;
      // }
    }
  
    launchCamera(
      {
        mediaType: 'video',
        videoQuality: 'high',
        durationLimit: 60, 
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled camera');
        } else if (response.errorCode) {
          Alert.alert('Error', response.errorMessage || 'Camera error');
        } else {
          console.log('Video captured:', response.assets[0]);
         
        }
      },
    );
  };
  

  const handleUpload = async () => {
    launchImageLibrary(
      {
        mediaType: 'mixed',
      },
      response => {
        if (response.didCancel) {
          console.log('User cancelled upload');
        } else if (response.errorCode) {
          Alert.alert('Error', response.errorMessage || 'Upload error');
        } else {
          console.log('Uploaded:', response.assets[0]);
        }
      },
    );
  };

  return (
    // <NavigationContainer >
      <Tab.Navigator
      style={{}}
        screenOptions={{
          headerShown:false,
          tabBarStyle: {
            position: 'absolute',
            left: 20,
            right: 20,
            elevation: 5,
            backgroundColor: '#fff',
            height: 70, 
          },
        }}
        >
        <Tab.Screen
          name="Record"
          component={DummyScreen}
          options={{
            tabBarButton: props => (
              <TouchableOpacity
                {...props}
                onPress={() => handleRecord()}
                style={{flex: 1, justifyContent: 'center', alignItems: 'center' , marginTop:10, flexDirection:'column'}}>
               <MaterialIcons
              name="videocam"
              size={28}
              color='grey'
            />
             <Text style={{fontSize: 14, color: 'grey'}}>Record</Text>
              </TouchableOpacity>
            ),
          }}
          
        />
        
        <Tab.Screen
          name="Upload"
          component={DummyScreen}
          options={{
            tabBarButton: props => (
              <TouchableOpacity
                {...props}
                onPress={() => handleUpload()}
                style={{flex: 1, justifyContent: 'center', alignItems: 'center', marginTop:10}}>
               <MaterialIcons
              name="upload"
              size={28}
              color='grey'
            />
             <Text style={{fontSize: 14, color: 'grey'}}>Upload</Text>
              </TouchableOpacity>
              
            ),
            
          }}
        />
      </Tab.Navigator>
    // </NavigationContainer>
  );
}
const styles = StyleSheet.create({
  video: {
    flex: 1,
    maxHeight: hp('28%'),
    marginTop: hp('3%'),
    marginBottom: hp('2%'),
    width:wp('95%'),
  },
  videoText: {
    fontSize: wp('5.5%'),
    fontWeight: '600',
    marginBottom: hp('1.5%'),
    color: '#0057D3',
  },
  timeText:{
    fontSize:wp('3.8%'),
  }
});
