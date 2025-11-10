import { BarLoader } from "react-spinners";

const overide = {
  display: "block",
  margin: "0 auto 50px auto",
};

const Spinner = ({ color = "blue", size = "150" }) => {
  return (
    <div>
      <BarLoader
        color={color}
        size={size}
        cssOverride={overide}
        aria-label="Loading..."
      />
    </div>
  );
};

export default Spinner;
