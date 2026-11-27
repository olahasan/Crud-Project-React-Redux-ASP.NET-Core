import usePostDetails from "../hooks/use-post-details";
import { cleanRecord } from "../store/PostSlice";
import Loading from "./../components/Loading";

import React, { useEffect } from "react";
import { useDispatch } from "react-redux";

const Details = () => {
  const dispatch = useDispatch();
  const { loading, error, record } = usePostDetails();

  useEffect(() => {
    // return dispatch({ type: "Posts/cleanRecord" });
    // dispatch(PostSlice.actions.cleanRecord());
    dispatch(cleanRecord());
  }, [dispatch]);

  // console.log(record);
  return (
    <div>
      <Loading loading={loading} error={error}>
        <p>Title: {record?.title}</p>
        <p>Description: {record?.description}</p>
      </Loading>
    </div>
  );
};

export default Details;
