import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPost } from "../store/PostSlice";
import { useParams } from "react-router-dom";

const usePostDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { loading, error, record } = useSelector((state) => state.Posts);

  // console.log("loading", loading);
  // console.log("error", error);
  // console.log("record", record);
  // console.log("id", id);
  useEffect(() => {
    dispatch(getPost(id));
    // console.log(getPost(id));
  }, [dispatch, id]);

  //   console.log("Details");

  return { loading, error, record };
};

export default usePostDetails;
