import {ACTIONS} from '../actions/Constants';
import {Page} from '../models/pageModel';
let initialState = {
    bannerArray: [],
    hitArray: [],
    seriesArray: [],
    page: new Page()
};

const {
    UPDATE_BANNER_DATA,
    UPDATE_HITS_DATA,
    UPDATE_SERIES_DATA
} = ACTIONS;

export const dashState = (state = initialState, action) => {
    const {
        type,
        bannerArray,
        hitArray,
        seriesArray,
        page
    } = action;
    switch (type) {
        case UPDATE_BANNER_DATA:
            return { ...state, bannerArray };
        case UPDATE_HITS_DATA:
            return { ...state, hitArray };
        case UPDATE_SERIES_DATA:
            return {
                ...state,
                seriesArray: (page.pageNumber === 0)? seriesArray : [...state.seriesArray, ...seriesArray],
                page
            };
        default:
            return state;
    }
};
