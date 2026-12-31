// @reduxjs/toolkit

import {configureStore} from "@reduxjs/toolkit"
import { counterReducer } from "./slices/conterSlice"

export const store = configureStore({
    reducer:{
        counter: counterReducer
    }
})