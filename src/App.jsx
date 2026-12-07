import { useState } from "react";
function App() {

  const [text, setText] = useState("");
  const [text2, setText2] = useState("");

  const ChangeHandle = (evt) => {
    const resultValue = evt.target.value;
    setText(resultValue);
  };

  return (
    <div className="main">

      <h1 className="heading">Text Case Converter</h1>

      <input type="text" onChange={ChangeHandle} className="inp" />
      
      <div className="btns">
      <button onClick={() => setText2("uppercase")}>UPPERCASE</button>
      <button onClick={() => setText2("lowercase")}>lowercase</button>
      </div>
      <div>
       <p className="result"> Result:</p>
        <p style={{ textTransform: text2 }} className="para">{text}</p>
      </div>
    </div>
  );
}

export default App;
