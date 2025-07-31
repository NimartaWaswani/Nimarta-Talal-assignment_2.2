import React from "react";
import { Image, PermissionsAndroid, Platform, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import { fingerprint } from "./assets";
import { useNavigation } from '@react-navigation/native';





const LoginScreen = () =>{
    const navigation = useNavigation();


  const goToSignUpScreen = async () => {
  let granted = PermissionsAndroid.RESULTS.GRANTED; // default for non-Android

  if (Platform.OS === 'android') {
    try {
      granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'This app needs access to your location for sign-up process.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );
    } catch (err) {
      console.warn(err);
      return;
    }
  }

  if (granted === PermissionsAndroid.RESULTS.GRANTED) {
    // Permission granted, navigate to SignUp screen
    navigation.navigate('SignUpScreen');
  } else {
    // Permission denied
    console.log('Location permission denied');
  }
};

    
return (
 <View style ={{
    backgroundColor:'white',
    flex:1,
    flexDirection : 'column',
    justifyContent:"center",
    alignItems:"center"
 }}>
<View style ={{marginBottom:20 , alignItems: 'center'   ,flexDirection : 'column'}} >
<Text style = {{ fontWeight:"700", fontSize: 28 , color:'red'}}> Welcome to infinite</Text>
<Text style = {{ fontWeight:"700", fontSize: 20 , color:'red'}}> Save and Grow</Text>
<Text style = {{ fontWeight:"400", fontSize: 22 , color:'red'}}> Smart Money,Smart Life</Text>
</View>

<View style ={{
    marginBottom : 20,
    alignItems: 'center',
    justifyContent : 'center',
    width : '100%',
    marginHorizontal : 20
}}>
    <TextInput 
    style ={{ 
        backgroundColor:'white',
        width:'90%',
        height:45,
        elevation:5,
        borderRadius:5,
        padding: 5,
        color:'red',
        fontWeight:'400',
        fontSize:14,
        marginBottom:10

    }}
    cursorColor={'black'}
    placeholder="Login ID"
    placeholderTextColor={'red'}></TextInput>
      <TextInput 
    style ={{ 
        backgroundColor:'white',
        width:'90%',
        height:45,
        elevation:5,
        borderRadius:5,
        padding: 5,
        color:'red',
        fontWeight:'400',
        fontSize:14,
        marginBottom:10

    }}
    cursorColor={'black'}
    placeholder="Password"
    secureTextEntry = {true}
    placeholderTextColor={'red'}></TextInput>
</View>

<TouchableOpacity
style ={{
    height : 45,
    width:'90%',
    backgroundColor:'red',
    borderRadius:5,
    justifyContent:"center",
    alignItems:"center",
    marginBottom:20
}}
>
    <Text style = {{color : 'white' , fontWeight: "400" , fontSize:14}}>Sign In</Text>
</TouchableOpacity>
<TouchableOpacity onPress={() => {
        
          goToSignUpScreen()

        }}
style ={{
    height : 45,
    width:'90%',
    backgroundColor:'red',
    borderRadius:5,
    justifyContent:"center",
    alignItems:"center",
    marginBottom:20
}
}
>
    <Text style = {{color : 'white' , fontWeight: "400" , fontSize:13}}>Sign Up</Text>
</TouchableOpacity>

<View  style ={{width:130,height:130, backgroundColor:'white',marginTop:20,alignItems:'center',justifyContent:'center'}}> 
    <Image
  source={require('./assets/fingerprint.png')}
  style={{
    width: 75,
    height: 75,
    resizeMode: 'contain',

  }}
/>
</View>

<Text style= {{ fontWeight:"400", fontSize: 22 , color:'red'}}> ---or login with---</Text>
<View  style ={{width:130,height:130, backgroundColor:'white',marginTop:20,alignItems:'center',justifyContent:'center'}}> 
    <Image
  source={require('./assets/search.png')}
  style={{
    width: 46,
    height: 46,
    resizeMode: 'contain',
  }}
/>
</View>

</View>

);
}


export default LoginScreen;