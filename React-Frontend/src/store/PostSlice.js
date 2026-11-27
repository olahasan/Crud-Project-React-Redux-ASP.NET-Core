import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const getPosts = createAsyncThunk(
  "Posts/getPosts",
  async (_, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      //const response = await axios.get("http://localhost:5000/posts");
      const response = await axios.get(
        "https://localhost:7032/api/PostAPI/AllPosts"
      );
      console.log(response);
      return response.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const getPost = createAsyncThunk(
  "Posts/getPost",
  async (id, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      //const response = await axios.get(`http://localhost:5000/posts/${id}`);
      const response = await axios.get(
        `https://localhost:7032/api/PostAPI/GetPostById/${id}`
      );
      // console.log(response.data);
      return response.data;
      // return id;
    } catch (err) {
      // console.log(id);
      //console.log(err);
      return rejectWithValue(err.message);
    }
  }
);

export const deletePost = createAsyncThunk(
  "Posts/deletePost",
  async (id, thunkAPI) => {
    const { rejectWithValue } = thunkAPI;
    try {
      //const response = await axios.delete(`http://localhost:5000/posts/${id}`);     // code off Json-Server
      const response = await axios.delete(
        `https://localhost:7032/api/PostAPI/Delete/${id}`
      ); // code off Web API

      // console.log(response.data);
      //return response.data.id;
      return id;
    } catch (err) {
      console.log(id);
      return rejectWithValue(err.message);
    }
  }
);

export const insertPost = createAsyncThunk(
  "Posts/insertPost",
  async (postData, thunkAPI) => {
    const { rejectWithValue, getState } = thunkAPI;
    const { auth } = getState();
    // console.log(getState().auth.id);
    postData.userId = String(auth.id); // cuse database auto increment at last
    try {
      //const response = await axios.post("http://localhost:5000/posts",postData);
      const response = await axios.post(
        "https://localhost:7032/api/PostAPI/AddNewPost",
        postData
      );
      // console.log(response);
      // console.log(response.data);
      // console.log(postData);
      return response.data;
      // return postData;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const editPost = createAsyncThunk(
  "Posts/editPost",
  async (patchData, thunkAPI) => {
    console.log(patchData);
    const { rejectWithValue, getState } = thunkAPI;
    const { auth } = getState();
    patchData.userId = String(auth.id);
    try {
      //const response = await axios.patch(`http://localhost:5000/posts/${patchData.id}`,patchData);
      const response = await axios.put(
        `https://localhost:7032/api/PostAPI/update/${patchData.id}`,
        patchData
      );

      // console.log(response);
      // console.log(response.data);
      // console.log(postData);
      return response.data;
      // return postData;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const initialState = {
  records: [],
  loading: false,
  error: null,
  record: {},
};

export const PostSlice = createSlice({
  name: "Posts",
  initialState,
  reducers: {
    cleanRecord: (state) => {
      state.record = {};
    },
  },
  extraReducers: {
    //get posts
    [getPosts.pending]: (state, action) => {
      state.loading = true;
      state.error = false;
      //   console.log(action);
    },
    [getPosts.fulfilled]: (state, action) => {
      state.loading = false;
      state.records = action.payload;
      state.error = null;
      // console.log(action.payload);
      // console.log(state);
    },
    [getPosts.rejected]: (state, action) => {
      //   console.log(action);
      state.loading = false;
      state.error = action.payload;
    },

    //getPost post
    [getPost.pending]: (state, action) => {
      state.loading = true;
      state.error = false;
      // state.record = {};
    },
    [getPost.fulfilled]: (state, action) => {
      state.loading = false;
      state.record = action.payload;
      // console.log(action);
      // console.log(action.payload);
    },
    [getPost.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    //delete posts
    [deletePost.pending]: (state, action) => {
      state.loading = true;
      state.error = false;
      //   console.log(action);
    },
    [deletePost.fulfilled]: (state, action) => {
      state.loading = false;
      state.records = state.records.filter(
        // should make a refresh to tha page by myself to show the new result
        //  reverse to payload methoad
        // (ele) => ele.id !== action.meta.args
        (ele) => ele.id !== action.payload
      );
      state.error = null;
      // console.log(action);
      console.log(action.payload);
      // console.log(state);
    },
    [deletePost.rejected]: (state, action) => {
      //   console.log(action);
      state.loading = false;
      state.error = action.payload;
      console.error("Delete failed: ", action.payload); // Log the error
    },
    //insert post
    [insertPost.pending]: (state, action) => {
      state.loading = true;
      state.error = false;
    },
    [insertPost.fulfilled]: (state, action) => {
      state.loading = false;
      state.records.push(action.payload);
      // console.log(action.payload);
    },
    [insertPost.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    //edit Post
    [editPost.pending]: (state, action) => {
      state.loading = true;
      state.error = false;
    },
    [editPost.fulfilled]: (state, action) => {
      state.loading = false;
      state.record = action.payload;
      // console.log(action.payload);
    },
    [editPost.rejected]: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { cleanRecord } = PostSlice.actions;
export default PostSlice.reducer;
