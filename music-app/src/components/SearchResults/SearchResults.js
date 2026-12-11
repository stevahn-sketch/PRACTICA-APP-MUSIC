import React, {Fragment} from 'react';
import {useDispatch, useSelector} from 'react-redux';
import {addSong} from '../../redux/slices/librarySlice';
import{
    SearchSection,
    SearchTitle,
    SearchArticle,
    SearchSubTitle,
    SearchInfo,
    SearchButton,
    SearchLink,
    SearchError,
    SearchLoading
} from './styles';

const SearchResults = ({retryFetch}) => {

    const dispatch = useDispatch();

    const albums = useSelector(state => state.search.results);
    const loading = useSelector(state => state.search.loading);
    const error = useSelector(state => state.search.error);

    const library = useSelector (state => state.library);

    if(loading) {
        return <SearchLoading>Cargando...</SearchLoading>;
    }

    if(error) {
        return (
            <div>
                <SearchLoading>Ocurrio un error: {error}</SearchLoading>
                <SearchError>Intenta realizar la busqueda nuevamente.</SearchError>

                <SearchButton onClick={retryFetch}>
                    Reintentar
                </SearchButton>
            </div>
        );
    }

    if (!albums || albums.length === 0) {
        return <SearchInfo>No se encontraron álbumes.</SearchInfo>;
    }

    return (
        <Fragment>
            <SearchTitle>
                Resultados de la busqueda
            </SearchTitle>

            <SearchSection>
                {albums.map((album) => {
                    const song = {
                        id: album.idAlbum,
                        titulo: album.strAlbum,
                        artista: album.strArtist,
                        album: album.strAlbum,
                        duracion: 'no disponible',
                    };

                    const isAdded = library.some(
                        item => item.id === song.id
                    );

                    return (
                        <SearchArticle key={album.idAlbum}>
                            <SearchSubTitle>
                                {album.strAlbum}
                            </SearchSubTitle>

                            <SearchInfo>
                                Artista: {album.strArtist}
                            </SearchInfo>

                            <SearchInfo>
                                Año: {album.intYearReleased || 'no disponible'}
                            </SearchInfo>

                            <SearchButton
                                isAdded={isAdded}
                                onClick={() => dispatch(addSong(song))}
                                disabled={isAdded}
                            >
                                {isAdded ? 'Agregada' : 'Agregar a la biblioteca'}
                            </SearchButton>

                            <SearchLink to={`/song/${album.idAlbum}`}>
                                Ver detalles
                            </SearchLink>
                        </SearchArticle>
                    )
                })}
            </SearchSection>
        </Fragment>
    );
};

export default SearchResults;