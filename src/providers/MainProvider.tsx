"use client";
import { SessionProvider } from "next-auth/react";
import { ReactNode } from "react";
import { StoreCountersProvider } from "@/contexts/StoreCountersContext";
import { Provider } from "react-redux";
import {store} from "@/redux/store"
// react-redux

export default function MainProvider({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>

    <SessionProvider>
      <StoreCountersProvider>{children}</StoreCountersProvider>
    </SessionProvider>
    </Provider>
  );
}
