import * as Yup from "yup";

//form validation yup
export const postSchema = Yup.object().shape({
  title: Yup.string()
    .min(2, "Please insert at least 2 character ,Too Short!")
    .max(50, "Please insert maxmum 50 character ,Too Long!")
    .required("Title is Required"),
  description: Yup.string().required(
    "Description is Required, should not be Empty"
  ),
});
