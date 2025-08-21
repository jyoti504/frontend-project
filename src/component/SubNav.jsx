//  import React from 'react'

// function SubNav() {
//   return (
//     <div className="bg-white mt-6 flex justify-evenly shadow-md py-3 rounded-lg mr-7 ml-7">
//       <h1>Today So Far</h1>
//       <h1>Week So Far</h1>
//       <h1>Month So Far</h1>
//       <h1>Custom</h1>
//     </div>
//   )
// }

// export default SubNav

 
import React from 'react'

function SubNav() {
  return (
    <div className="flex justify-center mt-6">
      <div className="bg-white flex justify-evenly shadow-md py-3 rounded-lg w-[1000px]">
        <h1>Today So Far</h1>
        <h1>Week So Far</h1>
        <h1>Month So Far</h1>
        <h1>Custom</h1>
      </div>
    </div>
  )
}

export default SubNav
