// DEMO DATA — pretend doctors, patients and appointments.
// These are NOT real people. They only exist so anyone can try
// the website before the real backend server is switched on.

// Portrait photos are from Unsplash (free to use), saved inside
// the site at public/photos so they always load, even offline.
// They are stand-ins for the demo, not photos of real doctors here.

export const demoDoctors = [
  { id: 1, name: 'Dr. Ananya Deshpande', specialization: 'Cardiology', experience: '12 yrs', fee: 900, nextSlot: 'Today, 4:30 PM', initials: 'AD', photo: '/photos/doctor-ananya.jpg' },
  { id: 2, name: 'Dr. Rohan Mehta', specialization: 'Dermatology', experience: '8 yrs', fee: 700, nextSlot: 'Tomorrow, 10:00 AM', initials: 'RM', photo: '/photos/doctor-rohan.jpg' },
  { id: 3, name: 'Dr. Sara Thomas', specialization: 'Pediatrics', experience: '10 yrs', fee: 600, nextSlot: 'Today, 6:00 PM', initials: 'ST', photo: '/photos/doctor-sara.jpg' },
  { id: 4, name: 'Dr. Vikram Nair', specialization: 'Orthopedics', experience: '15 yrs', fee: 1000, nextSlot: 'Fri, 11:30 AM', initials: 'VN', photo: '/photos/doctor-vikram.jpg' },
  { id: 5, name: 'Dr. Meera Joshi', specialization: 'General Medicine', experience: '9 yrs', fee: 500, nextSlot: 'Today, 5:15 PM', initials: 'MJ', photo: '/photos/doctor-meera.jpg' },
  { id: 6, name: 'Dr. Arjun Malhotra', specialization: 'Cardiology', experience: '7 yrs', fee: 800, nextSlot: 'Tomorrow, 9:00 AM', initials: 'AM', photo: '/photos/doctor-arjun.jpg' },
]

export const demoProfile = {
  name: 'Kailash Aghav',
  dateOfBirth: '2003-11-10',
  bloodGroup: 'B+',
  allergies: 'Dust, peanuts (mild)',
}

export const demoAppointments = [
  { id: 101, doctorId: 1, doctorName: 'Dr. Ananya Deshpande', specialization: 'Cardiology', patientName: 'Kailash Aghav', date: '2027-01-02', reason: 'Chest tightness while climbing stairs', status: 'ACCEPTED' },
  { id: 102, doctorId: 2, doctorName: 'Dr. Rohan Mehta', specialization: 'Dermatology', patientName: 'Kailash Aghav', date: '2027-01-05', reason: 'Skin rash on forearm', status: 'REQUESTED' },
  { id: 103, doctorId: 5, doctorName: 'Dr. Meera Joshi', specialization: 'General Medicine', patientName: 'Kailash Aghav', date: '2026-12-18', reason: 'Fever and body ache', status: 'COMPLETED' },
]

// Extra requests the demo doctor sees in their inbox.
export const demoDoctorInbox = [
  { id: 201, doctorId: 1, doctorName: 'Dr. Ananya Deshpande', specialization: 'Cardiology', patientName: 'Priya Sharma', date: '2027-01-03', reason: 'Annual heart check-up', status: 'REQUESTED' },
  { id: 202, doctorId: 1, doctorName: 'Dr. Ananya Deshpande', specialization: 'Cardiology', patientName: 'Ramesh Gupta', date: '2027-01-04', reason: 'BP readings are high this week', status: 'REQUESTED' },
  { id: 203, doctorId: 1, doctorName: 'Dr. Ananya Deshpande', specialization: 'Cardiology', patientName: 'Sneha Patil', date: '2027-01-02', reason: 'Follow-up after ECG', status: 'ACCEPTED' },
]

export const demoReports = [
  { id: 301, title: 'Blood Test — Full Panel', fileName: 'blood-panel.pdf', uploadedOn: '2026-12-20', size: '412 KB' },
  { id: 302, title: 'ECG Report', fileName: 'ecg-report.pdf', uploadedOn: '2026-12-22', size: '1.1 MB' },
]

export const demoNotes = {
  103: [
    { id: 401, doctorName: 'Dr. Meera Joshi', text: 'Viral fever. Rest, fluids, paracetamol if temperature crosses 101°F. Review in 3 days if not better.', date: '2026-12-18' },
  ],
}
