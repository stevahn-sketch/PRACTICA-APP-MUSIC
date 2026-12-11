import React, {Fragment} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {removeSong} from '../../redux/slices/librarySlice';
import{
    LibraryArticle,
    LibraryTitle,
    LibraryInfo,
    LibrarySubTitle,
    LibraryRemoveButton
} from './styles';

const Library = () => {
    const songs = useSelector(state => state.library);

    const dispatch = useDispatch();

    return (
        <Fragment>
            <LibraryTitle>Mi biblioteca</LibraryTitle>

            {songs.length === 0 ? (
                <LibraryInfo>
                    Aun no has agregado canciones a tu biblioteca. Agrega canciones para verlas aquí.
                </LibraryInfo>
            ) : (
                <section>
                    {songs.map((song) => {
                        const {id, titulo, artista, album, duracion} = song;

                        return (
                            <LibraryArticle key = {id}>
                                <LibrarySubTitle>
                                    {titulo}
                                </LibrarySubTitle>

                                <LibraryInfo>
                                    Artista: {artista}
                                </LibraryInfo>

                                <LibraryInfo>
                                    Album: {album || titulo}
                                </LibraryInfo>

                                <LibraryInfo>
                                    Duracion: {duracion}
                                </LibraryInfo>

                                <LibraryRemoveButton
                                    onClick={() => dispatch(removeSong(id))}
                                >
                                    Eliminar
                                </LibraryRemoveButton>
                            </LibraryArticle>
                        );
                    })}
                </section>
            )}
        </Fragment>
    );
};

export default Library;