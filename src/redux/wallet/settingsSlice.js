import { createSlice } from "@reduxjs/toolkit";
import { DEFAULT_SETTINGS, loadSettings, resetSettings, updateSetting } from "../../services/settings";

export const settingsSlice = createSlice({
  name: "settings",
  initialState: loadSettings(),
  reducers: {
    setSetting: (state, action) => {
      const { name, value } = action.payload;
      updateSetting(name, value);
      state[name] = value;
    },
    resetAllSettings: () => {
      resetSettings();
      return { ...DEFAULT_SETTINGS };
    },
  },
});

export const { setSetting, resetAllSettings } = settingsSlice.actions;
export default settingsSlice.reducer;
