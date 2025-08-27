import React, { useState, ChangeEvent, FormEvent } from 'react';

const RadioForm:React.FC = () => {
    const [selectedFruit, setSelectedFruit] = useState<string>('banana');

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setSelectedFruit(event.target.value);
    }
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        alert(`Your favourite fruit is: ${selectedFruit}`);

    }
    return(
        <>
        <form onSubmit={handleSubmit}>
            <p>Select your favourite fruit:</p>
            <label>
                <input type="radio" name="fruit" value="apple" checked={selectedFruit === 'apple'} onChange={handleChange}/>
            Apple
            </label>
            <br/>
            <label>
                <input type="radio" name="fruit" value="banana" checked={selectedFruit === 'banana'} onChange={handleChange}/>
                Banana
            </label>
            <br />
            <label>
                <input type="radio" name="fruit" value="cherry" checked ={selectedFruit === 'cherry'} onChange={handleChange}/>
                Cherry
            </label>
            <br />
            <button type="submit">Submit</button>

        </form>
        </>
    ) 
}

export default RadioForm;