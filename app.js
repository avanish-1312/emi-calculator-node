const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index', { result: null, data: {} });
});

app.post('/calculate', (req, res) => {
    const P = parseFloat(req.body.loanAmount);
    const n = parseInt(req.body.tenure);
    const annualRate = parseFloat(req.body.interestRate);
    
    // Convert annual rate to monthly decimal (r)
    const r = (annualRate / 12) / 100;

    const emi = P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);

    res.render('index', { 
        result: emi.toFixed(2), 
        data: req.body 
    });
});

app.listen(3000, () => console.log('Server running at http://localhost:3000'));