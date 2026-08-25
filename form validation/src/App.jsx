import React, { useState } from 'react'

 const App = () => {

const [formData , setFormData] = useState({
  username: "",
  email:"",
  password:"",
})

const [errors,setErrors]=useState({})

const handleChange=(e)=>{
// const value = e.target.value
// const name = e.target.name

const{value , name} = e.target 

setFormData((prev)=>({...prev,[name]:value}));

}

const handleSubmit= (e)=>{
  e.preventDefault();
let newErrors = {}


  if(!formData.username.trim()){
    newErrors.username="username doldurulmalidir!";
  }
if (!formData.email) {
      newErrors.email = "Email düzgün doldurulmalıdır!"
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formData.email)) {
      newErrors.email = "Düzgün email daxil edin"
    }
if (!formData.password) {
      newErrors.password = "Password doldurulmalıdır"
    } else if (formData.password.length < 6) {
      newErrors.password = "Şifrə uzunluğu ən az 6 simvol olmalıdır"
    }

if(Object.keys(newErrors).length>0){
  setErrors(newErrors)
  return;
}

setErrors({})
  console.log("form gonderildi:",formData);
  
  setFormData({
    username: "",
    email: "",
    password: "",
  });
}


  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-600 p-5 flex-col'>
      <form className='w-full max-w-md rounded-2xl bg-white p-8 shadow-lg space-y-5 flex-col flex'
      onSubmit={(e)=>handleSubmit(e)} >
     
     <div className='flex flex-col gap-1'>
<input type="text" placeholder='username'  className='border rounded-sm border-gray-500 p-2'  value={formData.username} name='username'
 onChange={(e)=>{handleChange(e)}}/>
 {errors.username&& <span className='text-red-600 text-xs'>{errors.username}</span>}
     </div>

     
  <div className='flex flex-col gap-1'>
          <input 
            type="text" 
            placeholder='Email daxil edin' 
            className='border rounded-sm border-gray-500 p-2' 
            value={formData.email}
            name='email'
            onChange={handleChange}
          />
          {errors.email && <span className='text-red-500 text-xs'>{errors.email}</span>}
        </div>
        
        
          <div className='flex flex-col gap-1'>
          <input 
            type="password" 
            placeholder='Password daxil edin' 
            className='border rounded-sm border-gray-500 p-2' 
            value={formData.password} 
            name='password'
            onChange={handleChange} 
          />
          {errors.password && <span className='text-red-500 text-xs'>{errors.password}</span>}
        </div>
      
        
          <button type='submit' className='border rounded-sm border-gray-500 p-2 w-[100px]'>send</button>
        
     
    </form>
    </div>
    
  )
}


export default App