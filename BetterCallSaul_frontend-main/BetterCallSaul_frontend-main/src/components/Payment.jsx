
const Payment = (payments) => {
  return (
    <div className="bg-[seashell] min-h-[30vh]   overflow-x-hidden flex justify-center  p-4">
      <div className="w-full mt-[30px] max-w-4xl shadow-md rounded-lg overflow-hidden bg-white">
        <div className="px-4 py-2 bg-[seashell] text-lg font-semibold text-gray-800">
          Payment Details
        </div>
        <div className="overflow-y-auto max-h-[40vh]">
          <table className="min-w-full bg-white border">
            <thead className="bg-seashell text-gray-700">
              <tr>
                <th className="px-4 translate-y-[-2px] py-2 border-b sticky top-0 bg-slate-50 z-10">Date</th> 
                <th className="px-4 translate-y-[-2px] py-2 border-b sticky top-0 bg-slate-50 z-10">Paid To</th> 
                <th className="px-4 translate-y-[-2px] py-2 border-b sticky top-0 bg-slate-50 z-10">Amount</th>
              </tr>
            </thead>
          <tbody>
            {payments.length > 0 ? (
              payments.map((payment, index) => (
                <tr key={index} className="even:bg-[rgba(255,245,238,0.7)] hover:bg-[rgba(255,235,205,0.5)]">
                  <td className="px-4 py-2 text-center border-b">{payment.date}</td>
                  <td className="px-4 py-2 text-center border-b">{payment.paidTo}</td>
                  <td className="px-4 py-2 text-center border-b">{payment.amount}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center text-gray-500 py-4">
                  No payments to display.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
};
export default Payment