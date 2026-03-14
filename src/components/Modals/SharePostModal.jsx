import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Textarea,
} from '@heroui/react';
import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';
import { sharePost } from '../../services/posts.services';
import { toast } from 'react-toastify';
import { useState } from 'react';
import PostCard from '../Posts/PostCard';

export default function SharePostModal({
  postId,
  isOpen,
  onOpenChange,
  activeKey,
}) {
  const queryClient = useQueryClient();
    const [shareContent, setShareContent] = useState('');
    const shareData = {body:shareContent}

  const { mutate, isPending } = useMutation({
    mutationFn: () => sharePost(postId, shareData),
    onSuccess: function (data) {
      toast.success('Shared successfully');
      onOpenChange(false);
      setShareContent("");
      queryClient.invalidateQueries({
        queryKey: activeKey,
      });
    },
  });
  return (
    <>
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Share post
              </ModalHeader>
              <ModalBody>
                <Textarea
                  variant="bordered"
                  placeholder="Say something about this..."
                    value={shareContent}
                    description={`${shareContent.length}/255 characters`}
                  onChange={(e) =>setShareContent(e.target.value)}
                />
                {/* <PostCard/> */}
              </ModalBody>
              <ModalFooter>
                <Button
                  color="danger"
                  variant="light"
                  onPress={onClose}
                >
                  Cancel
                </Button>
                <Button
                  color="primary"
                  onPress={mutate}
                  isLoading={isPending}
                >
                  Share now
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
