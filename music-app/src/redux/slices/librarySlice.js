import { createSlice } from "@reduxjs/toolkit";

const initialState = []

const songSlice = createSlice({
    name: "songs",
    initialState,

    reducers: {

        addSong: (state, action) => {
            const exist = state.some(
                (song)=> song.id === action.payload.id
            )
            if(!exist) {
                state.push(action.payload);
            }
        },

        removeSong: (state, action) => {
            return state.filter(
                (song) => song.id !== action.payload
            );
        }
    }
});

export const { addSong, removeSong } = songSlice.actions;
export default songSlice.reducer;