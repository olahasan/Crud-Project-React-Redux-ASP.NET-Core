import React from "react";

const Loading = ({ loading, error, children }) => {
  // const elementType = children.type.render.displayName;
  // console.log(`Loading ${elementType}`);

  const isValidElement = React.isValidElement(children);
  const elementType = isValidElement
    ? children.type.displayName || children.type.name
    : null;

  const renderHandler = () => {
    if (elementType === "Button") {
      const cloneButton = React.cloneElement(
        children,
        { disabled: true },
        "Loading..."
      );
      return (
        <>
          {loading ? (
            cloneButton
          ) : error ? (
            <>
              {children}
              <p>
                <br />
                {error}
              </p>
            </>
          ) : (
            children
          )}
        </>
      );
    }
    return (
      <>{loading ? " Please wait, Loading..." : error ? error : children}</>
    );
  };

  return renderHandler();
};

export default Loading;
