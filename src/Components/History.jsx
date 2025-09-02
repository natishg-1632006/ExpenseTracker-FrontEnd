import React, { useState } from 'react'
import ExpenseItem from './ExpenseItem';

function History(props) {
    const [search,setSearch]=useState("");
    const {transactions,deleteExpense,editExpense,searchObj,searchData,income,expense}=props;
    const [filter,setFilter]=useState("All");
    
    const handelSearch=(e)=>{
      setSearch(e.target.value)
    }

    function handelSearchBtn(){
      searchData(search);
    }

     const filteredTransactions = (searchObj.length > 0 ? searchObj : transactions).filter(txn => {
    if (filter === "Income") return txn.amount > 0;
    if (filter === "Expense") return txn.amount < 0;
    return true; 
  });

  return (
    <>
      <h3>History</h3>
      <div className="search-filter-container">
     <div className="search-container">
       <input type="text" placeholder='Search...' className='search-bar'  value={search} onChange={handelSearch}/>
      <button className='search-btn' onClick={handelSearchBtn}>Search</button>
     </div>
      <select name="filter" id="filter" value={filter} onChange={(e)=>setFilter(e.target.value)}>
        <option value="All" className='selectData'>All</option>
        <option value="Income" className='selectData' >Income</option>
        <option value="Expense" className='selectData'>Expense</option>
      </select>
      </div>
   {filteredTransactions.length > 0 ? (
        filteredTransactions.map((ele) => (
          <ExpenseItem
            key={ele.id}
            data={ele}
            deleteExpense={deleteExpense}
            editExpense={editExpense}
          />
        ))
      ) : (
        <p>No records found</p>
      )}
    </>
  )
}

export default History