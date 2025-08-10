import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTestimonials = createAsyncThunk(
  "testimonials/fetchTestimonials",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch("../data/testimonials.json");

      if (!response.ok) {
        throw new Error("Failed to fetch testimonials");
      }

      const data = await response.json();
      await new Promise((resolve) => setTimeout(resolve, 500));

      return data.testimonials;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  testimonials: [],
  loading: false,
  error: null,
  activeIndex: 0,
  autoRotate: true,
  rotationInterval: 4000,
};

const testimonialsSlice = createSlice({
  name: "testimonials",
  initialState,
  reducers: {
    setActiveIndex: (state, action) => {
      state.activeIndex = action.payload;
    },

    nextTestimonial: (state) => {
      if (state.testimonials.length > 0) {
        state.activeIndex = (state.activeIndex + 1) % state.testimonials.length;
      }
    },

    previousTestimonial: (state) => {
      if (state.testimonials.length > 0) {
        state.activeIndex =
          state.activeIndex === 0
            ? state.testimonials.length - 1
            : state.activeIndex - 1;
      }
    },

    toggleAutoRotate: (state) => {
      state.autoRotate = !state.autoRotate;
    },

    setRotationInterval: (state, action) => {
      state.rotationInterval = action.payload;
    },

    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTestimonials.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchTestimonials.fulfilled, (state, action) => {
        state.loading = false;
        state.testimonials = action.payload;
        state.error = null;
        if (action.payload.length > 0) {
          state.activeIndex = Math.floor(action.payload.length / 2);
        }
      })
      .addCase(fetchTestimonials.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.testimonials = [];
      });
  },
});

export const {
  setActiveIndex,
  nextTestimonial,
  previousTestimonial,
  toggleAutoRotate,
  setRotationInterval,
  clearError,
} = testimonialsSlice.actions;

export const selectTestimonials = (state) => state.testimonials.testimonials;
export const selectTestimonialsLoading = (state) => state.testimonials.loading;
export const selectTestimonialsError = (state) => state.testimonials.error;
export const selectActiveIndex = (state) => state.testimonials.activeIndex;
export const selectAutoRotate = (state) => state.testimonials.autoRotate;
export const selectRotationInterval = (state) =>
  state.testimonials.rotationInterval;

export const selectActiveTestimonial = (state) => {
  const testimonials = selectTestimonials(state);
  const activeIndex = selectActiveIndex(state);
  return testimonials[activeIndex] || null;
};

export const selectTestimonialIndices = (state) => {
  const testimonials = selectTestimonials(state);
  const activeIndex = selectActiveIndex(state);

  if (testimonials.length === 0) {
    return { left: -1, center: -1, right: -1 };
  }

  const left = (activeIndex - 1 + testimonials.length) % testimonials.length;
  const center = activeIndex;
  const right = (activeIndex + 1) % testimonials.length;

  return { left, center, right };
};

export default testimonialsSlice.reducer;
