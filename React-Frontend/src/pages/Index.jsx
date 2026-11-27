import React, { useCallback, useEffect } from "react";
import PostList from "../components/PostList";
import { useDispatch, useSelector } from "react-redux";

import { deletePost, getPosts } from "../store/PostSlice";
import Loading from "../components/Loading";

const Index = () => {
  const dispatch = useDispatch();
  // const { records, loading, error } = useSelector((state) => state.Posts);
  const { records, loading, error } = useSelector((state) => state.Posts);
  const { isLoggedIn } = useSelector((state) => state.auth);

  // console.log(all);

  useEffect(() => {
    dispatch(getPosts());
  }, [dispatch]);

  const deleteRecord = useCallback(
    (id) => {
      // console.log("Deleting post with ID:", id);
      dispatch(deletePost(id));
    },
    [dispatch]
  );

  return (
    <div>
      <Loading loading={loading} error={error}>
        <PostList
          data={records}
          deleteRecord={deleteRecord}
          isLoggedIn={isLoggedIn}
        />
        {/* <PostList data={records} /> */}
      </Loading>
    </div>
  );
};

export default Index;
