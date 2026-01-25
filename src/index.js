import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import {SidebarContextProvider} from "./context/SidebarContext";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <SidebarContextProvider>
    <BrowserRouter>
      <App />
      <Toaster/>
    </BrowserRouter>
  </SidebarContextProvider>
  
);