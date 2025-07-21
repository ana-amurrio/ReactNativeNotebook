import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AllExpensesScreen from './Screens/AllExpsensesScreen';
import RecentScreen from './Screens/RecentScreen';
import { StatusBar } from 'expo-status-bar';
import ManageExpense from './Screens/ManageExpense';
import IconButton from './components/UI/IconButton';
import ExpensesContextProvider from './store/expenses-context';


export const GlobalStyles = {
  colors: {
    primary50: '#e4d9fd',
    primary100: '#c6affc',
    primary200: '#a281f0',
    primary400: '#5721d4',
    primary500: '#3e04c3',
    primary700: '#2d0689',
    primary800: '#200364',
    accent500: '#f7bc0c43',
    error50: '#fcc4e4',
    error500: '#9b095c',
    gray500: '#39324a',
    gray700: '#221c30',
  },
};
const MyTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: GlobalStyles.colors.primary800,
  },
};
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function ExpensesOverview() {
  return (
    <Tab.Navigator
      screenOptions={({ route, navigation }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Recent') {
            iconName = focused ? 'hourglass' : 'hourglass-outline';
          } else if (route.name === 'All Expenses') {
            iconName = focused ? 'calendar' : 'calendar-outline';
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
        headerRight: () => {
          return <IconButton icon={"add"} size={24} color="#fff" onPress={() => navigation.navigate("ManageExpenses")} />
        },
        headerTintColor: 'white',
        tabBarActiveTintColor: GlobalStyles.colors.accent500,
        tabBarInactiveTintColor: 'gray',
        headerStyle: {
          backgroundColor: GlobalStyles.colors.primary500
        },
        tabBarStyle: {
          backgroundColor: GlobalStyles.colors.primary500
        },
      })}>
      <Tab.Screen name="Recent" component={RecentScreen} />
      <Tab.Screen name="All Expenses" component={AllExpensesScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <>
      <StatusBar style='light' />
      <ExpensesContextProvider>
        <View style={styles.container}>
          <NavigationContainer theme={MyTheme}>
            <Stack.Navigator
              screenOptions={{
                headerStyle: {
                  backgroundColor: GlobalStyles.colors.primary500
                },
                headerTintColor: 'white',
              }}>
              <Stack.Screen name='ExpensesOverview' component={ExpensesOverview} options={{ headerShown: false }} />
              <Stack.Screen name='ManageExpenses' component={ManageExpense} options={{ presentation: 'modal' }} />
            </Stack.Navigator>
          </NavigationContainer>
        </View>
      </ExpensesContextProvider>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
