import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Button, FlatList, Text, View } from 'react-native';
import CustomButton from './CustomButton';
import { useNavigation } from '@react-navigation/native';

const HomeScreen = () => {
  const navigation = useNavigation();

  const [count, setCount] = useState(0);
  const [apiData, setApiData] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then((response) => {
        console.log('response => ', response);
        return response.json();
      })
      .then((data) => {
        console.log('data => ', data);
        setApiData(data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const increament = () => {
    if (count === 15) {
      setCount(0);
      return;
    }
    setCount(count + 1);
  };

  const decreament = () => {
    if (count === 0) {
      setCount(0);
    } else {
      setCount(count - 1);
    }
  };

  return (
    <View
      style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'white' }}
    >
      {apiData ? (
        <FlatList
          data={apiData}
          renderItem={(item) => {
            console.log('item => ', item.item);

            return (
              <View
                key={item.index}
                style={{
                  backgroundColor: '#e6e6e6ff',
                  marginHorizontal: 10,
                  borderRadius: 10,
                  marginTop: 10,
                  padding: 10,
                  elevation: 5,
                }}
              >
                <Text style={{ fontSize: 18, fontWeight: '700' }}>{item.item.title}</Text>
                <Text style={{ marginTop: 10, fontSize: 15 }}>{item.item.body}</Text>
              </View>
            );
          }}
          keyExtractor={(index) => index.toString()}
        />
      ) : (
        <ActivityIndicator size={'large'} />
      )}

      {/* <Text style={{ marginBottom: 20, fontSize: 30 }}>{count}</Text>
      <Button
        title={'Increament'}
        onPress={() => {
          increament();
        }}
      />
      <View style={{ margin: 20 }} />
      <Button
        title="Decreament"
        onPress={() => {
          decreament();
        }}
      />
      <CustomButton
        title={'next Screen'}
        onPressFunc={() => {
          navigation.navigate('ProfileScreen');
        }}
      /> */}
    </View>
  );
};

export default HomeScreen;
