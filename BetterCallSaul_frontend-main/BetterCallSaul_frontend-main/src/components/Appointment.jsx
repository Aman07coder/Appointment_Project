import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { CancelAppointment } from "../Helper/Common/CancelAppointment";
import dotsgif from '../assets/blackdots.gif'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
const Appointment = ({ SetRefresh, loading, Refresh }) => {
  const [canceling, setcanceling] = useState(-1)
  const role = useSelector((state) => state.auth.role);
  const email = useSelector((state) => state.auth.email);
  const advocateAppointments = useSelector((state) => state.AppForAdvocate.Appointments);
  const customerAppointments = useSelector((state) => state.AppForCustomer.Appointments);
  const HeadingClass = "px-4 py-3 text-sm whitespace-nowrap font-semibold text-gray-800 uppercase tracking-wider-b  sticky top-0 bg-[seashell] z-10 shadow-md";
  const [appointments, setAppointments] = useState([]);
  // Sorting appointments based on date and time
  const compareAppointments = (a, b) => {
    const dayA = new Date(a.day).toISOString().split("T")[0];
    const dayB = new Date(b.day).toISOString().split("T")[0];

    if (dayA !== dayB) {
      return new Date(dayA) - new Date(dayB);
    }
    return new Date(a.day).getTime() - new Date(b.day).getTime();
  };
  //  saving the sorted appointments in the state
  useEffect(() => {
    const sortedAppointments =
      role === "Advocate"
        ? advocateAppointments
          ? [...advocateAppointments].sort(compareAppointments)
          : []
        : customerAppointments
          ? [...customerAppointments].sort(compareAppointments)
          : [];
    setAppointments(sortedAppointments);
  }, [role, advocateAppointments, customerAppointments]);
  console.log("appointments", appointments, advocateAppointments, customerAppointments)
  return (
    <div className="bg-seashell min-h-[30vh] flex justify-center items-center p-4">
      <div className="w-[120%] max-w-4xl py-4 shadow-lg rounded-3xl overflow-hidden">
        <div className="px-4 pt-[2px] bg-[seashell] text-[2rem] font-semibold text-[#39868d]">
          Appointment Details
        </div>
        <div className="overflow-y-auto scrollbar-thin scrollbar-track-[seashell] scrollbar-thumb-[#39868d] max-h-[40vh]">
          <Table className="bg-[seashell] rounded-xl">
            <TableHeader className="bg-[seashell] text-gray-700">
              <TableRow>
                <TableHead className={HeadingClass}>With Whom</TableHead>
                <TableHead className={HeadingClass}>Date</TableHead>
                <TableHead className={HeadingClass}>Time</TableHead>
                <TableHead className={HeadingClass}>Status</TableHead>
                <TableHead className={HeadingClass}>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {!loading ? (
                appointments.length > 0 ? (
                  appointments.map((appointment, index) =>
                    appointment.slots && appointment.slots.length > 0 ? (
                      appointment.slots.map((item, ind) => (
                        <TableRow key={`${index}-${ind}`}>

                         <TableCell className="">
                              <div className="flex mr-6 md:mr-0 w-fit items-center gap-2 flex-1 justify-start">
                                <img
                                  src={
                                    role === "Advocate"
                                      ? item.client?.image
                                      : item.Advocate?.image
                                  }
                                  alt="Profile"
                                  className="w-10 h-10 rounded-full border-[#39868d]"
                                />
                                <div className="font-medium whitespace-nowrap text-gray-800">
                                  {role === "Advocate"
                                    ? item.client?.name
                                    : item.Advocate?.name}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className=" whitespace-nowrap">
                                {appointment.day.split("T")[0] || "N/A"}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className=" whitespace-nowrap ">
                                {item.time || "N/A"}
                              </div>
                            </TableCell>
                            <TableCell>
                              <div >
                                <span
                                  className={`px-2 py-1 rounded-full text-sm ${item.status === "Confirmed"
                                    ? "bg-green-100 text-green-800"
                                    : "bg-red-100 text-red-800"
                                    }`}
                                >
                                  {item.status}
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div >
                                {item.booked ? (
                                  <button
                                    onClick={() =>
                                      CancelAppointment(
                                        index,
                                        setcanceling,
                                        SetRefresh,
                                        Refresh,
                                        role,
                                        email,
                                        role === "Advocate"
                                          ? item.client?.email
                                          : item.Advocate?.email,
                                        appointment.day,
                                        item.time
                                      )
                                    }
                                    className="px-3 py-1 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all duration-300"
                                  >
                                    {canceling === index ? (
                                      <div className="flex items-center justify-center">
                                        <span>Cancelling</span>
                                        <img
                                          src={dotsgif}
                                          alt=""
                                          className="h-[20px]"
                                        />
                                      </div>
                                    ) : (
                                      <div>Cancel</div>
                                    )}
                                  </button>
                                ) : (
                                  <span className="text-gray-500 italic">
                                    Cancelled
                                  </span>
                                )}
                              </div>
                            </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow key={index}>
                        <TableCell
                          colSpan={5}
                          className="text-center text-gray-500 py-4 italic"
                        >
                          No slots available.
                        </TableCell>
                      </TableRow>
                    )
                  )
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center text-gray-500 py-4 italic"
                    >
                      No appointments to display.
                    </TableCell>
                  </TableRow>
                )
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="text-center font-bold py-4 text-[1.3rem] italic"
                  >
                    <div className="flex items-center justify-center gap-1">
                      <div>loading</div>
                      <img src={dotsgif} alt="dots" className="h-[20px]" />
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div >
  );
};

export default Appointment;
