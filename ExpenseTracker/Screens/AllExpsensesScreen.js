import { StyleSheet, Text, View } from 'react-native';
import ExpensesOutput from '../components/ExpensesOutput/ExpensesOutput';
import { useContext } from 'react';
import { ExpensesContext } from '../store/expenses-context';
function AllExpensesScreen() {
    const expensesCtx = useContext(ExpensesContext)
    return (
        <View>
            <ExpensesOutput expenses={expensesCtx.expenses} period={"Total"} />
        </View>
    );
}
export default AllExpensesScreen;