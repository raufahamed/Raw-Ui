import { TextField } from "@components/text-field";

function App() {
  return (
    <div className="flex flex-col  mt-5 gap-3 justify-center items-center">
      <h1 className="font-bold">design system - Raw-Ui</h1>
      <div className="w-80 mt-36">
        <TextField
          label="Email address"
          type="email"
          placeholder="Enter your email"
          error="Please enter a valid email address."
        />
      </div>
    </div>
  );
}

export default App;
