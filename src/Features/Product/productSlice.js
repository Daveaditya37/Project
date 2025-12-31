import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchProducts } from "./productService";

export const getProducts = createAsyncThunk(
  "products/getAll",
  async () => {
    return await fetchProducts();
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    originalProducts: [], // 🔑 API DATA (NEVER TOUCHED)
    products: [],         // 🔑 UI DATA (CRUD HERE)
    loading: false,
    error: null,
  },
  reducers: {
    addProduct: (state, action) => {
      state.products.unshift(action.payload);
    },

    updateProduct: (state, action) => {
      const index = state.products.findIndex(
        (p) => p.id === action.payload.id
      );
      if (index !== -1) {
        state.products[index] = action.payload;
      }
    },

    deleteProduct: (state, action) => {
      const id = Number(action.payload);
      state.products = state.products.filter(
        (p) => p.id !== id
      );
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading = false;

        // 🔑 ONLY SET ONCE
        if (state.originalProducts.length === 0) {
          state.originalProducts = action.payload;
          state.products = action.payload; // copy once
        }
      })
      .addCase(getProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load products";
      });
  },
});

export const {
  addProduct,
  updateProduct,
  deleteProduct,
} = productSlice.actions;

export default productSlice.reducer;
