import { Alert, Button, Input } from '@heroui/react';
import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import ValidationMessage from './../../../components/Shared/ValidationMessage/ValidationMessage';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { loginSchema } from '../../../schema/login.schema';
import AppButton from '../../../components/Shared/AppButton/AppButton';
import { AuthContext } from '../../../context/AuthContext';

const BASE_URL = 'https://route-posts.routemisr.com';

export default function Register() {
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  let timeoutID;

  const {saveUserToken} = useContext(AuthContext)

  const navigate = useNavigate();
  const {
    handleSubmit,
    register,
    formState: {
      errors,
      touchedFields,
      isValid,
      isSubmitting,
    },
  } = useForm({
    defaultValues: {
      email: '',
      password: '',
    },

    mode: 'onChange',

    resolver: zodResolver(loginSchema),
  });

  async function submitForm(data) {
    console.log('submitted', data);
    
    try {
      const res = await axios.request({
        method: 'POST',
        url: `${BASE_URL}/users/signin`,
        data: data,
      });

      console.log(res);
      saveUserToken(res.data.data.token);
      console.log(res.data.data.token);
      
      
      if (res.error) {
        throw new Error(res.error);
      } else {
        setSuccessMessage('Logged In Sucessfully');
        timeoutID = setTimeout(() => {
          navigate('/');
        }, 3000);
      }
    } catch (error) {
      console.log(error.response.data.errors);
      setErrorMessage(error.response.data.errors);
    }
  }

  useEffect(() => {
    return () => {
      clearTimeout(timeoutID);
    };
  }, []);

  return (
    <section className="py-20">
      <div className="max-w-100 md:max-w-1/3 lg:max-w-1/2 mx-auto space-y-4 border border-slate-200 rounded-2xl bg-white">
        <h1 className="text-center font-bold text-4xl pt-6">
          Login
        </h1>

        {errorMessage && (
          <Alert color={'danger'} title={errorMessage} />
        )}
        {successMessage && (
          <Alert color={'success'} title={successMessage} />
        )}

        <form
          onSubmit={handleSubmit(submitForm)}
          className="p-12  shadow-lg rounded-2xl flex flex-col gap-4"
        >
          <Input
            label="Email"
            type="email"
            variant="bordered"
            {...register('email')}
          />

          <ValidationMessage
            field={errors.email}
            isTouched={touchedFields.email}
          />

          <Input
            label="Password"
            type="password"
            variant="bordered"
            {...register('password')}
          />

          <ValidationMessage
            field={errors.password}
            isTouched={touchedFields.password}
          />

          {/* <Button type="submit" color="primary" isDisabled={!isValid} isLoading={isSubmitting} >
            Login
          </Button> */}

          <AppButton
            type={'submit'}
            color={'danger'}
            isDisabled={!isValid}
            isLoading={isSubmitting}
          >
            Login
          </AppButton>
        <Link className="text-blue-700" to={'/register'}>
          Create a new account?
        </Link>
        </form>

      </div>
    </section>
  );
}
