import { createContext, useReducer } from "react";

//provides the shape of the context
export const ExpensesContext = createContext({
    expenses: [],
    addExpense: ({ description, amount, date }) => {},
    setExpenses: (expenses) => {},
    deleteExpense: ({ id }) => {},
    updateExpense: ({ id, description, amount, date }) => {}
});

//reducer function that returns a new state. updates your app’s state
function expenseReducer(state, action) {
    switch (action.type) {
        case 'ADD':
            //create id and add it with payload params
            return [action.payload, ...state]
        case 'SET':
            const inverted = action.payload.reverse()
            return inverted // replaces the whole state with the new array
        case 'UPDATE':
            const updateableExpenseIndex = state.findIndex((expense) => expense.id === action.payload.id);
            const updateableItem = state[updateableExpenseIndex]
            const updatedItem = {...updateableItem, ...action.payload.data};//merging
            const updatedExpenses = [...state]
            updatedExpenses[updateableExpenseIndex] = updatedItem
            return updatedExpenses;
        case 'DELETE':
            return state.filter((expenses) => expenses.id !== action.payload)
        default:
            return state;
    }
}

function ExpensesContextProvider({ children }) {
    const [expenseState, dispatch] = useReducer(expenseReducer, []);

    function addExpense(expenseData) {
        dispatch({ type: 'ADD', payload: expenseData })
    }
    function setExpenses(expenses) {
        dispatch({type:'SET', payload: expenses})
    }
    function updateExpense(id, expenseData) {
        dispatch({ type: 'UPDATE', payload: { id: id, data: expenseData } })
    }
    function deleteExpense(id) {
        dispatch({ type: 'DELETE', payload: id })
    }

    //defining the vals and functions that will be provided through context to components
    const value = {
        //state
        expenses: expenseState,
        //functions that dispatch actions to update the state
        addExpense: addExpense,
        setExpenses: setExpenses,
        deleteExpense: deleteExpense,
        updateExpense, updateExpense
    }
    return <ExpensesContext.Provider value={value}>{children}</ExpensesContext.Provider>
}

export default ExpensesContextProvider;