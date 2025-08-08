import axios from "axios";

const upload = async (file) => {
  const data = new FormData();
  data.append("file", file);
  data.append("upload_preset", "freelancer");

  try {
    const res = await axios.post("https://api.cloudinary.com/v1_1/dxsd14fo1/image/upload", data);

    const { url } = res.data;
    console.log("File uploaded successfully:", url);
    return url;
  } catch (err) {
    console.log(err);
  }
};

export default upload;
