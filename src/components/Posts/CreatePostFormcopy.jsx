import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Divider,
  Image,
  Select,
  SelectItem,
  Textarea,
} from '@heroui/react';
import { useContext, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
// import { MdOutlinePublic } from 'react-icons/md';
// import { LuUsers } from 'react-icons/lu';
// import { IoLockClosedOutline } from 'react-icons/io5';
import { useForm } from 'react-hook-form';
import { GoFileMedia } from 'react-icons/go';
import { zodResolver } from '@hookform/resolvers/zod';
import AppButton from '../Shared/AppButton/AppButton';
import { RiTelegram2Fill } from 'react-icons/ri';
import { MdCancel } from 'react-icons/md';
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { createPost, updatePost } from '../../services/posts.services';
import { toast } from 'react-toastify';
import {
  MAX_CHAR,
  postSchema,
} from '../../schema/post.schema';

export default function CreatePostForm({
  queryKey,
  postId,
  initialData,
  onSuccess,
}) {
  //   const sharingOptions = [
  //     {
  //       key: 'public',
  //       label: 'Public',
  //       icon: <MdOutlinePublic />,
  //     },
  //     {
  //       key: 'followers',
  //       label: 'Followers',
  //       icon: <LuUsers />,
  //     },
  //     {
  //       key: 'only-me',
  //       label: 'Only me',
  //       icon: <IoLockClosedOutline />,
  //     },
  //   ];
  const { userInfo } = useContext(AuthContext);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid, isSubmitting },
    watch,
    reset,
  } = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      body: initialData?.body,
      // image: null,
    },
  });

  const querClient = useQueryClient();
  const watchedContent = watch('body');
  const [imagePreview, setImagePreview] = useState(
    initialData?.image || null,
  );

  const inputFileRef = useRef();
  console.log(inputFileRef);

  function handleClickIcon() {
    // console.log("clicked");
    // document.querySelector("input").click()
    inputFileRef.current.click();
  }

  function handleChangeImage() {
    console.log('changed', inputFileRef.current.files);
    const images = inputFileRef.current.files;
    const image = URL.createObjectURL(images[0]);
    setImagePreview(image);
  }

  function handleRemoveImage() {
    console.log('removed');
    setImagePreview(null);
    inputFileRef.current.value = '';
    URL.revokeObjectURL(imagePreview);
  }

  function cancelPostSubmition() {
{   postId&& onSuccess();
}    reset();
    setImagePreview(null);

  }

  async function submitPost(data) {
    console.log('submit', data);

    const formData = new FormData();
    if (data.body) {
      formData.append('body', data.body);
    }
    if (inputFileRef.current.value) {
      formData.append(
        'image',
        inputFileRef.current.files[0],
      );
    }

    // const res = await createPost(formData);
    // console.log(res);
    if (postId) {
      return await updatePost(postId, formData);
    } else {
      return await createPost(formData);
    }
  }

  const { mutate, isPending } = useMutation({
    mutationFn: submitPost,
    onSuccess: function () {
      toast.success(
        postId
          ? 'Post updated successfully'
          : 'Post added successfully',
      );
      querClient.invalidateQueries({ queryKey: queryKey });
      {postId && onSuccess();}
      reset()
    },

    onError: function (error) {
      console.log(error);
      toast(
        'Something went wrong',
        error.response
          ? error.response.data.errors
          : response.message,
      );
    },
  });

  const formContent = (
    <form
      onSubmit={handleSubmit(mutate)}
      className="space-y-4"
    >
      <CardBody>
        {/* Textarea */}
        <Textarea
          autoFocus
          className="max-w-100"
          maxLength={MAX_CHAR}
          placeholder={
            !postId ? "What's on your mind," : ''
          }
          maxRows={4}
          {...register('body')}
          isInvalid={!!errors.body}
          errorMessage={errors.body?.message}
        />

        {/* Upload Photo  */}
        {imagePreview && (
          <div className="relative w-fit mt-2">
            <Image
              alt="Preview"
              src={imagePreview}
              className="rounded-lg w-full max-h-60 object-cover"
            />

            <AppButton
              onClick={handleRemoveImage}
              isIconOnly
              // color=""
              radius="full"
              size="sm"
              className="text-md absolute top-2 right-2 z-10"
            >
              <MdCancel className="text-4xl" />
            </AppButton>
          </div>
        )}
      </CardBody>
      <Divider />
      <CardFooter className="flex justify-between">
        {/* <div className="mt-3 flex justify-between"> */}
        {/* Upload pthoto Input */}
        <AppButton
          onClick={handleClickIcon}
          className="cursor-pointer"
        >
          <>
            <GoFileMedia className="text-green-700" />
            <span className="hidden sm:inline">
              Photo/Video
            </span>
            <input
              type="file"
              accept="image/*"
              hidden
              ref={inputFileRef}
              onChange={handleChangeImage}
            />
          </>
        </AppButton>

        <div className="flex items-center gap-3">
          {watchedContent?.length > 420 && (
            <div className="text-right text-sm text-gray-500 mt-1">
              {watchedContent?.length || 0}/{MAX_CHAR}
            </div>
          )}
          <AppButton
            onClick={cancelPostSubmition}
            className="bg-transparent hover:bg-slate-100"
            isLoading={isSubmitting}
          >
            Cancel
          </AppButton>
          <AppButton
            color="primary"
            type="submit"
            isDisabled={isPending || !isValid}
            isLoading={isPending}
          >
            Post <RiTelegram2Fill />
          </AppButton>
        </div>
        {/* </div> */}
      </CardFooter>
    </form>
  );
  if (postId) {
    return formContent;
  }
  return (
    <Card
      className={
        'w-full max-w-100 md:max-w-1/2 mx-auto mt-6'
      }
    >
      <CardHeader className="flex gap-3">
        <Image
          alt={userInfo?.name}
          height={40}
          radius="full"
          src={userInfo?.photo}
          width={40}
        />
        <div className="flex flex-col">
          <p className="text-lg font-bold capitalize">
            {userInfo?.name}
          </p>

          {/* <Select
            className="max-w-xs"
            radius="full"
            size="sm"
            selectedKeys={sharingOptions[0].label}
            
          >
            {sharingOptions.map((option) => (
              <SelectItem
                key={option.key}
                textValue={option.label}
              >
                <div className="flex items-center gap-2">
                  {option.icon}
                  <span>{option.label}</span>
                </div>
              </SelectItem>
            ))}
          </Select> */}
        </div>
      </CardHeader>
      <Divider />

      {formContent}
    </Card>
  );
}
