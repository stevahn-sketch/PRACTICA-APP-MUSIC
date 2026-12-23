
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';

import App from './App';
import store from './redux/store';

test('La aplicación de música se renderiza correctamente', () => {

    render(
        <Provider store={store}>
            <App />
        </Provider>
    );

    const appElement = document.querySelector('.App');

    expect(appElement).toBeInTheDocument();
});
