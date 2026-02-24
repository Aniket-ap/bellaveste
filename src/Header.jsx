import {useState, useEffect} from "react"

function Header({passValue, updateName}){

    const [name, setName] = useState("Child")

useEffect(() => {
    console.log("UseEffect Loading")
  },[passValue])

    return(
        <div style={{marginBottom: "100PX"}}>
            <h4>HeaderPassvalue - {passValue}</h4>

            <button onClick={() => updateName(name)}>
                update name
            </button>
        </div>
    )
}

export default Header;