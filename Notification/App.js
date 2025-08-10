import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View, Alert } from 'react-native';
import * as Notifications from 'expo-notifications';
import { useEffect, useState } from 'react';

// Notification handler (show as banner/list)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [permissionGranted, setPermissionGranted] = useState(false);

  // Ask for permission when app loads
  useEffect(() => {
    async function askPermission() {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Notifications won’t work without permission');
      } else {
        setPermissionGranted(true);
      }
      try {
        const pushTokenData = await Notifications.getExpoPushTokenAsync();
        console.log("pushTokenData: ", pushTokenData.data)
      } catch (error) {
        console.log(error)
      }
    }
    askPermission();
  }, []);

  async function scheduleNotificationHandler() {
    if (!permissionGranted) {
      Alert.alert('Notification not allowed', 'Please enable notifications in settings');
      return;
    }

    await Notifications.scheduleNotificationAsync({
      content: {
        title: 'Look here',
        body: "This is a notification!",
      },
      trigger: null,
    });
  }

  return (
    <View style={styles.container}>
      <Button title="Schedule Notification" onPress={scheduleNotificationHandler} />
      <StatusBar style="auto" />
    </View>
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
