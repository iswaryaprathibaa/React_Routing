import { useState } from "react";
import { useNavigate } from "react-router-dom";

const StudentPortal=()=>{
    let[roll,setRollNo]=useState("");
    let[name,setName]=useState("");
    let[m1,setM1]=useState("");
    let[m2,setM2]=useState("");
    let[m3,setM3]=useState("");

    let nav=useNavigate();

    const handleResult=()=>{
        let total=parseInt(m1)+parseInt(m2)+parseInt(m3);
        let avg=total/3;
        let grade;
        if(avg>=90)
        {
            grade="A";
        }
        else if(avg >= 75)
        grade = "B";

    else if(avg >= 50)
        grade = "C";

    else
        grade = "FAIL";

        nav("/Result",{
        state: {
            total:total,
            average:avg,
            grade:grade
        }
    });
    }
return(<>
     <div className="card">

        <h2>Student Form</h2>

        <input
          type="number"
          placeholder="Enter Roll No"
          onChange={(e) => setRollNo(e.target.value)}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Enter Name"
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Subject 1 Marks"
          onChange={(e) => setM1(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Subject 2 Marks"
          onChange={(e) => setM2(e.target.value)}
        />

        <br /><br />

        <input
          type="number"
          placeholder="Subject 3 Marks"
          onChange={(e) => setM3(e.target.value)}
        />

        <br /><br />

        <button onClick={handleResult}>
          Show Result
        </button>

      </div>
</>)
}
export default StudentPortal;