// import {useScreens} from 'react-native-screens'; // For build release
// useScreens();
import React from 'react';
import { Provider } from 'react-redux';
import { RootNavigator , store } from './src/';
const App: () => React$Node = () => {
    return (
        <Provider store={store}>
            <RootNavigator/>
        </Provider>
    );
};

export default App;
