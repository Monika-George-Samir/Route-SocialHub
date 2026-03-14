import { Alert } from '@heroui/react';

export default function Error({message}) {
  return (
    <section className="py-12">
      <div className="flex justify-center items-center w-full max-w-100 ms:max-w-1/2 mx-auto space-y-4">
        <Alert
          color="danger"
          title={message}
        />
      </div>
    </section>
  );
}
