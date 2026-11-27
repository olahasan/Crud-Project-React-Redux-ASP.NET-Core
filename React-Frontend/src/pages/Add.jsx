import React, { useState } from "react";
import { Button, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { insertPost } from "../store/PostSlice";
import { useNavigate } from "react-router-dom";
import Loading from "../components/Loading";
import WithGuard from "../util/WithGuard";
import { useFormik } from "formik";

import { postSchema } from "./../util/validationSchema.js";

const Add = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // const [title, setTitle] = useState("");
  // const [description, setDescription] = useState("");
  const { loading, error } = useSelector((state) => state.Posts);

  // const formHandler = (e) => {
  //   e.preventDefault();
  //   const id = Math.floor(Math.random() * 500).toString();
  //   dispatch(insertPost({ id, title, description }))
  //     .unwrap()
  //     .then(() => {
  //       console.log("go to home");
  //       navigate("/");
  //     })
  //     .catch((error) => {
  //       console.log("error: " + error);
  //     });
  //   // console.log({ id, title, description });
  // };

  //Formik
  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
    },
    validationSchema: postSchema,
    onSubmit: (values) => {
      // alert(JSON.stringify(values, null, 2));
      console.log(values);
      //const id = Math.floor(Math.random() * 500).toString(); // cuse database auto increment at last
      // dispatch(insertPost({ id, title, description }))

      dispatch(
        insertPost({
          // id,   // cuse database auto increment at last
          title: values.title,
          description: values.description,
        })
      )
        .unwrap()
        .then(() => {
          console.log("go to home");
          navigate("/");
        })
        .catch((error) => {
          console.log("error: " + error);
        });
    },
  });

  return (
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
        {/* {formik.errors.title && formik.touched.title ? (
          <div>{formik.errors.title}</div>
        ) : null} */}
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

        {/* {formik.errors.description && formik.touched.description ? (
          <div>{formik.errors.description}</div>
        ) : null} */}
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
  );
};

export default WithGuard(Add);
