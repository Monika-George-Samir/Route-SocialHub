import { Input, Link } from '@heroui/react';
import { useForm } from 'react-hook-form';
import { GoKey } from 'react-icons/go';
import ValidationMessage from '../../components/Shared/ValidationMessage/ValidationMessage';
import AppButton from '../../components/Shared/AppButton/AppButton';
import { zodResolver } from '@hookform/resolvers/zod';
import { changePasswordSchema } from '../../schema/changePassword.schema';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { changePassword } from '../../services/auth.services';

export default function ChangePassword() {
  const {
    handleSubmit,
    register,
    formState: {
      errors,
      touchedFields,
      isValid,
    },
    reset
  } = useForm({
    defaultValues: {
      password: '',
      newPassword: '',
    },
     mode: 'onChange',

     resolver:zodResolver(changePasswordSchema),
  });


 async function submitChangePassword(data) {
    console.log("submit", data);

    return await changePassword(data)
  }

  const {mutate, isPending} = useMutation({
    mutationFn:submitChangePassword,
    onSuccess: function (data) {
        toast.success("Password changed successfully");
        reset();
    },
    onError: function (error) {
        toast.error(error?.response?.data.message)
    }
  })
  return (
    <section className="mx-auto max-w-170 mt-6 rounded-2xl space-y-4 border border-slate-200  bg-white p-6 md:p-10 ">
      {/* <div className="max-w-100 md:max-w-1/3 lg:max-w-1/2 mx-auto  "> */}
        <div className='flex gap-3 items-center mb-6'>
          <span className="inline-flex w-10 h-10 items-center justify-center rounded-full bg-[#e7f3ff] text-[#1877f2]">
            <GoKey />
          </span>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              Change Password
            </h1>
            <p className="text-sm text-slate-500">
              Keep your account secure by using a strong
              password.
            </p>
          </div>
        </div>


        <form
          onSubmit={handleSubmit(mutate)}
          className=" rounded-2xl flex flex-col gap-4 w-full"
        >
          <Input
            label="Current password"
            type="password"
            variant="bordered"
            {...register('password')}
          />

          <ValidationMessage
            field={errors.password}
            isTouched={touchedFields.password}
          />

          <Input
            label="New password"
            type="password"
            variant="bordered"
            {...register('newPassword')}
          />

          <ValidationMessage
            field={errors.newPassword}
            isTouched={touchedFields.newPassword}
          />
          {/* <Input
            label="Confirm new password"
            type="password"
            variant="bordered"
          /> */}

   

          <AppButton
            type={'submit'}
            color={'primary'}
            isDisabled={!isValid || isPending}
            isLoading={isPending}
          >
            Update password
          </AppButton>
        </form>
      {/* </div> */}
    </section>
  );
}
