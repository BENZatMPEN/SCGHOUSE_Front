import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
// import { Route, Switch } from "react-router";
import Login from './LoginPage'
import Register from './RegisterPage'
import HouseReport from './HouseReport'
import PartReport from './PartReport'
import WorkSchedule from './WorkSchedule'
import NotFound from './component/NotFound'
import Dashboard from './DashboardPage'
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <BrowserRouter>
    <Routes>
        <Route path='*' element={<NotFound />} />
      <Route path="/" element={<Login/>}></Route>
      <Route path="/dashboard" element={<Dashboard/>}></Route>
      <Route path="/login" element={<Login/>}></Route>
      {/*<Route path="/register" element={<Register/>}></Route>*/}
      {/*<Route path="/house-report" element={<HouseReport/>}></Route>*/}
      {/*<Route path="/part-report" element={<PartReport/>}></Route>*/}
      {/*<Route path="/work-schedule" element={<WorkSchedule/>}></Route>*/}
    </Routes>
  </BrowserRouter>,
  // <React.StrictMode>
  //   <LoginPage />
  //   {/* <App /> */}
  // </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
