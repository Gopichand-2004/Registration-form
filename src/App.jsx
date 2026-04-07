import {useState} from 'react'
import './App.css'
const App=()=>{
  const[search,searchSet]=useState({name:"",email:"",password:""})
  const[err,setError]=useState({})
function save(details){
  details.preventDefault()
  let error={}
  if(!search.name){
    error.name="Required Name**"
  }
  if(!search.email){
    error.email="Required email**"
  }
  if(!search.password){
    error.password="Required password**"
  }
  console.log(search)
setError(error)
}
  function fun1(event){
    const{name,value}=event.target
    searchSet(prev=>({
      ...prev,[name]:value
      
    }))
  }
  return(
  <>
  <div className="bg1">
    <h1>Registration</h1>
    <form onSubmit={save}>

      <div className="box">
    <label htmlFor="one">Enter Your Name:</label>
    <input id="one" type="text"  onChange={fun1} name="name"/>
    <p>{err.name}</p>
    </div>

    <div className="box">
    <label htmlFor="sec">Enter Your Email:</label>
    <input id="sec" type="email"  onChange={fun1} name="email"/>
    <p>{err.email}</p>
    </div>


    <div className="box">
    <label htmlFor="thi">Enter Your Password:</label>
    <input id="thi" type="password" onChange={fun1} name="password"/>
    <p>{err.password}</p>
    </div>
    
    <button type="submit">Submit</button>
    </form>
  </div>
  </>)
}
export default App