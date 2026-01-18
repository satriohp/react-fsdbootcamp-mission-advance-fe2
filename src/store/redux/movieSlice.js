import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getMovies, addMovie, deleteMovie } from '../../services/api';

// Async Actions
export const fetchMoviesAction = createAsyncThunk('movies/fetchAll', async (_, thunkAPI) => {
  try {
    const response = await getMovies();
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data);
  }
});

export const addMovieAction = createAsyncThunk('movies/add', async (movieData, thunkAPI) => {
  try {
    const response = await addMovie(movieData);
    return response.data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data);
  }
});

export const deleteMovieAction = createAsyncThunk('movies/delete', async (id, thunkAPI) => {
  try {
    await deleteMovie(id);
    return id;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.response.data);
  }
});

const movieSlice = createSlice({
  name: 'movies',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMoviesAction.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(addMovieAction.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(deleteMovieAction.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => String(item.id) !== String(action.payload));
      });
  },
});

export default movieSlice.reducer;