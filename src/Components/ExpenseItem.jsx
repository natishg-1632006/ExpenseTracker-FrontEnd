import React from 'react'
import { toast } from 'react-toastify';



function ExpenseItem(props) {
    const {data,deleteExpense,editExpense}=props;
    const {id,title,amount}=data;
    const type=amount>0?"positive":"negative";
    function handelDelete(){
      console.log(data);
      
      deleteExpense(data._id);
      toast.error("Expense Deleted")
    }

    function handelEdit(){
      editExpense(data)
    }
  return (
    <>
    <div className={`expense-item ${type}`} id={id}>
      <span className='title'>{title}</span>
      <span className='amount'>{amount}</span>
      <div className="btn_container">
        <button className='delete-btn' onClick={handelDelete}>Delete</button>
        <button className='edit-btn' onClick={handelEdit}>Edit</button>
      </div>
    </div>
    </>
  )
}

export default ExpenseItem
