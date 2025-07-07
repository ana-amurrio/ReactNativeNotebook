import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import CategoriesScreen from './screens/CategoriesScreen';
// import * as SystemUI from 'expo-system-ui';

export default function App() {
  // SystemUI.setBackgroundColorAsync("#1e085a");
  return (

      <CategoriesScreen/>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
