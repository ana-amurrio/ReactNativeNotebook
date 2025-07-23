import { View } from "react-native";
import Input from "./Input";
import { TextInput, StyleSheet, Text } from "react-native";
import { useState } from "react";
import Button from "../UI/Button";

function ExpenseForm({ submitButtonLabel, onCancel, onSubmit, defaultVals }) {
    const [inputs, setInputs] = useState({
        amount: {
            value: defaultVals ? defaultVals.amount.toString() : '',
            isValid: true
        },
        date: {
            value: defaultVals ? defaultVals.date.toISOString().slice(0, 10) : '',
            isValid: true
        },
        description: {
            value: defaultVals ? defaultVals.description : '',
            isValid: true
        }
    })

    function inputChangedHandler(inputIdentifier, enteredValue) {
        console.log("res " + inputIdentifier, enteredValue)
        setInputs((currInputVal) => {
            //copy everything and update based on key
            return {
                ...currInputVal,
                [inputIdentifier]: {value: enteredValue, isValid: true}
            }
        })
    }

    function submitHandler() {
        const expenseData = {
            amount: +inputs.amount.value,
            date: new Date(inputs.date.value),
            description: inputs.description.value
        };
        const amountIsValid = !isNaN(expenseData.amount) && expenseData.amount > 0;
        const dateIsValid = expenseData.date.toString() !== 'Invalid Date';
        const descriptionIsValid = expenseData.description.trim().length > 0;

        if (!amountIsValid || !dateIsValid || !descriptionIsValid){
            setInputs((curInput) => {
                return {
                    //returning same content, simply updated valid state of inputs 
                    amount: {value: curInput.amount.value, isValid: amountIsValid},
                    date: {value: curInput.date.value, isValid: dateIsValid},
                    description: {value: curInput.description.value, isValid: descriptionIsValid}
                }
            })
        }
        onSubmit(expenseData);
    }

    return (
        <View style={styles.form}>
            <Text style={styles.title}>Your Expense</Text>
            <View style={styles.inputsRow}>
                <Input style={styles.rowInput} label={"Amount"} invalid={!inputs.amount.isValid} textInputConfig={{ keyboardType: 'decimal-pad', onChangeText: (text) => inputChangedHandler('amount', text), value: inputs.amount.value }} />
                <Input style={styles.rowInput} label={"Date"} invalid={!inputs.date.isValid} textInputConfig={{ placeholder: 'YYYY-MM-DD', maxLength: 10, onChangeText: (text) => inputChangedHandler('date', text), value: inputs.date.value }} />
            </View>
            <Input label={"Description"} invalid={!inputs.description.isValid} textInputConfig={{ multiline: true, onChangeText: (text) => inputChangedHandler('description', text), value: inputs.description.value }} />
            <View style={styles.buttonContainer}>
                <Button style={styles.button} mode={"flat"} onPress={onCancel}>Cancel</Button>
                <Button style={styles.button} onPress={submitHandler}>{submitButtonLabel}</Button>
            </View>
        </View>
    );
}
export default ExpenseForm;
const styles = StyleSheet.create({
    form: {
        marginTop: 80
    },
    title: {
        fontSize: 24,
        color: 'white',
        fontWeight: 'bold',
        marginVertical: 24,
        textAlign: 'center',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignContent: 'center'
    },
    button: {
        minWidth: 120,
        marginHorizontal: 8
    },
    inputsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    rowInput: {
        flex: 1
    }
})