import axios from "axios";

// Base API instance
const API = axios.create({
  baseURL: "https://demoapi.fuvii.com",
  withCredentials: false,
  headers: {
    "Access-Control-Allow-Origin": "*",
    "Content-Type": "application/json",
  },
});

// Get presigned S3 upload URL from your backend
export const getS3UploadUrl = async (ext: string): Promise<{ url: string; fileName: string }> => {
  const { data } = await API.get("/s3/presignedurl", {
    params: { ext },
  });
  return data;
};

// Upload file to S3 and return the public URL
export const uploadFileToS3 = async (
  s3Url: string,
  filename: string,
  file: File | null
): Promise<string> => {
  if (!file) return "";

  await axios.put(s3Url, file, {
    headers: {
      "Content-Type": file.type,
    },
  });

  // Make sure this matches your CloudFront URL pattern
  return `https://d17ah0ewcdkzjx.cloudfront.net/fuvii-input-video/${filename}`;
};
