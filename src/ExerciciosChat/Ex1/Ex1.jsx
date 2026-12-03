import React, {useState, useEffect} from "react";

const Ex1 = () => {
    const [nome, setNome] = useState('Bianca');

    useEffect(() => {
        console.log("Nome: ", {nome})
    }, [nome]);


    return (
        <div>
            <p>{nome}</p>
            <button onClick={() => setNome('Maria')} >Alterar nome</button>
        </div>
    )
}

export default Ex1;