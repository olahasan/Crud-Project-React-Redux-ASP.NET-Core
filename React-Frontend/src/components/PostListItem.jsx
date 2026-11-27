import React from "react";
import { Button, ButtonGroup } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";

const PostListItem = ({ data, deleteRecord, isLoggedIn }) => {
  const navigate = useNavigate();

  const deleteHandler = (ele) => {
    if (
      window.confirm(`Are you sure you want to delete the item 
      with this title "${ele.title}"`)
    ) {
      // console.log(deleteRecord(ele.id));
      // deletePost(ele.id);
      deleteRecord(ele.id);
    }
  };

  const allPosts = data.map((ele, Idx) => (
    <tr key={ele.id}>
      <td>{`# ${++Idx}`}</td>
      <td>
        <Link to={`post/${ele.id}`}>{ele.title}</Link>
      </td>
      <td>
        <ButtonGroup aria-label="Basic example">
          <Button
            variant="success"
            onClick={() => navigate(`post/${ele.id}/edit`)}
          >
            Edit
          </Button>
          <Button
            variant="danger"
            onClick={() => deleteHandler(ele)}
            disabled={!isLoggedIn}
          >
            Delete
          </Button>
        </ButtonGroup>
      </td>
    </tr>
  ));

  // console.log(allPosts);
  // console.log(data);
  return <>{allPosts}</>;
};

export default PostListItem;
