import React, { useState } from 'react'
import {Input} from "@heroui/react";
import {Button} from "@heroui/react";
import { useFormik } from 'formik';
import * as Yup from "yup";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Register() {
    const navigate = useNavigate()
    const[isLoading, setIsLoading]=useState(false);

    const initialValues= {
        name: "",
            email: "",
            password: "",
            rePassword: "",
            phone: "",

    }

    const onSubmit = async () => {
        setIsLoading(true);
        const {data} = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup",values
        );
        console.log(data);
        setIsLoading(false);
        navigate("/login")
      };
      

    const validate = () => {
        const errors = {};
      
        if (values.name == "") {
          errors.name = "Name is required";
        }
        else if(values.name.length <3){
            errors.name= "Min length 3 characters";
        }
      
        if (values.email == "") {
          errors.email = "Email is required";
        }
        else if (!/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(values.email)){
            errors.email = "Enter valid email";
        }

      
        if (values.password == "") {
          errors.password = "Password is required";
        }
      
        if (values.rePassword == "") {
          errors.rePassword = "RePassword is required";
        }
      
        if (values.phone == "") {
          errors.phone = "Phone is required";
        }
      
        return errors;
      };

      const validationSchema = Yup.object({
        name: Yup.string().required("Name is required").min(3,"Name length must be more than 3 chars").max(20, "Max name length is 20 chars"),
        email: Yup.string().required("Email is required"),
        password: Yup.string().required().matches(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,"Minimum eight characters, at least one letter and one number" ),
        rePassword: Yup.string().required().oneOf([Yup.ref("password")], "Error"),
        phone: Yup.string().required("Phone is required").matches(/^\+20\d{10}$/,"Phone number must start with +20 followed by exactly 10 digits")
    })
      

    const {handleSubmit, values, handleChange, errors, handleBlur, touched} = useFormik({
        initialValues: initialValues,
        onSubmit: onSubmit,
        validationSchema: validationSchema,
    })

  return (
    <div className="my-10">
      <form onSubmit={handleSubmit}>
      <div className="w-2/3 mx-auto grid grid-cols-2 gap-4">
        <Input onBlur={handleBlur} onChange={handleChange} value={values.name} name='name' variant="bordered" className="col-span-2" label="Name" type="name" />
        {touched.name && errors.name && <p>{errors.name}</p>}
        <Input onBlur={handleBlur} onChange={handleChange} value={values.email} name='email' variant="bordered" className="col-span-2" label="Email" type="email" />
        {touched.email && errors.email && <p>{errors.email}</p>}
        <Input onBlur={handleBlur} onChange={handleChange} value={values.password} name='password' variant="bordered" className="col-span-2" label="Password" type="password" />
        {touched.password && errors.password && <p>{errors.password}</p>}
        <Input onBlur={handleBlur} onChange={handleChange} value={values.rePassword} name='rePassword' variant="bordered" className="col-span-2" label="RePassword" type="password" />
        {touched.rePassword && errors.rePassword && <p>{errors.rePassword}</p>}
        <Input onBlur={handleBlur} onChange={handleChange} value={values.phone} name='phone' variant="bordered" className="col-span-2" label="Phone" type="tel" />
        {touched.phone && errors.phone && <p>{errors.phone}</p>}
        <Button isLoading={isLoading} type='submit' className='col-span-2' color="primary">Register</Button>
      </div>
      </form>
    </div>
  )
}
