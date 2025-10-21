
  
import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Image,
  Alert,
  Platform,
  PermissionsAndroid,
  Linking,
} from 'react-native';
import { StatusBar } from 'react-native';
import { launchCamera } from 'react-native-image-picker';
import VerifyImage from '../assets/verifyimage.jpg';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

const VerifyIdentity = () => {
  const [imageUri, setImageUri] = useState(null);

  const requestAllPermissions = async () => {
    if (Platform.OS !== 'android') return true;

    const permissionsToRequest = [];

    if (Platform.Version >= 33) {
      permissionsToRequest.push(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES
      );
    } else {
      permissionsToRequest.push(
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
      );
    }

    try {
      const granted = await PermissionsAndroid.requestMultiple(permissionsToRequest);

      const allGranted = Object.values(granted).every(
        (status) => status === PermissionsAndroid.RESULTS.GRANTED
      );

      if (allGranted) return true;

      const permanentlyDenied = Object.values(granted).some(
        (status) => status === PermissionsAndroid.RESULTS.NEVER_ASK_AGAIN
      );

      if (permanentlyDenied) {
        Alert.alert(
          'Permissions Blocked',
          'One or more permissions are permanently denied. Please enable them manually from settings.',
          [
            { text: 'Cancel', style: 'cancel' },
            { text: 'Open Settings', onPress: () => Linking.openSettings() },
          ]
        );
      } else {
        Alert.alert('Permissions Denied', 'Camera and storage permissions are required.');
      }

      return false;
    } catch (err) {
      Alert.alert('Permission Error', err.message || 'An unknown error occurred.');
      return false;
    }
  };

  const handleCapture = async () => {
    const hasPermission = await requestAllPermissions();
    if (!hasPermission) return;

    launchCamera(
      {
        mediaType: 'photo',
        quality: 1,
        saveToPhotos: true,
      },
      (response) => {
        if (response.didCancel) {
          console.log('User cancelled image picker');
        } else if (response.errorCode) {
          Alert.alert('Error', response.errorMessage || 'An unknown error occurred.');
        } else if (response.assets && response.assets.length > 0) {
          setImageUri(response.assets[0].uri);
        }
      }
    );
  };

  return (
    <View style={styles.MainCon}>
       <StatusBar barStyle="dark-content" backgroundColor="#E61C1F" />
      <Text style={{ fontSize: 20, fontWeight: '600', color: "#000000B2" }}>
        Make sure your entire face is visible
      </Text>

      <View style={styles.imgCon}>
        <Image source={imageUri ? { uri: imageUri } : VerifyImage} style={styles.imgBlock} />
      </View>

      <TouchableOpacity style={styles.UploadButtonCon} onPress={handleCapture}>
        <Text style={styles.UploadButtonText}>
          Upload photo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.ReButtonCon} onPress={handleCapture}>
        <Text style={styles.ReButtonText}>
          Retake Photo
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default VerifyIdentity;

const styles = StyleSheet.create({
  MainCon: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor:'#fff'
  },
  UploadButtonCon: {
    width: '90%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#E61C1F',
    marginTop: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  UploadButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  ReButtonCon: {
    width: '90%',
    height: 48,
    borderRadius: 10,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: "#E61C1F",
    marginTop: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  ReButtonText: {
    color: '#E61C1F',
    fontSize: 16,
    fontWeight: '500',
  },
  imgCon: {
    width: "90%",
    height: '50%',
    borderRadius: 10,
    marginBottom: 30,
    marginTop: 30,
  },
  imgBlock: {
    width: "100%",
    height: '100%',
    borderRadius: 10,
  }
});
