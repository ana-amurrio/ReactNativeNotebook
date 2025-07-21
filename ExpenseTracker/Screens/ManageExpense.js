import { Text, View, StyleSheet } from 'react-native';
import { useContext, useLayoutEffect } from 'react';
import IconButton from '../components/UI/IconButton';
import Button from '../components/UI/Button';
import { ExpensesContext } from '../store/expenses-context';
function ManageExpense({ route, navigation }) {//auto added as its a component loaded as a screen
    const expensesCtx = useContext(ExpensesContext)
    const editedExpenseId = route.params?.expenseId;
    const isEditing = !!editedExpenseId
    useLayoutEffect(() => {
        navigation.setOptions({
            title: isEditing ? 'Edit Expense' : 'Add Expense'
        });
    }, [navigation, isEditing])

    function deleteExpenseHandler(){ 
        expensesCtx.deleteExpense(editedExpenseId)
        navigation.goBack();
    }
    function cancelHandler() { 
        navigation.goBack();
    }
    function confirmHanlder() { 
        if (isEditing){
            expensesCtx.updateExpense(editedExpenseId, {
                description: "test",
                amount: 30,
                date: new Date('2025-07-20')
            })
        } 
        else{
            expensesCtx.addExpense({
                description: "test2",
                amount: 60,
                date: new Date('2025-07-15')
            })
        }
    }
    return (
        <View style={styles.container}>
            <View style={styles.buttonContainer}>
                <Button style={styles.button} mode={"flat"} onPress={cancelHandler}>Cancel</Button>
                <Button style={styles.button} onPress={confirmHanlder}>{isEditing ? "Update" : "Add"}</Button>
            </View>
            {isEditing && (
                <View style={styles.deleteContainer}>
                    <IconButton icon={"trash"} color={'#9b095c'} size={36} onPress={deleteExpenseHandler}/>
                </View>
            )}
        </View>
    );
}

export default ManageExpense

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        backgroundColor: '#200364'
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
    deleteContainer: {
        marginTop: 16,
        paddingTop: 8,
        borderTopWidth: 2,
        borderTopColor: '#a281f0',
        alignItems: 'center'
    }
})