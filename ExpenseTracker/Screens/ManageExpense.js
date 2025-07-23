import { Text, View, StyleSheet } from 'react-native';
import { useContext, useLayoutEffect } from 'react';
import IconButton from '../components/UI/IconButton';
import Button from '../components/UI/Button';
import { ExpensesContext } from '../store/expenses-context';
import ExpenseForm from '../components/ManageExpense/ExpenseForm';
function ManageExpense({ route, navigation }) {//auto added as its a component loaded as a screen
    const expensesCtx = useContext(ExpensesContext)
    const editedExpenseId = route.params?.expenseId;
    const isEditing = !!editedExpenseId

    const selectedExpense = expensesCtx.expenses.find((expense) => expense.id === editedExpenseId)
    useLayoutEffect(() => {
        navigation.setOptions({
            title: isEditing ? 'Edit Expense' : 'Add Expense'
        });
    }, [navigation, isEditing])

    function deleteExpenseHandler() {
        expensesCtx.deleteExpense(editedExpenseId)
        navigation.goBack();
    }
    function cancelHandler() {
        navigation.goBack();
    }

    function confirmHanlder(expenseData) {
        if (isEditing) {
            expensesCtx.updateExpense(editedExpenseId, expenseData)
        }
        else {
            expensesCtx.addExpense(expenseData)
        }
    }
    return (
        <View style={styles.container}>
            <ExpenseForm submitButtonLabel={isEditing ? "Update" : "Add"} onCancel={cancelHandler} onSubmit={confirmHanlder} defaultVals={selectedExpense}/>

            {isEditing && (
                <View style={styles.deleteContainer}>
                    <IconButton icon={"trash"} color={'#9b095c'} size={36} onPress={deleteExpenseHandler} />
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

    deleteContainer: {
        marginTop: 16,
        paddingTop: 8,
        borderTopWidth: 2,
        borderTopColor: '#a281f0',
        alignItems: 'center'
    }
})