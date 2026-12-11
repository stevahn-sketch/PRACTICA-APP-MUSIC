import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';

const initialState = {
    results: [],
    loading: false,
    error: null,
}

export const fetchSongs = createAsyncThunk(
    'search/fetchSongs',

    async (artist, {rejectWithValue}) => {
        try {
            const response = await fetch(
                `https://www.theaudiodb.com/api/v1/json/123/searchalbum.php?s=${encodeURIComponent(artist)}`
            );

            if(!response.ok) {
                throw new Error('Error al consulatr la API');
            }

            const data = await response.json();

            return data.album || [];

        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

const searchSlice = createSlice({
    name: 'search',
    initialState,

    reducers: {
        resetResults: (state) => {
            state.results = [];
            state.error = null;
        }
    },


    extraReducers: (builder) => {
        builder
            .addCase(fetchSongs.pending, (state) =>{
                state.loading = true;
                state.error=null;
            })

            .addCase(fetchSongs.fulfilled, (state, action) => {
                state.loading = false;
                state.results = action.payload;
            })

            .addCase(fetchSongs.rejected, (state, action) => {
                state.loading = false;
                state.error = state.payload || action.error.message;
            });
    }
});

export const { resetResults } = searchSlice.actions;
export default searchSlice.reducer;