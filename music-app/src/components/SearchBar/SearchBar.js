import React, {useState} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {fetchSongs} from '../../redux/slices/searchSlice';
import {SearchInput, SearchButton} from './styles';

const SearchBar = () => {
    const [artist, setArtist] = useState('');

    const dispatch = useDispatch();

    const loading = useSelector(
        (state) => state.search.loading
    );

    const handleSubmit = (e) => {
        e.preventDefault();
        if(artist.trim() === '') {
            return;
        }

        dispatch(fetchSongs(artist.trim()));
    }

    return (
        <form onSubmit={handleSubmit}>
            <SearchInput
                type="text"
                placeholder="Escribe el nombre del artista"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
            />

            <SearchButton type="submit" disabled={loading}>
                {loading ? 'Buscando...' : 'Buscar'}
            </SearchButton>

            {loading && <p>Buscando canciones...</p>}
        </form>
    );
};

export default SearchBar;