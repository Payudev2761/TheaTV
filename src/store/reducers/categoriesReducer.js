import {ACTIONS} from '../actions/Constants';
import {Page} from '../models/pageModel';
let initialState = {
    koreaArray: [],
    chinaArray: [],
    japanArray: [],
    engArray: [],
    thaiArray: [],
    koreaPage: new Page(),
    chinaPage: new Page(),
    japanPage: new Page(),
    engPage: new Page(),
    thaiPage: new Page(),
};

const {
    UPDATE_KOREA_DATA,
    UPDATE_CHINA_DATA,
    UPDATE_JAPAN_DATA,
    UPDATE_ENG_DATA,
    UPDATE_THAI_DATA
} = ACTIONS;

export const categoriesState = (state = initialState, action) => {
    const {
        type,
        koreaArray,
        chinaArray,
        japanArray,
        engArray,
        thaiArray,
        koreaPage,
        chinaPage,
        japanPage,
        engPage,
        thaiPage,

    } = action;
    switch (type) {
        case UPDATE_KOREA_DATA:
            return {
                ...state,
                koreaArray: (koreaPage.pageNumber === 0)? koreaArray : [...state.koreaArray, ...koreaArray],
                koreaPage
            };
        case UPDATE_CHINA_DATA:
            return {
                ...state,
                chinaArray: (chinaPage.pageNumber === 0)? chinaArray : [...state.chinaArray, ...chinaArray],
                chinaPage
            };
        case UPDATE_JAPAN_DATA:
            return {
                ...state,
                japanArray: (japanPage.pageNumber === 0)? japanArray : [...state.japanArray, ...japanArray],
                japanPage
            };
        case UPDATE_ENG_DATA:
            return {
                ...state,
                engArray: (engPage.pageNumber === 0)? engArray : [...state.engArray, ...engArray],
                engPage
            };
        case UPDATE_THAI_DATA:
            return {
                ...state,
                thaiArray: (thaiPage.pageNumber === 0)? thaiArray : [...state.thaiArray, ...thaiArray],
                thaiPage
            };
        default:
            return state;
    }
};
