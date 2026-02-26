import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function Success(){

useEffect(()=>{

confetti({
particleCount:160,
spread:90,
origin:{y:.6}
});

},[]);

return(
<div className="success">
<h2>🎉 Account Created Successfully!</h2>
</div>
);

}