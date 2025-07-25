import React from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import { fingerprint } from "./assets";
import { useNavigation } from '@react-navigation/native';

const SignUpScreen = () =>{
return (
    
 <View style ={{
    backgroundColor:'white',
    flex:1,
    flexDirection : 'column',
    alignItems:"center"
 }}>

    <View style ={{width:100,height:100,borderRadius:50,backgroundColor:'gray',alignItems:'center',justifyContent:'center'}}>
            <Image
          source={require('./assets/camera.png')}
          style={{
            width: 30,
            height: 30,
            resizeMode: 'contain',
            tintColor:'red'
        
          }}
        />
</View>

<View style ={{
    marginTop : 20,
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
        marginBottom:10,

    }}
    cursorColor={'black'}
    placeholder="Name"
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
    placeholder="Email"

    placeholderTextColor={'red'}></TextInput>
</View>
<View style ={{
    marginTop : 20,
    alignItems: 'flex-start',
    justifyContent : 'center',
    alignContent:'center',
    width : '90%',
    marginHorizontal : 20,

}}>
    <Text>Birth Date</Text>
    <View style ={{flexDirection:'row',marginTop:10,alignItems:'center'}}>
        <Text   style ={{backgroundColor:'white',
        width:'30%',
        height:45,
        flex:1,
        elevation:5,
        borderRadius:5,
        padding: 5,
        color:'red',
        fontWeight:'400',
        fontSize:14,
        alignContent:'center',
        textAlign:'center'
        ,
        marginBottom:10}}>May</Text>
          <Text   style ={{backgroundColor:'white',
        width:'30%',
        height:45,
        elevation:5,
        borderRadius:5,
        padding: 5,
        color:'red',
        fontWeight:'400',
        fontSize:14,
        marginBottom:10}}>12</Text>
          <Text   style ={{backgroundColor:'white',
        width:'30%',
        height:45,
        elevation:5,
        borderRadius:5,
        padding: 5,
        color:'red',
        fontWeight:'400',
        fontSize:14,
        marginBottom:10}}>1997</Text>
    </View>

    
</View>

<Text>Gender</Text>
<View style ={{flexDirection:'row'}}>

    
</View>




    </View>
);
}

export default SignUpScreen;