import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  ScrollView,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';
import LinearGradient from 'react-native-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = {
  navigation: StackNavigationProp<RootStackParamList, 'AllUsers'>;
};

type User = {
  id: string;
  username: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
};

const AllUsersScreen: React.FC<Props> = ({ navigation }) => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('Users')
      .orderBy('createdAt', 'desc')
      .onSnapshot(snapshot => {
        const list: User[] = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
        setUsers(list);
      });

    return () => unsubscribe();
  }, []);

  return (
    <LinearGradient colors={['#43cea2', '#185a9d']} style={styles.gradientBackground}>
      <SafeAreaView style={styles.safeContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>All Users</Text>
          <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('AddUser')}>
            <Text style={styles.addButtonText}>+ Add New User</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={users}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardText}>
                <Text style={styles.label}>Username:</Text> {item.username}
              </Text>
              <Text style={styles.cardText}>
                <Text style={styles.label}>Name:</Text> {item.name}
              </Text>
              <Text style={styles.cardText}>
                <Text style={styles.label}>Email:</Text> {item.email}
              </Text>
              {item.company && (
                <Text style={styles.cardText}>
                  <Text style={styles.label}>Company:</Text> {item.company}
                </Text>
              )}
              {item.phone && (
                <Text style={styles.cardText}>
                  <Text style={styles.label}>Phone:</Text> {item.phone}
                </Text>
              )}
            </View>
          )}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
  },
  safeContainer: {
    flex: 1,
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  header: {
    marginBottom: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
  },
  addButton: {
    backgroundColor: '#185a9d',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  addButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
  listContainer: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  cardText: {
    fontSize: 15,
    marginBottom: 4,
    color: '#333',
  },
  label: {
    fontWeight: '600',
    color: '#444',
  },
});

export default AllUsersScreen;
