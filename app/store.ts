import { proxy, useSnapshot } from "valtio";

interface Store {
  count: number;
  cartCount: number;
  inc: () => void; // You can even put actions inside the proxy
}

export const state = proxy<Store>({
  count: 0,
  cartCount: 0,
  inc: () => {
    state.count++; // Mutate directly!
  },
});
