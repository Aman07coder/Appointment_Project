import { configureStore } from "@reduxjs/toolkit";
import storage from "redux-persist/lib/storage"; // Local storage
import { persistStore, persistReducer } from "redux-persist";
import { combineReducers } from "redux";

import AuthReducer from "./auth-slice/index.js";
import PayCusReducer from "./Payment/Customer/index.js";
import PayAdvReducer from "./Payment/Advocate/index.js";
import AppCusReducer from "./Appointment/Customer/index.js";
import AppAdvReducer from "./Appointment/Advocate/index.js";

// Persist Config for ONLY the auth slice
const authPersistConfig = {
  key: "auth",
  storage,
};

// Wrap only the auth reducer with persistReducer
const persistedAuthReducer = persistReducer(authPersistConfig, AuthReducer);

// Combine Reducers (Only auth is persisted)
const rootReducer = combineReducers({
  auth: persistedAuthReducer,   // ✅ Persisted
  CusPayment: PayCusReducer,    // ❌ Not Persisted
  AdvPayment: PayAdvReducer,    // ❌ Not Persisted
  AppForCustomer: AppCusReducer,// ❌ Not Persisted
  AppForAdvocate: AppAdvReducer // ❌ Not Persisted
});

// Configure Store
export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // Ignore non-serializable warnings
    }),
});

export const persistor = persistStore(store);

export default store;
