import ImageKit from "@imagekit/nodejs";

const imagekit = new ImageKit({
  privateKey: "private_V4mSP1sQwUsZ9UvwPMVvOVOED0A=",
});

async function uploadFile(buffer) {
  const result = await imagekit.files.upload({
    file: buffer.toString("base64"),
    fileName: "image.jpg",
  });

  return result;
}

export default uploadFile;
