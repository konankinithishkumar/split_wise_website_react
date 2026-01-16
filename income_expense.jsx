export const NetBalance=()=>{
  return(
    <div className="flex justify-center text-center align-middle bg-white h-25 w-50 rounded-2xl border-2 border-gray-400">
      <div className="flex flex-col justify-center text-center m-4 text-green-400">
       <h1>INCOME:</h1>
      <h1>0</h1>
      </div>
      <div className="flex flex-col justify-center text-center m-4 text-red-500">
      <h1>EXPENSE:</h1>
      <h1>0</h1>
      </div>
    </div>
  )
}