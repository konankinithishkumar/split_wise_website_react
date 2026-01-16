import {  useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Header } from './components/heading'
import { Balance } from './components/balance'
import { NetBalance } from './components/income_expense'
import { NewTransaction } from './components/new_transcation'
import { History } from './components/transaction_history'
function App(){
  const [text,settext]=useState("");
  const[amount,setAmount]=useState("enter the amount:");
  const [balance,setbalance]=useState(0);
  const [income,setincome]=useState(0);
  const [moneyspent,setmoneyspent]=useState(0);
  const [transactions,settransactions]=useState([]);
  function clicked(e){
    //e.preventDefault();
    let a=parseInt(amount);
    setbalance(balance+a);
    if(a<0)
    {
      let b=moneyspent+a;
      setmoneyspent(b);
    }
    else{
      setincome(income+a);
    }
    settext("")
    setAmount("");
    settransactions([...transactions,{text:text,amount:a}]);
  }
return(
  //ikkada manam use state deni deni pettalo chudali oka sari..
  //add transaction button paina onclick ane event add cheyali and in that we can change the states which are necessary
 <div className='flex flex-col justify-center items-center h-screen'>
  <div className='mt-4'>
     <div className="m-4">
      <h1>Balance Amount : {balance}</h1>
    </div>

    <div className="flex justify-center text-center align-middle bg-white h-25 w-50 rounded-2xl border-2 border-gray-400">
      <div className="flex flex-col justify-center text-center m-4 text-green-400">
       <h1>INCOME:</h1>
      <h1>{income}</h1>
      </div>
      <div className="flex flex-col justify-center text-center m-4 text-red-500">
      <h1>EXPENSE:</h1>
      <h1>{moneyspent}</h1>
      </div>
    </div>

    <div className="mt-6 border-2 rounded-2xl justify-center text-center  pt-2 pb-4">
       <h1>Add New Transaction</h1>
       <br></br>
       <form typeof="text">Text</form>

       <input type="text" placeholder="Enter the payment type:" value={text} className="border border-gray-500  rounded" onChange={(e)=>settext(e.target.value)}/>
       <form>Amount</form>

       <input type="number" name="" id="" placeholder="Enter the Amount:" value={amount} className="border border-gray-500 rounded" onChange={(e)=>setAmount(e.target.value)}/>
       <div>

       <button className="border border-gray-500 rounded mt-4 p-1 bg-purple-500 text-white" onClick={clicked}>Add Transaction</button>
       </div>
    </div>

    <div className="flex flex-col justify-center text-center m-4">
    <h1>Transaction History:</h1>
    <ol>
      {
        transactions.map((t,index)=>(
          <li className={t.amount<0?"text-red-500":"text-green-500"}>
            {t.text}:{t.amount}
          </li>
        ))
      }
    </ol>
    </div>
  </div>
 </div>
)
}
export default App