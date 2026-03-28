import { proxy } from "valtio";

export type DisplaySectionsState = Record<string, boolean>;

export interface BrandCategory {
  id: string;
  label: string;
  component: React.ComponentType<any> | null;
  img: string;
}

interface Store {
  count: number;
  cartCount: number;
  showSideBar: boolean;
  loading: boolean;
  displaySections: DisplaySectionsState;
  priceRange: [number, number];

  // Actions
  inc: () => void;
  setLoading: (val: boolean) => void;
  initializeCategories: (categories: BrandCategory[]) => void;
  toggleCategory: (id: string, categories: BrandCategory[]) => void;
  toggleCategoryMulti: (id: string) => void;
  setPriceRange: (values: number[]) => void;
}

export const state = proxy<Store>({
  count: 0,
  cartCount: 0,
  showSideBar: false,
  loading: true,
  displaySections: {},
  priceRange: [0, 5000000],

  inc: () => {
    state.count++;
  },

  setLoading: (val) => {
    state.loading = val;
  },

  setPriceRange: (values) => {
    state.priceRange = [values[0], values[1]];
    state.loading = true;
  },

  initializeCategories: (categories) => {
    const initialState: DisplaySectionsState = {};
    categories.forEach((cat) => {
      initialState[cat.id] = false;
    });
    state.displaySections = initialState;
    state.loading = false;
  },

  // Exclusive Toggle (Used for Hero Cards)
  toggleCategory: (id, categories) => {
    state.loading = true;
    categories.forEach((cat) => {
      state.displaySections[cat.id] = cat.id === id;
    });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  },

  // Multi-Select Toggle (Used for Sidebar Checkboxes)
  toggleCategoryMulti: (id) => {
    state.loading = true;
    state.displaySections[id] = !state.displaySections[id];
  },
});
