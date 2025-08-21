import http from 'axios';
import AsyncStorage from '@react-native-community/async-storage';
import {host} from '../../app.json'

import store, {VALIDATION_MSG} from '../store';

async function _retrieveData (key) {

    try {
        const value = await AsyncStorage.getItem(key);
        if (value !== null) {
            return value
        } else {
            return null
        }
    } catch (error) {
        // Error retrieving data
        // console.log('Error-_retrieveData-->>>', error)
        return null
    }
};

const _storeData = async (key, array) => {
    try {
        await AsyncStorage.setItem(key, JSON.stringify(array));
        return true;
    } catch (error) {
        // Error saving data
        return false
    }
};

export const invokeStorageService = (key) => {

   return new Promise( async function (success, failed) {

       const results = await _retrieveData(key);
       if (results !== null) {
           success({ status: 200, message: 'OK', results:  JSON.parse(results)});
       }else{
           failed({ status: 404, message: 'Not Found' });
       }

   });
}

export const invokeSetStorageService = (key, array) => {

    return new Promise( async function (success, failed) {

        const callback = await _storeData(key, array);
        if (callback) {
            // console.log('invokeSetStorageService:'+ key +': ', array);
            success({ status: 200, message: 'OK', callback:  callback});
        }else{
            failed({ status: 404, message: 'Error saving data' });
        }

    });
}

export const invokeGetWebService = async (url) => {
    // console.log('---URL--->>>', host + url);
    // let userInfo = await _retrieveData('@:user') || false;
    return new Promise(function (success, failed) {

        if (!store.getState().deviceState.isNetworkConnectivityAvailable) {
            failed({ status: 503, message: VALIDATION_MSG.NO_INTERNET });
        }
        const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';
        const tokenObj = (url === '/users/me') ? {'Authorization': `Bearer ${token}`} : {}
        let headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            ...tokenObj
        };

        // console.log('headers', headers);
        const config = {
            method: 'GET',
            url,
            headers,
        };

        const {
            REQ_FAILED,
        } = VALIDATION_MSG;

        http.create({
            baseURL: host,
            timeout: 5000,
        })(config)
            .then((response) => {
                // console.log('response--->', response);
                const { status, data } = response;
                if (status === 200) {
                    try {
                        return {...data, message: 'OK'};
                    } catch (e) {
                        throw { status, message: REQ_FAILED };
                    }
                }else{
                    throw { status, message: REQ_FAILED };
                }

            }).then((response) => {
            success(response);
        }).catch((err) => {
            // console.log('err--->', err);
            failed(err);
        });
    });
};

export const invokeGetVideoService = async (url) => {
    // const baseUrl = await url.split('8000');
    return new Promise(function (success, failed) {

        if (!store.getState().deviceState.isNetworkConnectivityAvailable) {
            failed({ status: 503, message: VALIDATION_MSG.NO_INTERNET });
        }

        let headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        };

        const config = {
            method: 'GET',
            // url: '' + baseUrl[1],
            // url: url,
            url,
            headers,
        };

        const {
            REQ_FAILED,
        } = VALIDATION_MSG;

        // http.get('url').then((response) => {
        //
        // })
        http.create({
            // baseURL: baseUrl[0] + '8000',
            timeout: 5000,
        })(config)
            .then((response) => {
                const { status, data } = response;
                if (status === 200) {
                    try {
                        return {results: data, message: 'OK'};
                    } catch (e) {
                        throw { status, message: REQ_FAILED };
                    }
                }else{
                    throw { status, message: REQ_FAILED };
                }

            }).then((response) => {
            success(response);
        }).catch((err) => {
            failed(err);
        });
    });
};

export const invokePostWebService = async (url, data) => {
    // let userInfo = await _retrieveData('@:user') || false;
    return new Promise(function (success, failed) {

        if (!store.getState().deviceState.isNetworkConnectivityAvailable) {
            failed({ status: 503, message: VALIDATION_MSG.NO_INTERNET });
        }
        // if (url === '/users/login')  data = userInfo? JSON.parse(userInfo): data;

        let headers = {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        };

        // console.log('headers', headers);
        const config = {
            method: 'POST',
            url,
            headers,
            data: data
        };

        const {
            REQ_FAILED,
        } = VALIDATION_MSG;

        http.create({
            baseURL: host,
            timeout: 5000,
        })(config)
            .then((response) => {

                const { status, data } = response;
                if (status === 200) {
                    try {
                        return {...data, message: 'OK'};
                    } catch (e) {
                        throw { status, message: REQ_FAILED };
                    }
                }else{
                    throw { status, message: REQ_FAILED };
                }


            }).then((response) => {
            success(response);
        }).catch((err) => {
            failed(err);
        });
    });
};
