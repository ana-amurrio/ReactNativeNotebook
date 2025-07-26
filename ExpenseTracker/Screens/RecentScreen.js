import React, { useContext, useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Item from '../components/Item';
import { ScrollView } from 'react-native';
import ExpensesOutput from '../components/ExpensesOutput/ExpensesOutput';
import { ExpensesContext } from '../store/expenses-context';
import { fetchExpenses } from '../util/http';
function RecentScreen() {
    const expensesCtx = useContext(ExpensesContext)

    useEffect(()=> {
        async function getExpenses() {
            const expenses = await fetchExpenses(); //gets data from db
            expensesCtx.setExpenses(expenses); //add data into the context state
        }
        getExpenses()
    }, [])
    const recentExpenses = expensesCtx.expenses.filter((expense) => {

    const now = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(now.getDate() - 7);

    const expenseDate = new Date(expense.date);

    return expenseDate >= sevenDaysAgo;
});

    return (
        <View>
            <ExpensesOutput expenses={recentExpenses} period={"Last 7 Days"} />
        </View>
    );
}
export default RecentScreen;