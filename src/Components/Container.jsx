import React, { useEffect, useState } from 'react'
import History from './History'
import ExpenseForm from './ExpenseForm';
import { toast } from 'react-toastify';
import BalanceContainer from './BalanceContainer';
import Search from './Search';

const INITAL_EXPENSE = [];


function Container() {
  const [transactions, setTransations] = useState(INITAL_EXPENSE);
  const [editItem, setEditItem] = useState(null);
  const [searchObj, setSearchObj] = useState({});
  const [income, setIncome] = useState({});
  const [expense, setExpense] = useState({});

  const addExpense = async (title, amount) => {
    // setTransations([...transactions, { id: transactions.length + 1, title, amount }]);
    // toast.success("New expense Added")
    await fetch("https://expensetracker-backend-deuq.onrender.com/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title, amount })
    })
    getAllData();
  }

  useEffect(() => {
    getAllData();
  }, []);

  const getAllData = async () => {
    let res = await fetch("https://expensetracker-backend-deuq.onrender.com/getAllData");
    let data = await res.json();
    setTransations(data);
  }



  const deleteExpense = async (id) => {
    // let res=transactions.filter((txn)=>{
    //   return txn.id!==id;
    // })
    // setTransations(res);
    await fetch("https://expensetracker-backend-deuq.onrender.com/deleteData", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ id })
    })
    getAllData();
  }

  const editExpense = (item) => {
    setEditItem(item);
  }

  const updateExpense = async (id, title, amount) => {
    // const res=transactions.map((data)=>{
    //   if(data.id===id){
    //     return {id:id,
    //       title:title,
    //       amount:amount
    //     }
    //   }
    //   return data;
    // })
    // setTransations(res)
    await fetch("https://expensetracker-backend-deuq.onrender.com/editData", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, title, amount })
    })
    getAllData();
  }

  const searchData = (data) => {
    let res = transactions.filter((txn) => {
      return txn.title.toLowerCase() == data.toLowerCase();
    })
    setSearchObj(res);
  }


  useEffect(() => {
    const incomeData = transactions.filter((txn) => {
      return txn.amount > 0;
    })
    setIncome(incomeData);
  }, [transactions])

  useEffect(() => {
    const expenseData = transactions.filter((txn) => {
      return txn.amount < 0;
    })
    setExpense(expenseData);
  }, [transactions])




  return (
    <div className='container'>
      <h1>Expense Tracker</h1>
      <BalanceContainer transactions={transactions} />
      <History transactions={transactions} deleteExpense={deleteExpense} editExpense={editExpense} searchObj={searchObj} searchData={searchData} income={income} expense={expense} />
      <ExpenseForm addExpense={addExpense} editItem={editItem} updateExpense={updateExpense} setEditItem={setEditItem} />
    </div>
  )
}

export default Container