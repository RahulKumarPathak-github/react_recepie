import React, { useState } from "react";
import { Link ,useNavigate} from "react-router-dom";

const Navbar = () => {
  const naigret = useNavigate()
  const [first, setFirst] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    naigret(`/search/${first}`)
  };
  return (
    <>
      <div className="nav">
        <div className="left">
          <Link to="/" className="link">
            <h2>React Recipe App</h2>
          </Link>
        </div>
        <div className="serche">
          <form onSubmit={handleSubmit}>
            <input onChange={(e)=>setFirst(e.target.value)} type="text" />
          </form>
        </div>
        <div className="right">
          <Link to={`/categry/indian`} className="link">
            <div>Indian</div>
          </Link>

          <Link to={`/categry/american`} className="link">
            <div>American</div>
          </Link>

          <Link to={`/categry/british`} className="link">
            <div>British</div>
          </Link>

          <Link to={`/categry/chinese`} className="link">
            <div>Chinese</div>
          </Link>

          <Link to={`/categry/thai`} className="link">
            <div>Thai</div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
