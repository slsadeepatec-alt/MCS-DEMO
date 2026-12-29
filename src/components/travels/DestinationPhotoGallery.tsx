'use client';

import { getDestinationGallery } from '@/data/destination-galleries';
import { useCommerce } from '@/components/providers/CommerceProvider';
import { FullScreenPhotoGallery } from '@/components/ui/FullScreenPhotoGallery';

export function DestinationPhotoGallery({
  destinationId,
  destinationName,
  fallbackImage,
}: {
  destinationId: string;
  destinationName: string;
  fallbackImage?: string;
}) {
  const { destinationOverrides } = useCommerce();
  const overrideGallery = destinationOverrides[destinationId]?.gallery;
  const photos =
    overrideGallery && overrideGallery.length > 0
      ? overrideGallery.map((g) => ({
          src: g.src,
          alt: g.caption || destinationName,
          caption: g.caption || destinationName,
          credit: g.credit || 'MCS Ceylon Travels',
        }))
      : getDestinationGallery(destinationId, fallbackImage, destinationName);

  return (
    <div id="photo-gallery" className="scroll-mt-32">
      <FullScreenPhotoGallery
        title={`${destinationName} Photo Gallery`}
        subtitle="Verified open-licence photography. Tap any photo for fullscreen view or swipe left/right on mobile."
        photos={photos}
        theme="travels"
      />
    </div>
  );
}
