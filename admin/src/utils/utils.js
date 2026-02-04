export const convertUrlsToFiles = async (imageUrls) => {
  try {
    const files = await Promise.all(
      imageUrls.map(async (url, index) => {
        const response = await fetch(url); // Fetch the image from the URL
        const blob = await response.blob(); // Convert it to a Blob

        // Create a File object with the Blob data
        const file = new File([blob], `p_img${index + 1}.png`, {
          type: blob.type,
          lastModified: Date.now(),
        });

        return file;
      })
    );

    return files; // Return an array of File objects
  } catch (error) {
    console.error("Error converting URLs to Files:", error);
    return [];
  }
};

