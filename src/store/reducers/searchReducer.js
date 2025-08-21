import {ACTIONS} from '../actions/Constants';
import {Page} from '../models/pageModel';
let initialState = {
    searchArray: [],
    page: new Page()
};

const {
    UPDATE_SEARCH_DATA,
    CLEAR_SEARCH_DATA
} = ACTIONS;

export const searchState = (state = initialState, action) => {
    const {
        type,
        searchArray,
        page
    } = action;
    switch (type) {
        case CLEAR_SEARCH_DATA:
            return { ...state, searchArray, page };
        case UPDATE_SEARCH_DATA:
            return {
                ...state,
                searchArray: (page.pageNumber === 0)? searchArray : [...state.searchArray, ...searchArray],
                page
            };
        default:
            return state;
    }
};
