import { API_PATHS } from "./apiPaths";
import axiosInstance from "./axiosInstance";


const uploadImage = async (imageFile) => {
    const formData = new FormData();

    // Append image file to form data
    formData.append('image', imageFile);

    try {
        const response = await axiosInstance.post(API_PATHS.IMAGE.UPLOAD_IMAGE, formData, {
            headers: {
                "Content-Type": "multipart/form-data", // Set header for file upload
            },
        });
        return response.data; // Return the response data
    } catch (error) {
        console.error("Error uploading the image:", error);
        throw error; // Re-throw the error
    }
};

export default uploadImage;
// This code defines a function to upload an image file using Axios. 
// It creates a FormData object, appends the image file, and sends a POST request to the specified API endpoint.
// If the upload is successful, it returns the response data; otherwise, it logs and re-throws the error.