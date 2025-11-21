import { createSlice } from "@reduxjs/toolkit";

const initialState={
    Payments:null
}


const PaymentSlice=createSlice({
    name:"PayForAdvocate",
    initialState,
    reducers:{
        SetAdvocatePayment: (state,action)=>{
            const {Payments}=action.payload
            state.Payments=Payments
        }
    }
})


export const {SetAdvocatePayment} = PaymentSlice.actions
export default PaymentSlice.reducer