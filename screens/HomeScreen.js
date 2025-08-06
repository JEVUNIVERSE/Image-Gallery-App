import React from 'react';
import { View, Text ,StyleSheet } from'react-native';


const HomeScreen = () =>{

return(
    <View style={styles.container}>
        <Text style= {styles.title}>WELCOME TO THE IMAGE GALLERY APP</Text>
    <Text style = {styles.subtitle}>Use the tab below to view your gallery </Text>
    </View>
)

}





const styles = StyleSheet.create({


container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
  },



    title :{
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    subtitle: {
        fontSize : 16,
        color: '#fff' ,
    },

});



export default  HomeScreen;