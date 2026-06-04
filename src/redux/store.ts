import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
} from "redux-persist";
import createWebStorage from "redux-persist/lib/storage/createWebStorage";
import userReducer  from "../feature/user/userSlice"
import baseApi from "./api/baseApi";


const createNoopStorage = () => ({
  getItem() {
    return Promise.resolve(null);
  },
  setItem() {
    return Promise.resolve();
  },
  removeItem() {
    return Promise.resolve();
  },
});

const storage = typeof window !== "undefined" ? createWebStorage("local") : createNoopStorage();

const persistConfig = {
  key: "root",
  storage,
  blacklist: [baseApi.reducerPath],
};

const rootReducer = combineReducers({
  user: userReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(baseApi.middleware),
  devTools: process.env.NODE_ENV !== "production",
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;







// import { configureStore, combineReducers } from "@reduxjs/toolkit";
// import {
//   persistReducer,
//   persistStore,
//   FLUSH,
//   PAUSE,
//   PERSIST,
//   PURGE,
//   REGISTER,
//   REHYDRATE,
// } from "redux-persist";
// import createWebStorage from "redux-persist/lib/storage/createWebStorage";
// import userReducer, { logout } from "../feature/user/userSlice";
// import baseApi from "./api/baseApi";

// const createNoopStorage = () => ({
//   getItem() {
//     return Promise.resolve(null);
//   },
//   setItem() {
//     return Promise.resolve();
//   },
//   removeItem() {
//     return Promise.resolve();
//   },
// });

// const storage = typeof window !== "undefined" ? createWebStorage("local") : createNoopStorage();

// const persistConfig = {
//   key: "root",
//   storage,
//   blacklist: [baseApi.reducerPath],
// };

// const rootReducer = combineReducers({
//   user: userReducer,
//   [baseApi.reducerPath]: baseApi.reducer,
// });

// const persistedReducer = persistReducer(persistConfig, rootReducer);

// export const store = configureStore({
//   reducer: persistedReducer,
//   middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware({
//       serializableCheck: {
//         ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
//       },
//     }).concat(baseApi.middleware),
//   devTools: process.env.NODE_ENV !== "production",
// });

// export const persistor = persistStore(store);

// // Listen for logout action and reset RTK Query cache
// let previousUserState: any = null;
// let isResetting = false;

// store.subscribe(() => {
//   const state = store.getState();
//   const currentUserState = state.user;

//   // Check if user just logged out (user was logged in, now is null)
//   if (
//     !isResetting &&
//     previousUserState?.user !== null &&
//     currentUserState.user === null &&
//     currentUserState.accessToken === null
//   ) {
//     // Reset RTK Query cache
//     isResetting = true;
//     store.dispatch(baseApi.util.resetApiState());
//     isResetting = false;
//   }

//   previousUserState = currentUserState;
// });

// export type RootState = ReturnType<typeof rootReducer>;
// export type AppDispatch = typeof store.dispatch;