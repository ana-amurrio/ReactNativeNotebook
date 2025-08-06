import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AllPlaces from './screens/AllPlaces';
import IconButton from './components/UI/IconButton';
import AddPlace from './screens/AddPlace';
import { Colors } from './constants/colors';
import Map from './screens/Map';
import { useEffect, useState } from 'react';
import { init } from './util/database';
import AppLoading from 'expo-app-loading';
import { SQLiteProvider, useSQLiteContext } from 'expo-sqlite';
import { DatabaseInit } from './util/database';
import PlaceDetails from './screens/PlaceDetails';



const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <>
      <SQLiteProvider databaseName="places.db">
        <DatabaseInit />
        <StatusBar style='auto' />
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: Colors.primary500 },
              headerTintColor: Colors.gray700,
              contentStyle: { backgroundColor: Colors.gray700 },
            }}
          >
            <Stack.Screen name="AllPlaces" component={AllPlaces} options={({ navigation }) => ({
              title: 'Your Favorite Places',
              headerRight: ({ tintColor }) => (
                <IconButton icon={"add-outline"} size={24} color={tintColor} onPress={() => navigation.navigate('AddPlace')} />
              ),
            })} />
            <Stack.Screen name='AddPlace' component={AddPlace} options={{ title: 'Add a new Place' }} />
            <Stack.Screen name='Map' component={Map} />
            <Stack.Screen name='PlaceDetails' component={PlaceDetails} options={{title: 'Loading Place...'}}/>
          </Stack.Navigator>
        </NavigationContainer>
      </SQLiteProvider>
    </>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
