/**
 * Optimizes Cloudinary URLs by adding auto-format, auto-quality, and specific dimensions.
 * @param {string} url - The original Cloudinary URL
 * @param {object} options - Optimization options (width, height, crop)
 * @returns {string} - Optimized URL
 */
export const optimizeImage = (url, options = {}) => {
  if (!url || !url.includes('cloudinary.com')) return url;

  const { width = 800, height, crop = 'limit' } = options;

  // Cloudinary URLs usually look like: https://res.cloudinary.com/[cloud_name]/image/upload/v12345678/folder/image.jpg
  // We want to insert transformations after '/upload/'
  
  const parts = url.split('/upload/');
  if (parts.length !== 2) return url;

  let transformations = `q_auto,f_auto,w_${width}`;
  if (height) transformations += `,h_${height}`;
  if (crop) transformations += `,c_${crop}`;

  return `${parts[0]}/upload/${transformations}/${parts[1]}`;
};
