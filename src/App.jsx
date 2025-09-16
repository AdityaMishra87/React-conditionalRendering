import { useState } from 'react'
import './App.css'
import logoutBtn from './components/logoutBtn';
import loginBtn from './components/loginBtn';
// if else conditional components

// function App() {
  // const [isLoggedIn,setLoggedin] = useState(true);
  // if(isLoggedIn){
    // return(
      // <logoutBtn/>
    // )
  // }
  // else{
    // return(
      // <loginBtn/>
    // )
  // }

  
// }


// ternary operator

// function App () {
//   const [isLoggedIn, setLoggedin] = useState(false);
//    return (
//     <div>
//       {isLoggedIn ? <logoutBtn/>: <loginBtn/>}
//     </div>
//    )

// logical Operator
//  function  App () {
//   const [isLoggedIn, setLoggedin ] = useState(false);
//   return (
//     <div>
//       <h1>Hello ji </h1>

//       <div>
//         {isLoggedIn && <logoutBtn/>}
//       </div>
//     </div>
//   ) 
// }

// Early return 

function App (){
  const [isLoggedIn, setLoggedin] = useState(false);
  if (!isLoggedIn){
    return(
      <loginBtn/>
    )
  }
  

  return (
    <div>
      <h1>Welcome Everyone </h1>
      <div>
        {isLoggedIn && <logoutBtn/>}
      </div>
    </div>

  )
}

export default App
