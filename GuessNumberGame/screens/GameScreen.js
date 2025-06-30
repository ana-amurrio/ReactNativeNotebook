import React from 'react';
import { Text, View } from 'react-native'; // ✅ use 'react-native' not 'react-native-web'

function GameScreen() {
    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Text>hi</Text>
        </View>
    );
}

export default GameScreen;
