import React from "react";
import { cartStore } from "../stores/CartStore";

export const CartContext = React.createContext(cartStore);
