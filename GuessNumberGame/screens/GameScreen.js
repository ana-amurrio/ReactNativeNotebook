import React, { useEffect } from 'react';
import { useState } from 'react';
import { Alert, Text, View, StyleSheet, FlatList } from 'react-native';
import Title from '../components/ui/Title';
import NumberContainer from '../components/game/NumberContainer';
import PrimaryButton from '../components/ui/PrimaryButton';
import Card from '../components/ui/Card';
import InstructionsText from '../components/ui/InstructionsText'
import { Ionicons } from '@expo/vector-icons';
import GuessLogItem from '../components/game/GuessLogItem';




function generateRandomBtw(min, max, exclude) {
    const num = Math.random()
    //decimal num times decimal to convert 1-99. since num can be 0 need to +min to avoid 
    const rndnum = Math.floor(num * (max - min)) + min;
    if (rndnum == exclude) { //calc rand num in case it finds it on first try
        return generateRandomBtw(min, max, exclude);
    }
    else {
        return rndnum;
    }
}

let minBoundry = 1;
let maxBoundry = 100;
function GameScreen({ userNum, onGameOver }) {

    const initialGuess = generateRandomBtw(1, 100, userNum);
    const [currentGuess, setCurrentGuess] = useState(initialGuess);
    const [guessRecords, setGuessRecords] = useState([initialGuess])
    useEffect(() => {
        if (currentGuess === userNum) {
            minBoundry = 1;
            maxBoundry = 100;
            onGameOver(guessRecords.length);
        }
    }, [currentGuess, userNum, onGameOver]) //if dependencies change, check if gameOver

    function nextGuessHandler(direction) {
        if ((direction === 'lower' && currentGuess < userNum) || (direction === 'greater' && currentGuess > userNum)) {
            Alert.alert("Dont lie!", "You know this is wrong", [{ text: 'Sorry!', style: 'cancel' }]);
            return
        }
        if (direction === 'lower') {
            maxBoundry = currentGuess;
        }
        else {
            minBoundry = currentGuess + 1;
        }
        const newRndnum = generateRandomBtw(minBoundry, maxBoundry, currentGuess);
        setCurrentGuess(newRndnum);
        setGuessRecords(prevRecords => [newRndnum, ...prevRecords]);
    }
    const guessLen = guessRecords.length;
    return (
        <View style={styles.screen}>
            <Title>Opponent's Guess</Title>
            <NumberContainer>{currentGuess}</NumberContainer>
            <Card>
                <InstructionsText>Higher or Lower</InstructionsText>
                <View style={styles.buttonsContainer}>
                    <View style={styles.buttonContainer}>
                        <PrimaryButton onPress={() => nextGuessHandler('lower')}>
                            <Ionicons name='remove' size={24} color='white' />
                        </PrimaryButton>
                    </View>
                    <View style={styles.buttonContainer}>
                        <PrimaryButton onPress={() => nextGuessHandler('greater')}>
                            <Ionicons name='add' size={24} color='white' />
                        </PrimaryButton>
                    </View>
                </View>
            </Card>
            <View style={styles.listContainer}>
                <FlatList data={guessRecords} renderItem={(itemData) => <GuessLogItem roundNumber={guessLen - itemData.index} guess={itemData.item} />} keyExtractor={(item) => item} />
            </View>
        </View>

    );
}

export default GameScreen;

const styles = StyleSheet.create({
    screen:{
        flex: 1
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    buttonContainer: {
        flex: 1
    },
    listContainer: {
        flex: 1,
        padding: 16,
    }
})
