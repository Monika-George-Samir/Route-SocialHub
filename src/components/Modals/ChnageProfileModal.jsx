import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Slider,
} from '@heroui/react';
import Cropper from 'react-easy-crop';
import React, { useState } from 'react';
import { getCroppedImg } from '../../utils/canvasUtils';

export default function ChnageProfileModal({
  imageSrc,
  onClose,
  onUpload,
  isUploading
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] =
    useState(null);
    

  if (!imageSrc) return null;


  const handleSaveClick = async () => {
    const croppedFile = await getCroppedImg(imageSrc, croppedAreaPixels);
    // console.log(croppedFile);
    onUpload(croppedFile); 
  };

  return (
    <Modal isOpen={!!imageSrc} onClose={onClose} size="xl">
      <ModalContent>
        <ModalHeader>
          <p>
            Adjust Profile Picture
            <span className="text-sm text-slate-500 block">
              Drag to reposition and use zoom for perfect
              framing.
            </span>
          </p>
        </ModalHeader>
        <ModalBody>
          <div className="relative h-64 w-full rounded-lg overflow-hidden">
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="round"
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={(_, pixels) =>
                setCroppedAreaPixels(pixels)
              }
            />
          </div>

          <div className="py-4">
            <p className="text-xs text-slate-500 font-bold mb-2">
              Zoom 
            </p>
            <Slider
              size="sm"
              step={0.1}
              minValue={1}
              maxValue={3}
              value={zoom}
              onChange={setZoom}
            />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant="flat" onPress={onClose}>
            Cancel
          </Button>
          <Button
            color="primary"
            onPress={handleSaveClick}
            isLoading={isUploading}
          >
            Save Photo
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
