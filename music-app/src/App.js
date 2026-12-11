
import './App.css';

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';

import Header from './components/Header/Header';
import SearchResults from './components/SearchResults/SearchResults';
import SongDetails from './components/SongDetails/SongDetails';
import Library from './components/Library/Library';
import SearchBar from './components/SearchBar/SearchBar';

import { ThemeProvider } from 'styled-components';
import Theme from './theme/index';
import GlobalStyle from './theme/GlobalStyles';

function AppContent() {

    const library = useSelector(state => state.library);

    useEffect(() => {
        console.log('La app se ha cargado correctamente.');
    }, []);

    useEffect(() => {
        console.log('La biblioteca ha sido actualizada');
    }, [library]);

    return (
        <ThemeProvider theme={Theme}>
            <GlobalStyle />

            <div className="App">

                <Header />

                <Routes>

                    <Route
                        path="/"
                        element={
                            <>
                                <SearchBar />
                                <SearchResults />
                            </>
                        }
                    />

                    <Route
                        path="/song/:id"
                        element={<SongDetails />}
                    />

                    <Route
                        path="/library"
                        element={<Library />}
                    />

                </Routes>

            </div>
        </ThemeProvider>
    );
}

function App() {

    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;