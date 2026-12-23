import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchRecentTransactions,
  getBalanceLamports,
  sendSol,
} from "../../services/solana";
import { HISTORY_LIMIT } from "../../utils/constants";
import { toUserMessage } from "../../utils/errors";
import { validateSendForm } from "../../utils/validation";

const initialState = {
  history: [],
  historyStatus: "idle", // idle | loading | succeeded | failed
  historyError: null,
  historyRequestId: null,
  sendStatus: "idle", // idle | sending | succeeded | failed
  sendError: null,
  lastSignature: null,
};

export const loadHistory = createAsyncThunk(
  "transactions/loadHistory",
  async (address, { rejectWithValue }) => {
    try {
      return await fetchRecentTransactions(address, HISTORY_LIMIT);
    } catch (error) {
      return rejectWithValue(
        toUserMessage(error, "Could not load recent transactions.")
      );
    }
  }
);

// The amount arrives as the string the user typed and is parsed here, so the check that
// protects the money does not depend on the form having run it first.
export const sendSolTransfer = createAsyncThunk(
  "transactions/send",
  async ({ to, amountSol }, { getState, rejectWithValue }) => {
    const sender = getState().seedGenerator.wallets[getState().navigator.wallet];
    if (!sender) return rejectWithValue("No wallet selected.");

    try {
      // A fresh balance, not the one the form showed earlier, decides whether we can send.
      const balance = await getBalanceLamports(sender.publicKey);
      const checked = validateSendForm({
        to,
        amountSol,
        balanceLamports: balance,
        senderAddress: sender.publicKey,
      });
      if (checked.error) return rejectWithValue(checked.error);

      const signature = await sendSol({
        secretKeyHex: sender.privateKey,
        to: to.trim(),
        lamports: checked.lamports,
      });
      return { signature };
    } catch (error) {
      return rejectWithValue(toUserMessage(error, "The transaction failed."));
    }
  },
  {
    // A second click while a transfer is in flight must not send the money twice.
    condition: (_arg, { getState }) =>
      getState().transactions.sendStatus !== "sending",
  }
);

export const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    resetSend: (state) => {
      state.sendStatus = "idle";
      state.sendError = null;
      state.lastSignature = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadHistory.pending, (state, action) => {
        state.historyStatus = "loading";
        state.historyError = null;
        state.historyRequestId = action.meta.requestId;
      })
      .addCase(loadHistory.fulfilled, (state, action) => {
        // Ignore a slow response that was overtaken by a newer request (for example
        // after switching wallets), so one wallet never shows another wallet's history.
        if (state.historyRequestId !== action.meta.requestId) return;
        state.historyStatus = "succeeded";
        state.history = action.payload;
      })
      .addCase(loadHistory.rejected, (state, action) => {
        if (state.historyRequestId !== action.meta.requestId) return;
        state.historyStatus = "failed";
        state.historyError =
          action.payload ?? "Could not load recent transactions.";
      })
      .addCase(sendSolTransfer.pending, (state) => {
        state.sendStatus = "sending";
        state.sendError = null;
        state.lastSignature = null;
      })
      .addCase(sendSolTransfer.fulfilled, (state, action) => {
        state.sendStatus = "succeeded";
        state.lastSignature = action.payload.signature;
      })
      .addCase(sendSolTransfer.rejected, (state, action) => {
        state.sendStatus = "failed";
        state.sendError = action.payload ?? "The transaction failed.";
      });
  },
});

export const { resetSend } = transactionSlice.actions;
export default transactionSlice.reducer;
