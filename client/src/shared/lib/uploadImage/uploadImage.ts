import { useUploadImageMutation } from '../../../entities/nft/model';

export const useUploadImage = () => {
  const [uploadFile] = useUploadImageMutation();
  const saveImgToDb = async (file: File, name: string) => {
    if (!file) return;
    const formdata = new FormData();

    formdata.append('image', file);
    formdata.append('name', name);

    return await uploadFile(formdata).unwrap();
  };
  return { saveImgToDb };
};
