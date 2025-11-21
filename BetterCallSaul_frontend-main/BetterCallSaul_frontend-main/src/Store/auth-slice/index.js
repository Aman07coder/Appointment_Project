import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isAuthenticated: false,
  isLoading: false,
  user: null,
  role: null,
  image:null,
  email:null,
  id:null
};

const AuthSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser: (state, action) => {
      const { user, role,email,image ,_id} = action.payload;
      state.isAuthenticated = true;
      state.user = user; 
      state.role = role; 
      state.email=email;
      state.image=image;
      state.id=_id;
    },
  },
});

export const { setUser } = AuthSlice.actions;
export default AuthSlice.reducer;
