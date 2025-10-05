import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, ProductCategory, ProductsResponse } from '@/types/product';

export interface ProductsState {
  items: Product[];
  page: number;
  hasMore: boolean;
  loading: boolean;
  error?: string;
  category?: ProductCategory;
  sort: 'price_asc' | 'price_desc' | 'rating_desc' | 'name_asc';
}

const initialState: ProductsState = {
  items: [],
  page: 1,
  hasMore: true,
  loading: false,
  sort: 'price_asc',
};

export const fetchProducts = createAsyncThunk<ProductsResponse, { page?: number; pageSize?: number } | void, { state: { products: ProductsState } }>(
  'products/fetch',
  async (_, { getState }) => {
    const { page, category, sort } = getState().products;
    const params = new URLSearchParams();
    params.set('page', String(page));
    params.set('pageSize', '20');
    if (category) params.set('category', category);
    params.set('sort', sort);
    const res = await fetch(`/api/products?${params.toString()}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return (await res.json()) as ProductsResponse;
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<ProductCategory | undefined>) {
      state.category = action.payload;
      state.items = [];
      state.page = 1;
      state.hasMore = true;
    },
    setSort(state, action: PayloadAction<ProductsState['sort']>) {
      state.sort = action.payload;
      state.items = [];
      state.page = 1;
      state.hasMore = true;
    },
    nextPage(state) {
      if (state.hasMore && !state.loading) state.page += 1;
    },
    reset(state) {
      Object.assign(state, initialState);
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = undefined;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(...action.payload.items);
        state.hasMore = action.payload.hasMore;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Unknown error';
      });
  },
});

export const { setCategory, setSort, nextPage, reset } = productsSlice.actions;
export default productsSlice.reducer;

