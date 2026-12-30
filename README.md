# Lattice Clinic — Frontend

A premium clinic website: patients find doctors, book appointments and
keep medical reports; doctors accept requests, write notes and complete
visits. Built with **React + Vite + Tailwind CSS**, plain JavaScript,
small files with simple names — a 10-year-old should be able to read it.

Backend API: https://github.com/kailash1354/lattice-clinic-management-api
(Node.js, Express, MySQL, JWT, Multer)

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

## Demo Mode

The site starts in **Demo Mode** with clearly-labelled pretend data, so
every screen works without a server. Use the Demo switch in the top bar
to turn it off and talk to the real backend instead
(`VITE_API_URL` in `.env`, default `http://localhost:5000`).
If the backend does not answer, Demo Mode turns itself back on.

## Project structure

```
src/
  main.jsx              front door, puts the app on the page
  App.jsx               remembers login, page and clinic data
  api.js                every call to the backend, one function each
  demoData.js           pretend doctors/appointments for Demo Mode
  index.css             colours and fonts (the paint box)
  components/
    TopBar.jsx          top bar with Demo Mode switch
    DoctorCard.jsx      one card for one doctor
    StatusChip.jsx      coloured appointment status label
    Toast.jsx           small pop-up message
  pages/
    HomePage.jsx        welcome, doctor search, doctor cards
    LoginPage.jsx       login/register with Patient/Doctor toggle
    PatientPage.jsx     profile, booking, appointments, reports
    DoctorPage.jsx      requests, notes, complete visits
```

## Rules mirrored from the backend

- Appointment flow: REQUESTED → ACCEPTED → COMPLETED (or REJECTED).
- A visit can be marked COMPLETED only after the doctor adds a note —
  the button stays locked until then.
- Reports: PDF/JPG/PNG only, maximum 5 MB, one at a time, with a title.
- Doctors see patient details only through accepted appointments.

## Author

Kailash Aghav — Full-Stack Developer
Portfolio: https://kailashaghav.vercel.app
