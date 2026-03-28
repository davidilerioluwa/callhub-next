import { proxy, useSnapshot } from "valtio";

interface Store {
  inc: () => void; // You can even put actions inside the proxy
}

export const state = proxy<Store>({
  inc: () => {},
});
