import { configureStore } from "@reduxjs/toolkit";
import appConfigReducer from './configSlice';
import searchReducer from './searchSlice';
import liveChatReducer from "./liveChatSlice";

const appStore = configureStore({
    reducer: {
        appConfig: appConfigReducer,
        searchData: searchReducer,
        liveChat: liveChatReducer
    }
});

export default appStore;