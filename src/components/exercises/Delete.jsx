
import { useState } from "react";

export default function Delete() {
  const [isActive, setActive] = useState(false);

  return (
    <div>
      {isActive ? (
        <div className="alert alert-danger" id="alert">
          <h2>Are you sure?</h2>
          <p>These changes can't be reverted!</p>

          <button
            className="btn btn-danger"
            onClick={() => setActive(false)}
          >
            Proceed
          </button>
        </div>
      ) : (
        <button
          className="btn btn-danger"
          onClick={() => setActive(true)}
        >
          Delete
        </button>
      )}
    </div>
  );
}
