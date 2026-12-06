import { configureStore } from "@reduxjs/toolkit";
import appConfigReducer from './configSlice';
import searchReducer from './searchSlice';

const appStore = configureStore({
    reducer: {
        appConfig: appConfigReducer,
        searchData: searchReducer
    }
});

export default appStore;