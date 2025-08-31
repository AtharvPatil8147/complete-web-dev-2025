import { useForm } from "react-hook-form"
import './App.css'

function App() {
  
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting},
  } = useForm()

  async function onSubmit(data) {
    await new Promise((resolve) => setTimeout(resolve,5000));
    console.log("Submitting the form...")
    console.log(data)
  }

  return (
    <>
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label htmlFor="">First Name: </label>
          <input className={errors.firstName?"input-error":""} type="text" {...register('firstName',
          {
            required:{value:true, message:"Cannot be empty"},
            maxLength:{value:15, message:"Fisrt name cannot be more than 15 characters"}
          })} />
          {errors.firstName && <span className="error-message"><br/>{errors.firstName.message}</span>}
        </div>
        <br />
        <div>
          <label htmlFor="">Middle Name: </label>
          <input type="text" {...register('middleName')}/>
        </div>
        <br />
        <div>
          <label htmlFor="">Last Name: </label>
          <input className={errors.lastName?"input-error":""} type="text" {...register('lastName',{
            pattern:{
              value: /^[A-Za-z]+$/i ,
              message: "Can contain only A-z and a-z"
            }
          })}/>
          {errors.lastName && <span className="error-message"><br/>{errors.lastName.message}</span>}
        </div>
        <br />
        <input type="submit" disabled={isSubmitting} 
        value={isSubmitting?"Submitting":"Sumbit"}/>
      </form>
    </>
  )
}

export default App
