import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [Users, setUsers] = useState([]);
  const [UserParams, setUserParams] = useState("");
  const [FilteredData, setFilteredData] = useState([]);
  const [DropDown, setDropDown] = useState("");

  async function GetData() {
    try {
      const res = await fetch("https://dummyjson.com/users");
      const data = await res.json();
      console.log(data.users.map((item) => item.firstName));
      setUsers(data.users.map((item) => item.firstName));
    } catch (error) {
      console.log("Fetch Error:", error);
    }
  }

  useEffect(() => {
    GetData();
  }, []);

  function InputHandler(event) {
    const query = event.target.value.toLowerCase();
    setUserParams(query);
    if (query.length > 0) {
      const filteredData =
        Users && Users.length
          ? Users.filter((item) => item.toLowerCase().includes(query))
          : [];
      setFilteredData(filteredData);
      setDropDown(true);
      console.log("Filtered Data : ", filteredData);
    } else {
      setDropDown(false);
    }
  }

  function HandleSelect(val) {
    setUserParams(val);
    setDropDown(false);
  }

  return (
    <>
      <div className="InputAnna">
        <input
          type="text"
          value={UserParams}
          onChange={(e) => InputHandler(e)}
        />
      </div>

      {DropDown && FilteredData.length > 0 ? (
        <ul style={{ listStyle: "none", backgroundColor: "gray" }}>
          {FilteredData.map((item, index) => (
            <li onClick={() => HandleSelect(item)} key={index}>
              {" "}
              {item}{" "}
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}

export default App;
