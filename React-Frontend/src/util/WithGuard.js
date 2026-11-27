import React from "react";
import { useSelector } from "react-redux";

const WithGuard = (WrappedComponent) => {
  const Wrapper = (props) => {
    const { isLoggedIn } = useSelector((state) => state.auth);

    return isLoggedIn ? (
      <WrappedComponent {...props} />
    ) : (
      <div>Please Log In First</div>
    );
  };
  return Wrapper;
};

export default WithGuard;
