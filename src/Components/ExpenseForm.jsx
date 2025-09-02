import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify';

function ExpenseForm(props) {
    const { addExpense, editItem, updateExpense, setEditItem } = props;
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");

    useEffect(() => {
        setTitle(editItem?.title || "")
        setAmount(editItem?.amount || "")
    }, [editItem])

    function handelTitleChange(e) {
        setTitle(e.target.value);
    }

    function handelAmountChange(e) {
        setAmount(e.target.value)
    }

    function handelSubmit(e) {
        e.preventDefault();
        if (editItem) {
            updateExpense(editItem._id, title, amount)
            setEditItem(null)
            toast.info("Expense Editted")
        } else if (title === "" || amount === "") {
            toast.error("Please enter any Expense")
        }
        else {
            addExpense(title, amount)
            setTitle("");
            setAmount("");
        }
    }

    return (
        <>
            <div className='expense-form'>
                <h3>{editItem ? "Edit" : "Add"} Transaction</h3>
                <form onSubmit={handelSubmit}>
                    <div>
                        <label htmlFor="title">Title</label>
                        <input type="text" placeholder='Enter title...' id='title' value={title} onChange={handelTitleChange} />
                    </div>
                    <div>
                        <label htmlFor="amount">Amount</label>
                        <input type="number" placeholder='Enter Amount...' id='amount' value={amount} onChange={handelAmountChange} />
                    </div>
                    <button type='submit'>{editItem ? "Edit" : "Add"} Transaction</button>
                </form>
            </div>
        </>
    )
}

export default ExpenseForm

//cors
