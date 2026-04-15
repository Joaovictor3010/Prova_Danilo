const express = require("express");
const axios = require("axios");

const app = express();
const PORT = 3000;

app.get("/cotacao", async (req, res) => {
    const { moeda } = req.query;

    
    if (!moeda) {
        return res.status(400).json({ erro: "Informe a moeda" });
    }

    try {
    
        const response = await axios.get(
            `https://economia.awesomeapi.com.br/json/last/${moeda}-BRL`
        );

        const dados = response.data[`${moeda}BRL`];

        
        if (!dados) {
            return res.status(404).json({ erro: "Moeda inválida" });
        }

        
       const resultado = {
    sucesso: true,
    dados: {
        moeda: moeda.toUpperCase(),
        valor: parseFloat(dados.bid),
        data: new Date().toISOString()
    }
};

        res.json(resultado);

    } catch (error) {
        res.status(500).json({ erro: "Erro ao buscar cotação" });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});

if (moeda.length !== 3) {
    return res.status(400).json({ erro: "Moeda deve ter 3 letras" });
}

