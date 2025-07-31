import React, { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { TextInput } from "react-native-gesture-handler";
import { fingerprint } from "./assets";
import { useNavigation } from '@react-navigation/native';
import RNPickerSelect from 'react-native-picker-select';

// const SignUpScreen = () =>{
// return (
    
//  <View style ={{
//     backgroundColor:'white',
//     flex:1,
//     flexDirection : 'column',
//     alignItems:"center"
//  }}>

//     <View style ={{width:100,height:100,borderRadius:50,backgroundColor:'gray',alignItems:'center',justifyContent:'center'}}>
//             <Image
//           source={require('./assets/camera.png')}
//           style={{
//             width: 30,
//             height: 30,
//             resizeMode: 'contain',
//             tintColor:'red'
        
//           }}
//         />
// </View>

// <View style ={{
//     marginTop : 20,
//     alignItems: 'center',
//     justifyContent : 'center',
//     width : '100%',
//     marginHorizontal : 20
// }}>
//     <TextInput 
//     style ={{ 
//         backgroundColor:'white',
//         width:'90%',
//         height:45,
//         elevation:5,
//         borderRadius:5,
//         padding: 5,
//         color:'red',
//         fontWeight:'400',
//         fontSize:14,
//         marginBottom:10,

//     }}
//     cursorColor={'black'}
//     placeholder="Name"
//     placeholderTextColor={'red'}></TextInput>
//       <TextInput 
//     style ={{ 
//         backgroundColor:'white',
//         width:'90%',
//         height:45,
//         elevation:5,
//         borderRadius:5,
//         padding: 5,
//         color:'red',
//         fontWeight:'400',
//         fontSize:14,
//         marginBottom:10

//     }}
//     cursorColor={'black'}
//     placeholder="Email"

//     placeholderTextColor={'red'}></TextInput>
// </View>
// <View style ={{
//     marginTop : 20,
//     alignItems: 'flex-start',
//     justifyContent : 'center',
//     alignContent:'center',
//     width : '90%',
//     marginHorizontal : 20,

// }}>
//     <Text>Birth Date</Text>
//     <View style ={{flexDirection:'row',marginTop:10,alignItems:'center'}}>
//         <Text   style ={{backgroundColor:'white',
//         width:'30%',
//         height:45,
//         flex:1,
//         elevation:5,
//         borderRadius:5,
//         padding: 5,
//         color:'red',
//         fontWeight:'400',
//         fontSize:14,
//         alignContent:'center',
//         textAlign:'center'
//         ,
//         marginBottom:10}}>May</Text>
//           <Text   style ={{backgroundColor:'white',
//         width:'30%',
//         height:45,
//         elevation:5,
//         borderRadius:5,
//         padding: 5,
//         color:'red',
//         fontWeight:'400',
//         fontSize:14,
//         marginBottom:10}}>12</Text>
//           <Text   style ={{backgroundColor:'white',
//         width:'30%',
//         height:45,
//         elevation:5,
//         borderRadius:5,
//         padding: 5,
//         color:'red',
//         fontWeight:'400',
//         fontSize:14,
//         marginBottom:10}}>1997</Text>
//     </View>

    
// </View>

// <View

// >
// <Text>Gender</Text>
// <View style ={{flexDirection:'row'}}>

// </View>

// </View>


//     </View>
// );
// }

// export default SignUpScreen;




const SignUpScreen: React.FC = () => {
  const navigation = useNavigation<any>();

  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);

  return (
    <ScrollView style={{ backgroundColor: "white" }}>
      <View style={{ flex: 1, alignItems: "center" }}>
        {/* Profile Image */}
        <View
          style={{
            width: 100,
            height: 100,
            backgroundColor: "#e9e5e5ff",
            overflow: "hidden",
            borderRadius: 50,
            justifyContent: "center",
            alignItems: "center",
            marginTop: 40,
          }}
        >
          <Image
            source={require("./assets/camera.png")}
            style={{
              width: 46,
              height: 46,
              resizeMode: "contain",
              tintColor: "red",
            }}
          />
        </View>

        {/* Input Fields */}
        <View
          style={{
            marginBottom: 20,
            alignItems: "center",
            width: "100%",
            marginHorizontal: 20,
            marginTop: 40,
          }}
        >
          <TextInput
            style={styles.input}
            cursorColor={"black"}
            placeholder="Name"
            placeholderTextColor={"red"}
          />
          <TextInput
            style={styles.input}
            cursorColor={"black"}
            placeholder="Email"
            placeholderTextColor={"red"}
          />
          <TextInput
            style={styles.input}
            cursorColor={"black"}
            placeholder="Password"
            placeholderTextColor={"red"}
            secureTextEntry
          />
          <TextInput
            style={styles.input}
            cursorColor={"black"}
            placeholder="Confirm Password"
            placeholderTextColor={"red"}
            secureTextEntry
          />
        </View>

        {/* Gender */}
        <View style={{ alignSelf: "center", width: "90%" }}>
          <Text style={{ color: "red", fontSize: 16 }}>Gender</Text>
          <View
            style={{
              justifyContent: "space-evenly",
              flexDirection: "row",
              marginTop: 10,
            }}
          >
            <View style={styles.genderBox}>
              <Text style={styles.genderText}>Male</Text>
              <Image
                source={require("./assets/male-gender.png")}
                style={styles.genderImage}
              />
            </View>
            <View style={styles.genderBox}>
              <Text style={styles.genderText}>Female</Text>
              <Image
                source={require("./assets/femenine.png")}
                style={styles.genderImage}
              />
            </View>
          </View>
        </View>

        {/* Birth Date Picker */}
        <View style={styles.section}>
          <Text style={styles.label}>Birth Date</Text>
          <View style={styles.dateRow}>
            <View style={styles.dateDropdown}>
              <RNPickerSelect
                onValueChange={(value) => setSelectedMonth(value)}
                value={selectedMonth}
                placeholder={{ label: "Month", value: null }}
                items={[
                  { label: "Jan", value: "01" },
                  { label: "Feb", value: "02" },
                  { label: "Mar", value: "03" },
                  { label: "Apr", value: "04" },
                  { label: "May", value: "05" },
                  { label: "Jun", value: "06" },
                  { label: "Jul", value: "07" },
                  { label: "Aug", value: "08" },
                  { label: "Sep", value: "09" },
                  { label: "Oct", value: "10" },
                  { label: "Nov", value: "11" },
                  { label: "Dec", value: "12" },
                ]}
                style={pickerSelectStyles}
              />
            </View>

            <View style={styles.dateDropdown}>
              <RNPickerSelect
                onValueChange={(value) => setSelectedDay(value)}
                value={selectedDay}
                placeholder={{ label: "Day", value: null }}
                items={Array.from({ length: 31 }, (_, i) => ({
                  label: `${i + 1}`,
                  value: `${i + 1 < 10 ? "0" : ""}${i + 1}`,
                }))}
                style={pickerSelectStyles}
              />
            </View>

            <View style={styles.dateDropdown}>
              <RNPickerSelect
                onValueChange={(value) => setSelectedYear(value)}
                value={selectedYear}
                placeholder={{ label: "Year", value: null }}
                items={Array.from({ length: 100 }, (_, i) => {
                  const year = new Date().getFullYear() - i;
                  return { label: `${year}`, value: `${year}` };
                })}
                style={pickerSelectStyles}
              />
            </View>
          </View>
        </View>

        {/* Submit Button */}
        <TouchableOpacity
          onPress={() => 
              navigation.navigate('ProfileScreen')
          }
          style={styles.submitBtn}
        >
          <Text style={styles.submitText}>Create Profile</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({
  input: {
    backgroundColor: "white",
    width: "90%",
    height: 45,
    elevation: 5,
    borderRadius: 5,
    padding: 5,
    color: "red",
    fontWeight: "400",
    fontSize: 14,
    marginBottom: 10,
  },
  section: {
    marginTop: 20,
    width: "90%",
  },
  label: {
    fontSize: 20,
    color: "red",
    marginBottom: 10,
  },
  dateRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateDropdown: {
    width: "30%",
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 5,
  },
  genderBox: {
    elevation: 10,
    backgroundColor: "white",
    width: 140,
    height: 80,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderColor: "#d3c8c8ff",
    borderWidth: 2,
    padding:16,
  },
  genderText: {
    color: "red",

    padding: 5,
  },
  genderImage: {
    width: 32,
    height: 32,
  
    tintColor: "red",
  },
  submitBtn: {
    height: 45,
    width: "90%",
    backgroundColor: "red",
    borderRadius: 5,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
    marginTop: 40,
  },
  submitText: {
    color: "white",
    fontWeight: "400",
    fontSize: 13,
  },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    padding: 12,
    color: "red",
  },
  inputAndroid: {
    padding: 12,
    color: "red",
  },
});


