const mongoose=require('mongoose')

const { v4: uuidv4 } = require('uuid');

const AppointmentSchemaForAdvocate = new mongoose.Schema({
  _id: {
    type: String,
    required: true,
    default: uuidv4,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  AppointmentFees: {
    type: Number,
    default: 0,
  },
  appointments: [
    {
      day: {
        type: Date, 
        required: true,
      },
      slots: [
        {
          time: {
            type: String,
            required: true,
          },
          booked: {
            type: Boolean,
            default: false,
          },
          status: {
            type: String,
            enum: ['Pending', 'Cancelled', 'Passed', 'Done'],
            default: 'Cancelled',
          },
          client: {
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

const Advocate = mongoose.model('AddvocateAppointmentAndPayment', AppointmentSchemaForAdvocate);

module.exports=Advocate