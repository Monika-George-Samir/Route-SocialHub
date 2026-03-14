import { Button, Textarea, Image } from '@heroui/react';
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { updatePost } from '../../services/posts.services';
import { toast } from 'react-toastify';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  MAX_CHAR,
  postSchema,
} from '../../schema/post.schema';
import AppButton from '../Shared/AppButton/AppButton';
import { MdCancel } from 'react-icons/md';

export default function UpdatePostForm({
  postId,
  initialData,
  queryKey,
  onSuccess,
}) {
  const queryClient = useQueryClient();
  const inputFileRef = useRef(null);
  const [imagePreview, setImagePreview] = useState(
    initialData?.image || null,
  );
  console.log(initialData, 'hi init');

  const { register, handleSubmit, watch } = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      body: initialData.body,
      // image: initialData.image,
    },
  });
  const watchedContent = watch('body') || "";

  function handleChangeImage() {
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
  const { mutate, isPending } = useMutation({
    mutationFn: async (data) => {
      const formData = new FormData();
      console.log(data);

      formData.append('body', data.body);
      if (inputFileRef.current.files[0]) {
        formData.append(
          'image',
          inputFileRef.current.files[0],
        );
      }
      return await updatePost(postId, formData);
    },
    onSuccess: () => {
      toast.success('Post updated successfully');
      queryClient.invalidateQueries({ queryKey: queryKey });
      onSuccess(); 
    },
    onError:  (error) => {
      toast.error("updated failed", error.response.data.message)
    }
  });

  return (
    <form
      onSubmit={handleSubmit(mutate)}
      className="w-full space-y-3 p-3"
    >
      <Textarea
        {...register('body')}
        autoFocus
        variant="bordered"
      />

      {imagePreview && (
        <div className="relative w-fit mt-2">
          <Image
          src={imagePreview}
          className="max-h-40 rounded-lg"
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

      <input
        type="file"
        ref={inputFileRef}
        hidden
        onChange={handleChangeImage}
      />

      {watchedContent.length > 420 && (
        <div className="text-right text-sm text-gray-500 mt-1">
          {watchedContent?.length || 0}/{MAX_CHAR}
        </div>
      )}
      <div className="flex justify-between items-center">
        <Button
          size="sm"
          variant="flat"
          onPress={() => inputFileRef.current?.click()}
        >
          Change Photo
        </Button>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="light"
            onPress={onSuccess}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            color="primary"
            type="submit"
            isLoading={isPending}
          >
            Save
          </Button>
        </div>
      </div>
    </form>
  );
}
