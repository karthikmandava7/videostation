import { configureStore } from "@reduxjs/toolkit";
import appConfigReducer from './configSlice'

const appStore = configureStore({
    reducer: {
        appConfig: appConfigReducer
    }
});

export default appStore;