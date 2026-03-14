import {
  Alert,
  Button,
  Input,
  Radio,
  RadioGroup,
} from '@heroui/react';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import ValidationMessage from './../../../components/Shared/ValidationMessage/ValidationMessage';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { registerSchema } from '../../../schema/register.schema';
import AppButton from '../../../components/Shared/AppButton/AppButton';

const BASE_URL = 'https://route-posts.routemisr.com';

export default function Register() {
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  let timeoutID;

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
    control,
    setError,

    getValues,
    // watch
  } = useForm({
    defaultValues: {
      name: '',
      username: '',
      email: '',
      dateOfBirth: '',
      gender: '',
      password: '',
      rePassword: '',
    },

    mode: 'onSubmit',

    resolver: zodResolver(registerSchema),
  });

  const passwordVal = getValues('password');
  // function onChangeValue(e) {
  //   console.log(e.target.value);
  // }

  async function submitForm(data) {
    // e.preventDefault();
    console.log('submitted', data);
    // if(data.password === data.rePassword){
    //   //call api
    // }else{
    //   setError("rePassword", {message:"passwords are not matched"})
    // }
    try {
      const res = await axios.request({
        method: 'POST',
        url: `${BASE_URL}/users/signup`,
        data: data,
      });

      if (res.error) {
        throw new Error(res.error);
      } else {
        setSuccessMessage('Registered Sucessfully');
        timeoutID = setTimeout(() => {
          navigate('/login');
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
      <div className="max-w-100 md:max-w-1/3 lg:max-w-1/2 mx-auto space-y-4">
        <h1 className="text-center font-bold text-4xl">
          Register
        </h1>

        {errorMessage && (
          <Alert color={'danger'} title={errorMessage} />
        )}
        {successMessage && (
          <Alert color={'success'} title={successMessage} />
        )}

        <form
          onSubmit={handleSubmit(submitForm)}
          className="p-12 bg-white shadow-lg rounded flex flex-col gap-4"
        >
          <Input
            label="Name"
            type="text"
            variant="bordered"
            // onChange={onChangeValue}
            // name="name"
            {...register('name')}
          />
          {/* {
              required: {
                value: true,
                message: 'Name is Required',
              },
              minLength: {
                value: 3,
                message: 'Min char is 3',
              },
              maxLength: {
                value: 15,
                message: 'Max char is 15',
              },
            } */}
          <ValidationMessage
            field={errors.name}
            isTouched={touchedFields.name}
          />

          <Input
            label="User Name"
            type="text"
            variant="bordered"
            {...register('username')}
          />

          <ValidationMessage
            field={errors.username}
            isTouched={touchedFields.username}
          />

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

          <Input
            label="Confirm Password"
            type="password"
            variant="bordered"
            {...register('rePassword')}
            // validate: function(value){
            //   if(value === passwordVal){
            //     return true;
            //   }
            //   return "Passwords are not matched"
            // }
          />

          <ValidationMessage
            field={errors.rePassword}
            isTouched={touchedFields.rePassword}
          />
          <Input
            label="Date Of Birth"
            type="date"
            variant="bordered"
            {...register('dateOfBirth')}
            // valueAsDate: true,

            // validate: function (value) {
            //   // console.log(value);
            //   const current = new Date().getFullYear();
            //   const selected = value.getFullYear();
            //   // console.log( current,selected);
            //   if (current - selected >= 16) {
            //     return true;
            //   }
            //   return 'Age must be above 16';
            // },
          />
          <ValidationMessage
            field={errors.dateOfBirth}
            isTouched={touchedFields.dateOfBirth}
          />

          <Controller
            control={control}
            name="gender"
            render={({ field }) => (
              <RadioGroup label="Gender" {...field}>
                <Radio value={'male'}>Male</Radio>
                <Radio value={'female'}>Female</Radio>
              </RadioGroup>
            )}
          />
          <ValidationMessage
            field={errors.gender}
            isTouched={touchedFields.gender || true}
          />

          <AppButton
            type={'submit'}
            color={"primary"}
            isDisabled={!isValid}
            isLoading={isSubmitting}
          >
            Register
          </AppButton>
        </form>


          <Link className='text-blue-700' to={"/login"}>
          Already have a new account?
          </Link>
      </div>
    </section>
  );
}
