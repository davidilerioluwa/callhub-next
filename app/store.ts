import { proxy, useSnapshot } from "valtio";

interface Store {
  count: number;
  cartCount: number;
  showSideBar: boolean;
  inc: () => void; // You can even put actions inside the proxy
}

export const state = proxy<Store>({
  count: 0,
  cartCount: 0,
  showSideBar: false,
  inc: () => {
    state.count++; // Mutate directly!
  },
});
