export const resizeImage = (file: File): Promise<string> => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 600; // Small dimension suitable for mobile inventory and LocalStorage 
        const scaleSize = MAX_WIDTH / img.width;
        
        // Only resize if the image is larger than MAX_WIDTH
        if (scaleSize < 1) {
          canvas.width = MAX_WIDTH;
          canvas.height = img.height * scaleSize;
        } else {
          canvas.width = img.width;
          canvas.height = img.height;
        }
        
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        // Compress as JPEG to save LocalStorage quota
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      };
    };
  });
};
