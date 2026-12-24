import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { createPriceService } from "../../services/priceService";
import { mergeActivity } from "../../services/activityFeed";

const priceService = createPriceService();

const initialState = {
  holdings: [],
  prices: {},
  activity: [],
  status: "idle", // idle | loading | succeeded | failed
  error: null,
  updatedAt: null,
};

export const refreshPrices = createAsyncThunk("portfolio/refreshPrices", async (_arg, { getState }) => {
  const { holdings } = getState().portfolio;
  const symbols = [...new Set(holdings.map((holding) => holding.symbol))];
  const prices = await priceService.getPrices(symbols);
  return { prices, updatedAt: Date.now() };
});

export const portfolioSlice = createSlice({
  name: "portfolio",
  initialState,
  reducers: {
    holdingsLoaded: (state, action) => {
      state.holdings = action.payload.map((holding) => ({
        ...holding,
        units: BigInt(holding.units),
      }));
    },
    activityLoaded: (state, action) => {
      state.activity = mergeActivity(state.activity, action.payload);
    },
    clearPortfolio: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(refreshPrices.pending, (state) => {
        state.status = "loading";
      })
      .addCase(refreshPrices.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.prices = action.payload.prices;
        state.updatedAt = action.payload.updatedAt;
      })
      .addCase(refreshPrices.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { holdingsLoaded, activityLoaded, clearPortfolio } = portfolioSlice.actions;
export default portfolioSlice.reducer;
