export const NewTransaction=()=>{
  return(
    <>
    <div className="mt-6 border-2 rounded-2xl justify-center text-center  pt-2 pb-4">
       <h1>Add New Transaction</h1>
       <br></br>
       <form typeof="text">Text</form>
       <input type="text" placeholder="Enter Payment Name" className="border border-gray-500  rounded"/>
       <form>Amount</form>
       <input type="number" name="" id="" placeholder="Enter Amount" className="border border-gray-500 rounded"/>
       <div>
       <button className="border border-gray-500 rounded mt-4 p-1 bg-purple-500 text-white" >Add Transaction</button>
       </div>
    </div>
    </>
  )
}