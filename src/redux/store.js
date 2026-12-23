
import { configureStore } from '@reduxjs/toolkit';
import seedGeneratorReducer from './wallet/seedGeneratorSlice';
import navigateReducer from './wallet/navigateSlice';
import transactionReducer from './wallet/transactionSlice';

const store = configureStore({
  reducer: {
    seedGenerator: seedGeneratorReducer,
    navigator: navigateReducer,
    transactions: transactionReducer
  },
});

export default store;
