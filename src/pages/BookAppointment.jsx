import { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

function BookAppointment() {
  const [selectedDate, setSelectedDate] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Appointment booked successfully!');
    e.target.reset();
    setSelectedDate(null);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Book an Appointment</h1>
      
      <div className="bg-white p-8 rounded-lg shadow-md">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" id="name" name="name" required className="input-field" />
          </div>
          
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
            <input type="tel" id="phone" name="phone" required className="input-field" />
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" id="email" name="email" required className="input-field" />
          </div>
          
          <div>
            <label htmlFor="address" className="block text-sm font-medium text-gray-700">Address</label>
            <textarea id="address" name="address" rows="2" required className="input-field"></textarea>
          </div>
          
          <div>
            <label htmlFor="problem" className="block text-sm font-medium text-gray-700">Disease Problem</label>
            <textarea id="problem" name="problem" rows="3" required className="input-field"></textarea>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700">Preferred Schedule Date</label>
            <DatePicker
              selected={selectedDate}
              onChange={date => setSelectedDate(date)}
              minDate={new Date()}
              className="input-field"
              dateFormat="MMMM d, yyyy"
              placeholderText="Select a date"
              required
            />
          </div>
          
          <button type="submit" className="btn-primary w-full">Book Appointment</button>
        </form>
      </div>
    </div>
  );
}

export default BookAppointment;