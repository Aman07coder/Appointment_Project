const mongoose=require('mongoose')
const { v4: uuidv4 } = require('uuid');

const AppointmentSchemaForCustomer = new mongoose.Schema({
  _id: {
    type: String,
    required: true,
    default: uuidv4,
  },
  email: {
    type: String,
    required: true,
    
  },
  appointments: [
    {
      day: {
        type: Date,
        default: null,
      },
      slots: [
        {
          time: {
            type: String,
            required: true,
          },
          status: {
            type: String,
            enum: ['Pending', 'Cancelled', 'Passed', 'Done'],
            default: 'Cancelled',
          },
          booked: {
            type: Boolean,
            default: false,
          },
          Advocate: {
            image: {
              type: String,
              default: null,
            },
            name: {
              type: String,
              default: null,
            },
            email: {
              type: String,
              default: null,
              
            },
            _id: {
              type: String,
              default: null,
            },
            paymentStatus: {
              type: Boolean,
              default: true,
            },
          },
        },
      ],
    },
  ]
});
const Customer = mongoose.model('CustomerAppointmentAndPayment', AppointmentSchemaForCustomer);

module.exports=Customer