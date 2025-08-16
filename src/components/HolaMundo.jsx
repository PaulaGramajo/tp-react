import { useState } from "react";


const HolaMundo = ({mensaje}) => {
  const[clickMe, setClickMe] = useState('');
  
  const buttonClick = ()=>{
    setClickMe('- (from changed state)')
  }

  return (
    <section className="container">
      <div className="py-5 d-flex">
          {/*<h1 className="text-center">Hello World!</h1>*/}
          <h1 className="text-center">Hello {mensaje}! {clickMe}</h1>
          <button className="ms-5" onClick={buttonClick}>Click me!</button>
      </div>
    </section>
  );
};

export default HolaMundo;
