import { View, TextInput, StyleSheet, Alert, useWindowDimensions } from 'react-native'
import { useState } from 'react';
import PrimaryButton from '../components/ui/PrimaryButton';
import Colors from '../constants/Colors';
import Title from '../components/ui/Title';
import Card from '../components/ui/Card';
import InstructionsText from '../components/ui/InstructionsText'


function StartGameScreen({onPickedNumber}) {
    const [enteredNumber, setEnteredNumber] = useState('');
    const {width, height} = useWindowDimensions('');

    function numberInputHandler(enteredText) {
        setEnteredNumber(enteredText)
    }
    function resetInputHandler() {
        setEnteredNumber('');
    }
    function confirmInputHanlder() {
        const chosenNumber = parseInt(enteredNumber);

        if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
            Alert.alert('Invalid Number!', 'Num has to be 1 - 99', [{ text: 'Okay', style: 'destructive', onPress: { resetInputHandler } }])
            return;
        }

        onPickedNumber(chosenNumber);
    }
    const marginTopDistance = height < 380 ? 30: 100
    return (
        <View style={[styles.roootContainer, {marginTop: marginTopDistance}]}> 
            <Title >Guess My Number</Title>
        <Card>
            <InstructionsText>Enter Number</InstructionsText>
            <TextInput style={styles.numberInput} maxLength={2} keyboardType='number-pad' onChangeText={numberInputHandler} value={enteredNumber} />
            <View style={styles.buttonsContainer}>
                <View style={styles.buttonContainer}>
                    <PrimaryButton onPress={resetInputHandler}>Cancel</PrimaryButton>
                </View>
                <View style={styles.buttonContainer}>
                    <PrimaryButton onPress={confirmInputHanlder}>Confirm</PrimaryButton>
                </View>
            </View>
        </Card>
        </View>
    );
}

export default StartGameScreen;



const styles = StyleSheet.create({
    roootContainer:{
        flex: 1,
        // marginTop: deviceHeight < 400 ? 30: 100,
        alignItems: 'center'

    },
    numberInput: {
        height: 50,
        width: 50,
        fontSize: 32,
        borderBottomColor: Colors.accent500,
        borderBottomWidth: 2,
        color: Colors.accent500,
        marginVertical: 8,
        fontWeight: 'bold',
        textAlign: 'center'
    },
    buttonsContainer: {
        flexDirection: 'row',
        justifyContent: 'center'
    },
    buttonContainer: {
        flex: 1
    }
});