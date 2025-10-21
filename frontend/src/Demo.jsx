import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Demo = () => {
  return (
    <View style={styles.main}>
      <Text style={{color:"red"}}>Demo</Text>
    </View>
  );
};

export default Demo;

const styles = StyleSheet.create({
    main:{
        flex:1,
        justifyContent: "center",
        alignItems: "center",
    },
});