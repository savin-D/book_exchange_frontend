import { getApiBaseUrl } from './backendUrl';

export const getMaterialImageUrl = (image) => {
  if (!image) return null;
  if (/^https?:\/\//i.test(image)) return image;

  const imagePath = image.startsWith('/') ? image : `/${image}`;
  return `${getApiBaseUrl()}${imagePath}`;
};
