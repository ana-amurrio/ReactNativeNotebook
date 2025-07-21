import { createContext, useReducer } from "react";
const DUMMY_EXPENSES = [
  {
    id: 'e1',
    description: 'A pair of shoes',
    amount: 59.99,
    date: new Date('2021-12-19')
  },
  {
    id: 'e2',
    description: 'A pair of trousers',
    amount: 89.29,
    date: new Date('2022-01-05')
  },
  {
    id: 'e3',
    description: 'Some bananas',
    amount: 5.99,
    date: new Date('2021-12-01')
  },
  {
    id: 'e4',
    description: 'A book',
    amount: 14.99,
    date: new Date('2022-02-19')
  },
  {
    id: 'e5',
    description: 'Another book',
    amount: 18.59,
    date: new Date('2022-02-18')
  }
];
export const ExpensesContext = createContext({
    expenses: [],
    addExpenses: ({ description, amount, date }) => { },
    deleteExpenses: ({ id }) => { },
    updateExpenses: ({ id, description, amount, date }) => { }
});

function expenseReducer(state, action) {
    switch (action.type) {
        case 'ADD':
            //create id and add it with payload params
            const id = new Date().toString() + Math.random().toString();
            return [{...action.payload, id: id}, ...state]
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
    const [expenseState, dispatch] = useReducer(expenseReducer, DUMMY_EXPENSES);

    function addExpense(expenseData) {
        dispatch({ type: 'ADD', payload: expenseData })
    }
    function updateExpense(id, expenseData) {
        dispatch({ type: 'UPDATE', payload: { id: id, data: expenseData } })
    }
    function deleteExpense(id) {
        dispatch({ type: 'DELETE', payload: id })
    }

    const value = {
        expenses: expenseState,
        addExpense: addExpense,
        deleteExpense: deleteExpense,
        updateExpense, updateExpense
    }
    return <ExpensesContext.Provider value={value}>{children}</ExpensesContext.Provider>
}

export default ExpensesContextProvider;