import { Image} from '@heroui/react';
import AppButton from './../Shared/AppButton/AppButton';
import { IoSend } from 'react-icons/io5';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { addCommentSchema } from '../../schema/addComment.schema';
import {
  addNewComment,
  createReply,
  updateComment,
} from '../../services/comments.services';
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { useContext, useState } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { CiImageOn } from 'react-icons/ci';
import { MdCancel } from 'react-icons/md';
import { useRef } from 'react';

export default function CommentForm({
  postId,
  onCancel,
  initialData,
  commentId,
  parentCommentId,
  currentQueryKey,
}) {
  // console.log(commentId, parentCommentId, currentQueryKey);

  const { userInfo } = useContext(AuthContext);
  const inputFileRef = useRef();
  const [imagePreview, setImagePreview] = useState(
    initialData?.image || null,
  );

  const {
    handleSubmit,
    register,
    formState: { errors, isValid },
    reset,
  } = useForm({
    defaultValues: {
      content: initialData?.content || '',
    },
    resolver: zodResolver(addCommentSchema),
  });

  const queryClient = useQueryClient();

  // const { mutate: handleUpdateComment, isPending : isPendingUpdate } = useMutation({
  //   mutationFn: submitComment,
  //   onSuccess: function () {
  //     toast.success('Comment updated successfully');
  //     cancelCommentSubmition();
  //     onCancel();

  //     queryClient.invalidateQueries({
  //       queryKey: queryKey,
  //     });
  //   },

  //   onError: function (error) {
  //     console.log(error.response.data.errors);
  //     toast.error(error.response.data.errors);
  //   },
  // });

  function handleClickIcon() {
    inputFileRef.current.click();
  }

  function handleChangeImage() {
    const images = inputFileRef.current.files;
    const image = URL.createObjectURL(images[0]);
    setImagePreview(image);
  }

  function handleRemoveImage() {
    setImagePreview(null);
    inputFileRef.current.value = '';
    URL.revokeObjectURL(imagePreview);
  }

  function cancelCommentSubmition() {
    reset();
    setImagePreview(null);
    if (onCancel) {
      onCancel();
    }
  }

  async function submitComment(data) {
    console.log('click', data);
    const formData = new FormData();
    if (data.content) {
      formData.append('content', data.content);
    }
    if (inputFileRef.current.value) {
      formData.append(
        'image',
        inputFileRef?.current?.files[0],
      );
    }
    // const newComment = await addNewComment(postId, formData);
    // console.log(newComment);

    if (commentId) {
      return await updateComment(
        postId,
        commentId,
        formData,
      );
    } else if (parentCommentId) {
      return await createReply(
        postId,
        parentCommentId,
        formData,
      );
    } else {
      return await addNewComment(postId, formData);
    }
  }
  // console.log(postId, commentId);

  const { mutate, isPending } = useMutation({
    mutationFn: submitComment,
    onSuccess: function () {
      const action = commentId ? 'updated' : 'added';
      const type = parentCommentId ? 'Reply' : 'Comment';

      toast.success(`${type} ${action} successfully`);
      // toast.success(
      //   `${parentCommentId ? "Reply added" :`Comment ${commentId ? 'updated' : 'added'} successfully`}`,
      // );
      cancelCommentSubmition();

      queryClient.invalidateQueries({
        queryKey: currentQueryKey,
      });
      if (commentId && onCancel) {
        onCancel();
      }
    },

    onError: function (error) {
      console.log(error.response.data.errors);
      toast.error(error.response.data.errors);
    },
  });

  return (
    <>
      <div className="flex gap-2 mx-4">
        <Image
          alt={userInfo.name}
          height={40}
          radius="full"
          src={userInfo.photo}
          width={40}
        />
        <div className="w-full rounded-2xl border border-slate-200 bg-[#f0f2f5] px-2.5 py-1.5 focus-within:border-[#c7dafc] focus-within:bg-white">
          <form
            onSubmit={handleSubmit(mutate)}
            className="p-1 gap-x-4 items-start"
          >
            <div className="w-full">
              <textarea
                className=" w-full resize-none bg-transparent py-1.5 text-sm leading-5 outline-none placeholder:text-slate-500 "
                placeholder={`${parentCommentId ? 'Write a reply...' : `Comment as ${userInfo.name}...`}`}
                // type="text"
                // variant="bordered"
                {...register('content')}
              />

              {errors.content && (
                <p className="text-red-600">
                  {errors.content.message}
                </p>
              )}
            </div>

            <div className="flex justify-between">
              <div className="inline-flex cursor-pointer items-center justify-center rounded-full p-2 text-slate-500 transition hover:bg-slate-200 hover:text-emerald-600 text-2xl">
                <CiImageOn onClick={handleClickIcon} />
                <input
                  type="file"
                  hidden
                  accept="image/*"
                  ref={inputFileRef}
                  onChange={handleChangeImage}
                />
              </div>
              <div className="flex justify-between items-center">
                <AppButton
                  onClick={cancelCommentSubmition}
                  className="rounded-full border border-slate-300 bg-white text-xs font-bold text-slate-700 hover:bg-slate-100 me-3"
                  isDisabled={isPending}
                >
                  Cancel
                </AppButton>
                <AppButton
                  type="submit"
                  isLoading={isPending}
                  isDisabled={isPending || !isValid}
                  isIconOnly
                  aria-label="Send"
                  color="primary"
                  variant="faded"
                >
                  <IoSend />
                </AppButton>
              </div>
            </div>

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
                  radius="full"
                  size="sm"
                  className="text-md absolute top-2 right-2 z-10"
                >
                  <MdCancel className="text-4xl" />
                </AppButton>
              </div>
            )}
          </form>
        </div>
      </div>
    </>
  );
}
