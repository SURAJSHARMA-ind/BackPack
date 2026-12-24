
import { configureStore } from '@reduxjs/toolkit';
import seedGeneratorReducer from './wallet/seedGeneratorSlice';
import navigateReducer from './wallet/navigateSlice';
import transactionReducer from './wallet/transactionSlice';
import portfolioReducer from './wallet/portfolioSlice';
import settingsReducer from './wallet/settingsSlice';

const store = configureStore({
  reducer: {
    seedGenerator: seedGeneratorReducer,
    navigator: navigateReducer,
    transactions: transactionReducer,
    portfolio: portfolioReducer,
    settings: settingsReducer
  },
});

export default store;
