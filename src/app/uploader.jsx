import { useRef, useState } from "react";

export function ImageUploader() {
  const [image, setImage] = useState(null);
  const fileInputRef = useRef();

  const uploadChange = () => {
    setImage(fileInputRef.current.files[0]);
  };

  const current = new Date().toISOString().split("T")[0];

  const uploadClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="flex gap-2 flex-col">
      <input
        type="date"
        max={current}
        name="birthdate"
        placeholder="--/--/--"
        className="w-104 h-11 mt-5 border-[#CBD5E1] border rounded-md"
      />
      <div
        className="upload-content w-104 h-45 flex justify-center items-center bg-[#7F7F800D] relative"
        onClick={uploadClick}
      >
        <div className="flex">
          <img src="./Upload.png" alt="" className="h-7" />
        </div>
        <p>Add image</p>
        {image && (
          <div className="absolute r-0 t-0 b-0 l-0 h-full w-full">
            <div className="absolute flex end-1 text-red-600 shadow-2xl text-2xl">
              x
            </div>
            <img
              className="h-full w-full"
              src={URL.createObjectURL(image)}
              alt=""
            />
          </div>
        )}
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={uploadChange}
        className="mt-25 hidden"
      />
    </div>
  );
}
