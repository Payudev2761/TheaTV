import {ACTIONS} from '../actions/Constants';

let initialState = {
    router: undefined,
};

const {
    ROUTER_ACTIVE
} = ACTIONS;

export const routeState = (state = initialState, action) => {
    const {
        type,
        router,
    } = action;
    switch (type) {
        case ROUTER_ACTIVE:
            return { ...state, router};
        default:
            return state;
    }
};
