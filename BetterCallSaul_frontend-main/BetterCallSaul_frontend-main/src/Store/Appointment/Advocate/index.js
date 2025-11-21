import { createSlice } from "@reduxjs/toolkit";


const initialState={
    AppointmentFees:0,
    Appointments:[],
}


const AppointmentSlice=createSlice({
    name:"AppForAdvocate",
    initialState,
    reducers:{
        SetAdvocateAppointment:(state,action)=>{
            const {AppointmentFees , Appointments}=action.payload
            state.Appointments=Appointments,
            state.AppointmentFees=AppointmentFees
        }
    }
})

export const {SetAdvocateAppointment} = AppointmentSlice.actions
export default AppointmentSlice.reducer