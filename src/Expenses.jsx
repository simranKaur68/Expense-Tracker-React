import { useState } from "react";

function Expenses() {

    const [expenses, setExpenses] = useState([]);
    const [newExpense, setNewExpense] = useState({
        title: '',
        amount: '',
    });

    function handleTitleInput(e) {
        setNewExpense(n => ({
            ...n,
            title: e.target.value
        }))
    }

    function handleAmountInput(e) {
        setNewExpense(n => ({
            ...n,
            amount: e.target.value
        }))
    }

    function handleAddButton() {
        if (newExpense.title != '' && newExpense.amount != '') {
            setExpenses(expen => [...expen, newExpense]);
            setNewExpense({
                title: '',
                amount: '',
            });
        }

    }

    function handleDelete(index) {
        const updatedExpenses = expenses.filter((_, i) => i !== index);
        setExpenses(updatedExpenses);
    }

    function totalExpense(expenses) {
        return expenses.reduce((total, expense) => {
            return total + Number(expense.amount);
        }, 0)
    }


    return (
        <div className="expense-container">
            <h3 className="expense-heading">Expense Tracker</h3>
            <div className="input-area">
                <input className="title-input" type="text"
                    placeholder="Expense title"
                    value={newExpense.title} onChange={handleTitleInput} />
                <input className="amount-input" type="number"
                    placeholder="Amount"
                    value={newExpense.amount} onChange={handleAmountInput} />
                <button onClick={handleAddButton}>Add</button>
            </div>
            <ul className="expense-list">
                {expenses.map((expense, index) => (
                    <li key={index}>
                        <span className="title-expense">
                            {expense.title}
                        </span>
                        <span className="amount-expense">
                            ₹{expense.amount}
                        </span>
                        <span className="cross-btn"
                            onClick={() => handleDelete(index)}>
                            ✖
                        </span>
                    </li>
                ))}
            </ul>

            {expenses.length > 0 && (
                <p className="total-expense">Total Expenses: ₹{totalExpense(expenses)}</p>
            )}
        </div>
    );
}

export default Expenses