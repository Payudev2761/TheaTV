import {ACTIONS} from '../actions/Constants';

let initialState = {
    isNetworkConnectivityAvailable: undefined, //Used to check whether internet is connected or not
    tokenInfo: undefined,
    commonInfo: undefined,
};

const {
    NETWORK_STATUS_CHANGED,
    UPDATE_TOKEN_DATA,
    UPDATE_COMMON_DATA
} = ACTIONS;

export const deviceState = (state = initialState, action) => {
    const {
        type,
        isNetworkConnectivityAvailable,
        tokenInfo,
        commonInfo
    } = action;
    switch (type) {
        case NETWORK_STATUS_CHANGED:
            return { ...state, isNetworkConnectivityAvailable };
        case UPDATE_TOKEN_DATA:
            return { ...state, tokenInfo };
        case UPDATE_COMMON_DATA:
            return { ...state, commonInfo };
        default:
            return state;
    }
};
