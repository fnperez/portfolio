'use client';

import Image, { ImageProps, StaticImageData } from 'next/image';
import { useTheme } from 'next-themes';

import useMounted from '@/hooks/use-mounted';

type ImageWrapperProps = ImageProps & {
  srcForDarkMode?: string | StaticImageData;
};

const ImageWrapper = ({
  srcForDarkMode,
  src,
  alt,
  ...props
}: ImageWrapperProps) => {
  // Ref :: https://github.com/pacocoursey/next-themes#avoid-hydration-mismatch
  const mounted = useMounted();
  // resolvedTheme turns "system" into the actual light/dark value
  const { resolvedTheme } = useTheme();

  if (!mounted) {
    return null;
  }

  const finalSrc = resolvedTheme === 'dark' ? srcForDarkMode || src : src;

  return <Image src={finalSrc!} alt={alt} {...props} />;
};

export default ImageWrapper;
