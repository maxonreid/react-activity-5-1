import { useState } from "react";

function App() {

  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState(false);

  function handleUpdateEmail(event: React.ChangeEvent<HTMLInputElement>) {

    setEmail(event.target.value);
    
    if (event.target.value.includes("@")) {
      setEmailError(false);
    } else {
      setEmailError(true);
    }
  }



  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!emailError && email) {
      console.log("success!");
    } else {
      console.log("error");
    }
  }

  return (
    <>
      <div>
        <h1>Activity 5.1</h1>
        {emailError && <span>Invalid email address</span>}


        <form onSubmit={handleSubmit}>
          <input type="text" value={email} onChange={handleUpdateEmail} />
          <button type="submit">submit</button>
        </form>

      </div>
    </>
  )
}

export default App
