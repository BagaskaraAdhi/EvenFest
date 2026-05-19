import React from "react";
import { useFonts } from "expo-font";
import { fontType } from "./assets/theme";

import Home from "./src/screens/Home";
import Discover from "./src/screens/Discover";
import Bookmark from "./src/screens/Bookmark";
import Profile from "./src/screens/Profile";

export default function App() {
  const [loaded] = useFonts(fontType);

  if (!loaded) {
    return null;
  }

  // return <Home />;
  // return <Discover />;
  // return <Bookmark />;
  return <Profile />;
}
