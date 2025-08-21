import React from 'react'
import {useForm}  from 'react-hook-form';
import './Contact.css'

const Contact = () => {
  const {register, handleSubmit}= useForm();
  function onSubmit(data){
console.log(data);
  }
  return (
    <>
     <form onSubmit={handleSubmit(onSubmit)}>
    <div className='section-contact'>
      <h1>Fill this form for Contact</h1>
      <div className='input-box-contact'>
      <input 
      id='input1'
      type='text'
      name='Name'
      placeholder='Your Full Name'
      autoComplete='off'
      {...register('name')}
      required/>

      <input 
      id='input2'
      type='email'
      name='E-mail'
      placeholder='Your E-mail'
       {...register('email')}
      required/>
</div>
      <textarea
      type='text'
      name='message'
      placeholder='Your message'
       {...register('message')}
      required/>
      
      <button type='submit' id='btn-submit'> Submit</button>
      
    </div>
     </form>
    </>
  )
}

export default Contact
