import { createSlice } from "@reduxjs/toolkit";

const initialState={
    Payments:null
}


const PaymentSlice=createSlice({
    name:"PayForCustomer",
    initialState,
    reducers:{
        SetCustomerPayment: (state,action)=>{
            const {Payments}=action.payload
            state.Payments=Payments
        }
    }
})


export const {SetCustomerPayment} = PaymentSlice.actions
export default PaymentSlice.reducer