import { createSlice } from "@reduxjs/toolkit";

const initialState={
    Appointments:[]
}


const AppointmentSlice=createSlice({
    name:"AppForCustomer",
    initialState,
    reducers:{
        SetCustomerAppointment: (state,action)=>{
            const {Appointments}=action.payload
            state.Appointments=Appointments
        }
    }
})


export const {SetCustomerAppointment} = AppointmentSlice.actions
export default AppointmentSlice.reducer