import React from 'react';
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom';
import LoginForm from "@/components/login-form";
import AccordionDemo from './home';
import Assignments from './assignments';
import Students from './student_info';
import Attendance from './attendance';
import Results from './results'
import { ThemeProvider } from "@/components/theme-provider"
import './app.css'



function App() {
  return (
    <ThemeProvider defaultTheme="Dark" storageKey="vite-ui-theme">
      <Router>
        <Routes>
          <Route path="/" element={<div className="flex min-h-svh w-full items-center justify-center p-6 md:p-10">
        <div className="w-full max-w-sm"><LoginForm /></div>
      </div>} />
          <Route path="/home" element={<AccordionDemo />} />
          <Route path="/assignments" element={<Assignments />} />
          <Route path="/student_info" element={<Students />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/results" element={<Results />} />

        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;