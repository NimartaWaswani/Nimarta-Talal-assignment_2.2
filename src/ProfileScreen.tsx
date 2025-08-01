
import React, { useState ,  useEffect} from 'react';
import { Text, View,Animated,Button,StyleSheet,useColorScheme, } from 'react-native';
import CustomButton from './CustomButton';
import { useNavigation } from '@react-navigation/native';
import { useRef } from "react";
import { useTranslation } from 'react-i18next';
import './locales/i18n'

const ProfileScreen = () =>  {
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(100)).current;
    const [darkMode, setDarkMode] = useState(false);

    const inflowAnim = useRef(new Animated.Value(-200)).current; // starts from left
const outflowAnim = useRef(new Animated.Value(200)).current; // starts from right

const { t, i18n } = useTranslation();
const switchLanguage = () => {
const newLang = i18n.language === 'en' ? 'ur' : 'en';
i18n.changeLanguage(newLang);
};


useEffect(() => {
  Animated.parallel([
    Animated.timing(inflowAnim, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }),
    Animated.timing(outflowAnim, {
      toValue: 0,
      duration: 800,
      useNativeDriver: true,
    }),
  ]).start();
}, []);

    const toggleTheme = () => {
setDarkMode(!darkMode);
};





    const scheme = useColorScheme();
const isDark = scheme === 'dark';

    
const fadeIn = () => {
Animated.timing(fadeAnim, {
toValue: 1,
duration: 1000,
useNativeDriver: true,}).start();
};

const slideIn = () => {
Animated.timing(slideAnim, {
toValue: 0,
duration: 5000,
useNativeDriver: true}).start();}

return (
<View style = {{flex:1, justifyContent:'center', backgroundColor: darkMode ? '#000' :
'#fff'}}>

<View style={styles.container}>
<Animated.View style={{ transform: [{ translateY: inflowAnim }] }}>
<Text style={styles.title}>{t('welcome')}</Text>
</Animated.View>
<Button title="Change Theme" onPress={toggleTheme} />
<View style ={{marginTop:10}}>
  <Button  title={t('change_lang')} onPress={switchLanguage} />
</View>

</View>
//
  <View style={{ alignSelf: "center", width: "90%" }}>


         <View style={styles.rowcontainer}>
      <Animated.View style={[styles.genderBox, { transform: [{ translateX: inflowAnim }],marginEnd:10}]}>
        <Text style={styles.genderText}>InFlows</Text>
        <Text style={styles.genderText}>PKR:1,00,000</Text>
      </Animated.View>
      <Animated.View style={[styles.genderBox, { transform: [{ translateX: outflowAnim }] }]}>
        <Text style={styles.genderText}>OutFlows</Text>
        <Text style={styles.genderText}>PKR:5,00,000</Text>
      </Animated.View>
    </View>
        </View>

        <Animated.View style={[styles.boxFull, { transform: [{ translateX: outflowAnim }] }]}>
              <Text style={styles.genderText}>Remaining</Text>
              <Text style={styles.genderText}>PKR:1,00,000</Text>
            </Animated.View >

            <Animated.View style={[styles.boxFull, { transform: [{ translateX: inflowAnim }] }]}>
              <Text style={styles.genderText}>Save / Invest</Text>
              <Text style={styles.genderText}>PKR:1,00,000</Text>
            </Animated.View>

            <Animated.View style={[styles.boxFull, { transform: [{ translateX: outflowAnim }] }]}>
              <Text style={styles.genderText}>Dashboard</Text>
              <Text style={styles.genderText}>PKR:1,00,000</Text>
            </Animated.View>


          <Animated.View style = {[{flexDirection:'row',width:'90%',justifyContent:'space-evenly',marginTop:16},{transform :[{translateY:outflowAnim}]}  ]}>
              <Text style={styles.genderText}>FAQS</Text>
              <Text style={styles.genderText}>CallUs</Text>
              <Text style={styles.genderText}>ComplaintUs</Text>
          </Animated.View>

</View>
);
}


const styles = StyleSheet.create({
container: { justifyContent: 'center', alignItems: 'center' },
rowcontainer: { justifyContent: 'center', alignItems: 'center' ,flexDirection:'row', padding:10},
title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 , color:'red'},
genderBox: {
    elevation: 10,
    backgroundColor: "#f9e6e6",
    width: 140,
    height: 80,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderColor: "#d3c8c8ff",
    borderWidth: 2,
    padding:16,
  },
  boxFull: {
    elevation: 10,
    backgroundColor: "#f9e6e6",
    width: '90%',
    height: 80,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    borderColor: "#d3c8c8ff",
     alignSelf: "center",
    borderWidth: 2,
    padding:16,
    marginTop:12,
  },
    genderText: {
    color: "red",

    padding: 5,
  },
});


export default ProfileScreen;
