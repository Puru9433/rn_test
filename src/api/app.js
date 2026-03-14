import APIClient from './instance';

const END_POINTS = {
  GET_IMAGES: 'getdata.php',
  POST_IMAGES: 'savedata.php'
};

export const getImagesData = params => {
  const formData = new FormData();

  Object.keys(params).forEach(key => {
    formData.append(key, params[key]);
  });

  return APIClient.post(END_POINTS.GET_IMAGES, formData)
    .then(res => res.data);
};

export const uploadImagesData = (params) => {
  const formData = new FormData();

  Object.keys(params).forEach(key => {
    if (key === "user_image") {
      formData.append(key, {
        uri: params[key],
        name: "upload.jpg",
        type: "image/jpeg",
      });
    } else {
      formData.append(key, params[key]);
    }
  });

  console.log('FORMDATA', formData)
  return APIClient.post(END_POINTS.POST_IMAGES, formData)
    .then(res => res.data);
};
