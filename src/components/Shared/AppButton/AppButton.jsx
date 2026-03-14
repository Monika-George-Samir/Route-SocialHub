import { Button } from '@heroui/react';
import React from 'react';

export default function AppButton({children , isDisabled, isLoading, ...props}) {
    // console.log(children, isDisabled, isLoading);
    
  return (
    <Button
    {...props}
      isDisabled={isDisabled}
      isLoading={isLoading}
    >
      {children}
    </Button>
  );
}
