import { Dispatch, SetStateAction, useEffect, useState } from "react";

export const useImgPreview = (
  src?: string
): [string, Dispatch<SetStateAction<File | undefined>>, File | undefined] => {
  const [url, setUrl] = useState<string>(src || "");
  const [previewFile, setPreviewFile] = useState<File | undefined>();

  useEffect(() => {
    let objectUrl: string | undefined;

    if (previewFile) {
      // ✅ Tạo URL từ file khi user chọn
      objectUrl = URL.createObjectURL(previewFile);
      setUrl(objectUrl);
    } else {
      // ✅ Không có file thì quay về src mặc định
      setUrl(src || "");
    }

    return () => {
      // ✅ Cleanup URL object để tránh memory leak
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [previewFile, src]);

  return [url, setPreviewFile, previewFile];
};
