import React, { useEffect, useState } from "react";
import usePostDetails from "../hooks/use-post-details";
import { useDispatch, useSelector } from "react-redux";
import { cleanRecord, editPost } from "../store/PostSlice";
import { useNavigate } from "react-router-dom";
import WithGuard from "../util/WithGuard";

import Loading from "../components/Loading";
import { Button, Form } from "react-bootstrap";
import { useFormik } from "formik";
import { postSchema } from "../util/validationSchema.js";

const Edit = () => {
  const { loading: dataLoading, error: dataError, record } = usePostDetails();
  const { loading, error } = useSelector((state) => state.Posts);
  // const [title, setTitle] = useState("");
  // const [description, setDescription] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // const formHandler = (e) => {
  //   e.preventDefault();
  //   dispatch(
  //     editPost({ id: record.id, title: title, description: description })
  //   )
  //     .unwrap()
  //     .then(() => navigate("/"))
  //     .catch((error) => {
  //       console.error("Failed to edit post: ", error);
  //       // Optionally show a notification or alert to the user
  //     });
  // };

  const formik = useFormik({
    initialValues: {
      title: record ? record?.title : "",
      description: record ? record?.description : "",
    },
    enableReinitialize: true,
    validationSchema: postSchema,
    onSubmit: (values) => {
      // alert(JSON.stringify(values, null, 2));
      console.log(values);
      dispatch(
        editPost({
          id: record.id,
          title: values.title,
          description: values.description,
        })
      )
        .unwrap()
        .then(() => navigate("/"))
        .catch((error) => {
          console.error("Failed to edit post: ", error);
          // Optionally show a notification or alert to the user
        });
    },
  });

  // console.log(record);

  useEffect(() => {
    if (record) {
      // setTitle(record?.title);
      // setDescription(record?.description);
    }
  }, [record]);

  useEffect(() => {
    // return dispatch({ type: "Posts/cleanRecord" });
    // dispatch(PostSlice.actions.cleanRecord());
    dispatch(cleanRecord());
  }, [dispatch]);

  return (
    <Loading loading={dataLoading} error={dataError}>
      <Form onSubmit={formik.handleSubmit}>
        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            // value={title}
            // onChange={(e) => setTitle(e.target.value)}
            name="title"
            value={formik.values.title}
            onChange={formik.handleChange}
            isValid={formik.touched.title && !formik.errors.title}
            isInvalid={!!formik.errors.title}
          />
          <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
          <Form.Control.Feedback type="invalid">
            {formik.errors.title}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            // value={description}
            // onChange={(e) => setDescription(e.target.value)}
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            isValid={formik.touched.description && !formik.errors.description}
            isInvalid={!!formik.errors.description}
          />
          <Form.Control.Feedback>Looks good!</Form.Control.Feedback>
          <Form.Control.Feedback type="invalid">
            {formik.errors.title}
          </Form.Control.Feedback>
        </Form.Group>

        <Loading loading={loading} error={error}>
          <Button variant="primary" type="submit">
            {/* {loading ? "loading..." : "Submit"} */}Submit
          </Button>
        </Loading>
      </Form>
    </Loading>
  );
};

export default WithGuard(Edit);
