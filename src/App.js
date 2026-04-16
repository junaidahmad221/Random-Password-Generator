import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { LC, NC, SC, UC } from './data/Passchar';

function App() {

  let[UpperCase,getUpperCase] = useState(false);
  let[LowerCase,getLowerCase] = useState(false);
  let[Symbol,getSymbol] = useState(false);
  let[Number,getNumber] = useState(false);
  let[passlength,setpasslength] = useState(10);
  let[fpass,setfpass]=useState('');

  let CreatePass=()=>{
    let finalpass = "";
    let Passchr = '';
    if(UpperCase || LowerCase || Symbol || Number){
      if(UpperCase) Passchr+= UC;
      if(LowerCase) Passchr+= LC;
      if(Symbol) Passchr+= SC;
      if(Number) Passchr+= NC;
      
      for(let i=0; i<passlength; i++)
        finalpass += Passchr.charAt(Math.floor(Math.random()*Passchr.length))
        setfpass(finalpass);
    }
    else{
      alert("Plz select atleast one checkbox");
    }

  }
  return (
    <>
      <div className='passbox'>
        <h2>Password Generator</h2>

        <div className='pass'>
          <input readOnly value={fpass}></input><button style={{cursor:"pointer"}}>Copy</button>
        </div>

        <div className='passleng'>
          <label>Password length</label>
          <input type='number' max={20} min={10} value={passlength} onChange={(event)=>setpasslength(event.target.value)}></input>
        </div>

        <div className='passleng'>
          <label>Including UpperCase</label>
          <input type='checkbox' checked={UpperCase} onChange={()=>getUpperCase(!UpperCase)}></input>
        </div>

        <div className='passleng'>
          <label>Including LowerCase</label>
          <input type='checkbox' checked={LowerCase} onChange={()=>getLowerCase(!LowerCase)}></input>
        </div>

        <div className='passleng'>
          <label>Including Numbers</label>
          <input type='checkbox' checked={Number} onChange={()=>getNumber(!Number)}></input>
        </div>

        <div className='passleng'>
          <label>Including Symbols</label>
          <input type='checkbox' checked={Symbol} onChange={()=>getSymbol(!Symbol)}></input>
        </div>

        <div className='btn' onClick={CreatePass}>
          <button style={{cursor:"pointer"}}>Generate Password</button>
        </div>
      </div>
    </>
  );
}

export default App;
