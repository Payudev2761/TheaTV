import {ACTIONS} from '../actions/Constants';

let initialState = {
    movieArray: [],
    selectVdo: {},
    captionArray: [],
    selectCap: {type: 'language', value: 'th'}
};

const {
    UPDATE_MOVIE_DATA,
    MOVIE_DATA_SELECTED,
    UPDATE_CAPTION_DATA,
    CAPTION_DATA_SELECTED
} = ACTIONS;

export const movieState = (state = initialState, action) => {
    const {
        type,
        movieArray,
        selectVdo,
        captionArray,
        selectCap
    } = action;
    switch (type) {
        case UPDATE_MOVIE_DATA:
            return { ...state, movieArray, selectVdo };
        case MOVIE_DATA_SELECTED:
            return { ...state, selectVdo };
        case UPDATE_CAPTION_DATA:
            return { ...state, captionArray, selectCap };
        case CAPTION_DATA_SELECTED:
            return { ...state, selectCap };
        default:
            return state;
    }
};
