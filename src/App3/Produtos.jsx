import React from 'react';
import Titulo from './Titulo';

const Produtos = () => {
    const produtos = [
      { nome: 'Notebook', propriedades: ['16gb ram', '512gb'] },
      { nome: 'Smartphone', propriedades: ['2gb ram', '128gb'] },
    ];

    return (
        <section style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
            <Titulo texto= "Produtos" />
                {produtos.map((produto) => (
                    <>
                    <div style={{border: '1px solid black', display: 'flex', flexDirection: 'column', paddingInline: '20px', paddingBlock: '10px'}}>
                        <p>{produto.nome}</p>
                        <ul>
                            {produto.propriedades.map((propriedade) => (
                                <li>{propriedade}</li>
                            ))}
                        </ul>
                    </div>
                    </>
                ))}
        </section>
    );
};

export default Produtos;