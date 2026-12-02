import React, {useState} from 'react'

interface SaveButtonProps{
    onSave: ()=> void;
}

function SaveButton({ onSave }: SaveButtonProps){
    function handleClick(e: React.MouseEvent<HTMLButtonElement>){
        e.preventDefault();
        onSave();
        console.log("Saved!");
    }
    return <button onClick={handleClick}>Save</button>;
}

export default function App(){
    const[inputValue, setInputValue] = useState<string>('');
    const[savedNumber, setSavedNumber] = useState<string | null>(null);

    function handleChange(e: React.ChangeEvent<HTMLInputElement>){
        setInputValue(e.target.value)
        console.log(e.target.value)
    }

    function handleSave(){
        setSavedNumber(inputValue)
    }

    return(
        <div>
            <h1>Budget Tracker</h1>
            <input
                type="number"
                value={inputValue}
                onChange={handleChange}
                placeholder={"Enter Balance"}
            />
            <SaveButton onSave={handleSave}/>

            {savedNumber !== null && <p>Current Balance: {savedNumber} NOK</p>}
        </div>
    );
}