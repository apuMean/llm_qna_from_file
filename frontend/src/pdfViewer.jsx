import React, { useState } from 'react';
import { Button, Typography, Box } from '@mui/material';
import Input from '@mui/material/Input';

import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import CircularProgress from '@mui/material/CircularProgress';
import FormControl from '@mui/material/FormControl';


import axios from 'axios';
 

function FileUpload() {
  const [fileName, setFileName] = useState('');
  const [apiResponse, setApiResponse] = useState(null);
  const [responseAns, setApiResponseAns] = useState(null);
  const [question,setQuestion] =useState(null)

 

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    console.log("alokfile", file);
  
    if (file) {
      setFileName(file.name);
  
      const formData = new FormData();
      formData.append("file", file);
  
      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/pdf-rag/upload-file",
          formData,
          {
            headers: { "Content-Type": "multipart/form-data" },
           
          }
        );
  
        const responseData = response; // ✅ Store response here
        console.log("API response:", responseData?.data);
  
        // You can also store it in state if needed:
         setApiResponse(responseData);
  
        setFile(null);
        setProgress(0);
      } catch (err) {
        console.error(err);
      }
    }
  };
  

  const getQuestion =(e)=>{
    console.log("alokkk",e.target.value)
    setQuestion(e.target.value);


  }
  const playAudio = (audio_file_name) => {
    console.log("alokfilName",audio_file_name)
    // const audioSrc = `data:audio/mp3;base64,${base64}`;
    // const audio = new Audio(audioSrc);
    // audio.play();
    let post_data={}
    post_data['file_name']=audio_file_name
    const audio = new Audio(`http://127.0.0.1:8000/asses-pod/audio/${post_data}`);
audio.play();
  };

  const getAnswer =async()=>{
   
    let thread_id = apiResponse?.data?.thread_id
    let post_data ={}
   
    post_data['question']=question
    try {
      const response = await axios.post(`http://127.0.0.1:8000/pdf-rag/ask-question/${thread_id}`, post_data
      , {
        headers: {
          "Content-Type": "application/json", 
        },
      });
  
      console.log("Response:", response.data);
      setApiResponseAns(response.data)
    } catch (error) {
      console.error("Error:", error);
    }



  }

   

  return (
    <>
    {console.log("inside renswfre",responseAns)}
  
    
    <Box display="flex" flexDirection="column" gap={2}>
      <input
        accept="application/pdf"
        style={{ display: 'none' }}
        id="upload-pdf"
        type="file"
        onChange={handleFileChange}
      />
      <label htmlFor="upload-pdf">
        <Button variant="contained" component="span" color="primary">
          Upload PDF
        </Button>
      </label>
      {fileName && <Typography variant="body1">Selected File: {fileName}</Typography>}
      {apiResponse ==null &&fileName?
      <>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
      <CircularProgress />
    </div>
      </>
      :""
      }
      {/* <Button onClick={() => playAudio(apiResponse?.data?.audio_base64)} variant="contained" color="success">
  Play Audio
</Button> */}
      

      <div>
     

      <FormControl fullWidth sx={{ m: 1 }} variant="standard">
          <InputLabel htmlFor="standard-adornment-amount">Question</InputLabel>
          <Input
            onChange={(e) => getQuestion(e)}
            id="standard-adornment-amount"
            startAdornment={<InputAdornment position="start">Q</InputAdornment>}
          />
        </FormControl>
        <Button onClick={() => getAnswer()} variant="contained" color="success">
 Get Answer
</Button>
        </div>
        {responseAns ==null &&fileName?
      <>
      <div style={{ display: 'flex', justifyContent: 'center', padding: '20px' }}>
      <CircularProgress />
    </div>
      </>
      :""
      }
        <div>
        {responseAns?.answer}
        </div>
    </Box>
    </>
  );
}

export default FileUpload;
