'use client'
import React, { use } from "react"; 
import Button from "@/app/components/button/button";
import InputForm from "../inputForm/inputForm";
import * as yup from 'yup';
import { postLogin } from "@/app/helpers/servicies/auth";
import { toast } from "react-toastify";
import { useAuth } from "@/app/context/authcontext";
import { useRouter } from "next/dist/client/components/navigation";
import { routes } from "@/app/helpers/routes";


let loginSchema = yup.object({
 email: yup.string().email('Email inválido').required('El email es requerido'),
 password: yup.string().min(8, 'La contraseña debe tener al menos 8 caracteres').required('La contraseña es requerida')
});

const LoginForm = () => {
    const { saveUserData } = useAuth();
    const router = useRouter();
    const[formData, setFormData] = React.useState({
        email: '',
        password: ''
    });
const [loading, setLoading] = React.useState(false);
    const [errors, setError] = React.useState<Record<string, string>>({});
    const handleValidation = async () => {
    try {
        await loginSchema.validate(formData, { abortEarly: false });
        console.log('Validación exitosa');
        
       
    } catch (error) {
        if (error instanceof yup.ValidationError) {
            toast.error('Errores de validación:', error.errors);
           setError(error.inner.reduce((acc, curr) => {
            return {
                ...acc,
                [(curr as any) ?.path]: curr.message
 };
        }, {})
      );
    }
  }
};


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData({ ...formData, [id]: value });
    };
    const handleSubmit =  async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        handleValidation();
      try{
        setLoading(true);
         await loginSchema.validate(formData, { abortEarly: false });



        const response = await postLogin(formData);
        if (response.errors) {
         console.log("error", response.data);
return toast.error("ocurrio un error al iniciar sesión");
        }
        saveUserData(response.data);
        console.log("response", response);
        toast.success("sesión iniciada correctamente");
         setTimeout(() => {router.push(routes.home)
        }, 1000);
      } catch (error: unknown) {
       toast.error("ocurrio un error al iniciar sesión");
      }finally { setTimeout(() => {
            setLoading(false);
        }, 1000);
    }
    };
    return (
        <form className="flex flex-col w-full max-w-md gap-4 mx-auto font-chilanka" onSubmit={handleSubmit}>
            <InputForm id="email" label="Email" type="text" placeholder="Ingresa tu email" value={formData.email} onChange={handleChange} required error={errors.email} />

            <InputForm id="password" label="Password" type="password" placeholder="Ingresa tu contraseña" value={formData.password} onChange={handleChange} required error={errors.password} />

            <Button label="Iniciar sesión" type="submit" variant="primary" disabled={loading}  />
        </form>
    );
};


export default LoginForm;                                         
