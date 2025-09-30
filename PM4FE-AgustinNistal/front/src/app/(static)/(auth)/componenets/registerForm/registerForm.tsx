'use client';
import React from "react";
import InputForm from "../inputForm/inputForm";
import Button from "@/app/components/button/button";
import { Formik } from 'formik';
import * as yup from 'yup'; 
import { postRegister } from "@/app/helpers/servicies/auth";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { routes } from "@/app/helpers/routes";

const RegisterSchema = yup.object().shape({
    password: yup.string().min(8, 'Password must be at least 8 characters').required('Required'),
    confirmPassword: yup.string()
        .oneOf([yup.ref('password'), ''], 'Passwords must match')
        .required('Required'),
   email: yup.string().email('Invalid email').required('Required'),
   address: yup.string().min(10, 'Address must be at least 10 characters').required('Required'),
    fullName: yup.string().min(3, 'Full name must be at least 3 characters').required('Required'),
    phoneNumber: yup.string()
        .matches(/^\+?\d{1,4}?[-\d]{7,15}$/, 'Número de teléfono inválido')
        .required('Required'),
 });
const RegisterForm = () => {
  const router = useRouter();
    return (
        <div className="flex flex-col items-center justify-center ">
            <h2 className="my-2 text-xl text-green-800 font-boldonse">Registrate</h2>
             <Formik
       initialValues={{ email: '', password: '', confirmPassword: '', fullName: '', phoneNumber: '', address: '' }}
       validationSchema={RegisterSchema}
       onSubmit={async(values, { setSubmitting }) => {

         const payload = {
  name: values.fullName,
  email: values.email,
  password: values.password,
  address: values.address,
  phone: values.phoneNumber
};




         try {
           const response = await postRegister(payload);
           
           if(response.errors) {
            return alert("Ocurrio un error al registrar el usuario, intente nuevamente");
           }
          toast.success("Te registraste exitosamente")
           setTimeout(() => {router.push(routes.logIn)
                   }, 1000)
         } catch (error) {
           alert("Ocurrio un error al registrar el usuario, intente nuevamente");
         }finally {
           setSubmitting(false);
         }
       }}
     >
       {({
         values,
         errors,
         touched,
         handleChange,
         handleBlur,
         handleSubmit,
         isSubmitting,
      
       }) => (
         <form onSubmit={handleSubmit} className="my-2 font-chilanka">
           <InputForm
             label="Email"
             type="email"
             name="email"
             placeholder="tuemail@example.com"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.email}
             error={errors.email && touched.email ? errors.email : undefined}
           />
           <InputForm
             label="Contraseña"
             placeholder="Contraseña"
             type="password"
             name="password"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.password}
                error={errors.password && touched.password ? errors.password : undefined}
           />
              <InputForm
             label="Confirmar Contraseña"
             placeholder="Contraseña"
             type="password"
             name="confirmPassword"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.confirmPassword}
                error={errors.confirmPassword && touched.confirmPassword ? errors.confirmPassword : undefined}
           />
              <InputForm
             label="Nombre Completo"
             placeholder="Jorge Vega"
             type="text"
             name="fullName"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.fullName}
                error={errors.fullName && touched.fullName ? errors.fullName : undefined}
           />
              <InputForm
             label="Número de Teléfono"
             placeholder="+549115478-7434"
             type="tel"
             name="phoneNumber"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.phoneNumber}
                error={errors.phoneNumber && touched.phoneNumber ? errors.phoneNumber   : undefined}
           />
              <InputForm
             label="Dirección"
             placeholder="Avenida Siempreviva 742"
             type="text"
             name="address"
             onChange={handleChange}
             onBlur={handleBlur}
             value={values.address}
                error={errors.address && touched.address ? errors.address : undefined}
           />
            
           <Button label="Registrate" type="submit" disabled={isSubmitting}/>
            
           
         </form>
       )}
     </Formik>
        </div>
    );
}

export default RegisterForm;