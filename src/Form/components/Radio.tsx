import React from "react";

const Radio = ({pergunta, options, id, onChange, value, active}) => {
    
    if(active === false) return null;

    return (
        <fieldset style={{marginBottom: '1rem'}}>
            <legend style={{fontWeight: 'bold', marginBottom: '10px'}}>{pergunta}</legend>
            {options.map((option) => (
                <label key={option} style={{fontFamily: 'monospace'}}>
                    <input type="radio" id={id} checked={value === option } value={option} onChange={onChange} />
                    {option}
                </label>
            ))}
        </fieldset>
    )
}

export default Radio;