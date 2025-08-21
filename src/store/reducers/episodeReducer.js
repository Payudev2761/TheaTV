import {ACTIONS} from '../actions/Constants';
import {Page} from '../models';

let initialState = {
    episodeArray: [], // Conatins list of series data
    episodeObj: {},
    selectIndex: 0,
    rowItem: {},
    page: new Page(),
    showPageEpisodeLoading: false
};

const {
    UPDATE_EPISODE_DATA,
    EPISODE_DATA_SELECTED,
    PAGE_EPISODE_DATA,
    EPISODE_PAGE_LOADING,
    EPISODE_PAGE_LOADED,
    UPDATE_EPISODE_LIST
} = ACTIONS;

export const episodeState = (state = initialState, action) => {
    const {
        type,
        episodeArray,
        episodeObj,
        selectIndex,
        rowItem,
        page
    } = action;
    switch (type) {
        case UPDATE_EPISODE_DATA:
            return { ...state, episodeObj };
            // return { ...state, episodeArray, episodeObj, page };
        case UPDATE_EPISODE_LIST:
            return { ...state, episodeArray, page };
        case EPISODE_DATA_SELECTED:
            return { ...state, selectIndex, rowItem};
        case PAGE_EPISODE_DATA:
            return {
                ...state,
                episodeArray: (page.pageNumber === 0)? episodeArray : [...state.episodeArray, ...episodeArray],
                page
            };
        case EPISODE_PAGE_LOADING:
            return { ...state, showPageEpisodeLoading: true};
        case EPISODE_PAGE_LOADED:
            return { ...state, showPageEpisodeLoading: false};
        default:
            return state;
    }
};
