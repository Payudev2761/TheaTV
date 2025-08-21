import {ACTIONS} from '../actions/Constants';

let initialState = {
    teaserArray: [],
};

const {
    UPDATE_TEASER_DATA,
} = ACTIONS;

export const teaserState = (state = initialState, action) => {
    const {
        type,
        teaserArray,
    } = action;
    switch (type) {
        case UPDATE_TEASER_DATA:
            return { ...state, teaserArray };
        default:
            return state;
    }
};
