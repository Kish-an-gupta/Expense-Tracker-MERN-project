import { db } from '@/utils/dbConfig'
import { Expenses } from '@/utils/schema'
import { eq } from 'drizzle-orm'
import { Trash } from 'lucide-react'
import React from 'react'
import { toast } from 'sonner'

function ExpenseListTable({ expensesList, refreshData }) {

    const deleteExpense=async(expense)=>{
        const result=await db.delete(Expenses)
        .where(eq(Expenses.id, expense.id))
        .returning();

        if(result){
            toast.success("Expense Deleted Successfully!");
            refreshData();
        }
    }

  return (
    <div className='mt-3'>

      {/* Header Row */}
      <h2 className="font-bold text-lg ">Latest Expenses</h2>
      <div className='grid grid-cols-4 bg-slate-200 p-2 font-semibold mt-3'>
        <h2>Name</h2>
        <h2>Amount</h2>
        <h2>Date</h2>
        <h2>Action</h2>
      </div>

      {/* Expense Rows */}
      {expensesList.map((expense, index) => (
        <div
          key={index}
          className='grid grid-cols-4 bg-slate-100 p-2 border-b border-slate-300'
        >
          <h2>{expense.name}</h2>
          <h2>₹{expense.amount}</h2>
          <h2>{expense.createdAt}</h2>
          <h2>
            <Trash className='text-red-600 cursor-pointer hover:text-red-800' 
                onClick={()=> deleteExpense(expense)}
            />
          </h2>
        </div>
      ))}
    </div>
  )
}

export default ExpenseListTable
