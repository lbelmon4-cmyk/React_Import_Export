import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import  Gallery  from '../components/Gallery.jsx';
import { Profile } from '../components/Gallery.jsx';

export default function App() {
  return (
    <div>
      <Gallery />
      <Profile />
      <Profile />
      <Profile />
    </div>
  );
}
