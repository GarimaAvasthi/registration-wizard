import { useState, useEffect } from "react";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3 from "./steps/Step3";
import Success from "./steps/Success";

export default function RegistrationWizard(){

/* LOAD SAVED DATA */

const saved = JSON.parse(localStorage.getItem("wizardData") || "{}");
let savedStep = Number(localStorage.getItem("wizardStep") || 1);

/* prevent loading success screen after refresh */
if(savedStep === 4){
  savedStep = 1;
  localStorage.removeItem("wizardStep");
}

const [step,setStep]=useState(savedStep);
const [data,setData]=useState(saved);

/* SAVE CHANGES */

useEffect(()=>{
localStorage.setItem("wizardData",JSON.stringify(data));
localStorage.setItem("wizardStep",step);
},[data,step]);

const next=(values)=>{
setData(prev=>({...prev,...values}));
setStep(s=>s+1);
};

const back=()=>setStep(s=>s-1);

const submit=(values)=>{
const final={...data,...values};
console.log(final);

localStorage.removeItem("wizardData");
localStorage.removeItem("wizardStep");
setData({});
setStep(4);
};

/* SELECT CURRENT STEP */

let content;

if(step===1)
  content=<Step1 step={step} next={next} defaultValues={data}/>;

else if(step===2)
  content=<Step2 step={step} next={next} back={back} defaultValues={data}/>;

else if(step===3)
  content=<Step3 step={step} data={data} back={back} submit={submit}/>;
else content=<Success/>;

/* ===== RETURN SIDEBAR LAYOUT ===== */

return(

<div className="wizard-container">

  {/* LEFT SIDEBAR */}

  <div className="sidebar">

    <h2 className="brand">Registration</h2>

    <div className="steps">

      <div className={`step ${step>=1?"active":""}`}>
        <span>1</span>
        <p>Personal Info</p>
      </div>

      <div className={`step ${step>=2?"active":""}`}>
        <span>2</span>
        <p>Account Details</p>
      </div>

      <div className={`step ${step>=3?"active":""}`}>
        <span>3</span>
        <p>Review</p>
      </div>

    </div>

  </div>


  {/* RIGHT FORM PANEL */}

  <div className="form-panel">

    {/* slide animation */}
    <div key={step} className="slide">
      {content}
    </div>

  </div>

</div>

);

}