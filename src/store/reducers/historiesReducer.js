import {ACTIONS} from '../actions/Constants';

let initialState = {
    historiesArray: [],
    favouriteArray: [],
};

const {
    UPDATE_HIS_DATA,
    UPDATE_FAV_DATA
} = ACTIONS;

export const aboutState = (state = initialState, action) => {
    const {
        type,
        historiesArray,
        favouriteArray
    } = action;
    switch (type) {
        case UPDATE_HIS_DATA:
            return { ...state, historiesArray };
        case UPDATE_FAV_DATA:
            return { ...state, favouriteArray };
        default:
            return state;
    }
};
