import {configureStore} from '@reduxjs/toolkit';

import {dummyDataApi} from '../apis/dummyDataApi';

const store = configureStore({
    reducer: {
        [dummyDataApi.reducerPath]: dummyDataApi.reducer
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(dummyDataApi.middleware)
});
export default store;
