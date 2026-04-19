import { useState } from 'react';
import './App.css';
import { Button } from '@mui/material';
import FileUpload from './pdfViewer';
import FileUploadWithPreview from './fileReader';
import HeaderComponent from '../src/header';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className='alok'>
      <div className='header'>
        <HeaderComponent />
      </div>

      <div className='content'  style={{textAlign:"center"}}>
        <FileUpload />
        {/* <FileUploadWithPreview /> */}
      </div>
    </div>
  );
}

export default App;
