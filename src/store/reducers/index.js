import { combineReducers } from 'redux';

import { deviceState } from './DeviceReducer';
import { routeState } from './RouteReducer';
import { dashBoardState } from './DashBoardReducer';
import { userState } from './UserReducer';
import { dashState } from './dashReducer';
import { searchState } from './searchReducer';
import { categoriesState } from './categoriesReducer';
import { episodeState } from './episodeReducer';
import { movieState } from './movieReducer';
import { aboutState } from './historiesReducer';
import { teaserState } from './tearserReducer';

// Combines all the reducer for the store and exports to it
const rootReducer = combineReducers({
    deviceState,
    routeState,
    dashBoardState,
    userState,
    dashState,
    searchState,
    categoriesState,
    episodeState,
    movieState,
    aboutState,
    teaserState
});

export default rootReducer;
