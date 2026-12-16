const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PRAG_TRAJANJA = 60;

app.post('/procjena', function (req, res) {
  const naziv = typeof req.body.naziv === 'string'
    ? req.body.naziv.trim()
    : '';

  if (!naziv) {
    return res.status(400).json({ greska: 'Naziv aktivnosti je obavezan.' });
  }

  const trajanje = Number(req.body.trajanje);
  if (
    req.body.trajanje === undefined ||
    req.body.trajanje === null ||
    String(req.body.trajanje).trim() === '' ||
    !Number.isFinite(trajanje) ||
    trajanje <= 0
  ) {
    return res.status(400).json({
      greska: 'Trajanje mora biti pozitivna i konačna numerička vrijednost.'
    });
  }

  res.json({
    naziv: naziv,
    oznaka: trajanje <= PRAG_TRAJANJA ? 'kratka' : 'duga'
  });
});

app.listen(8080, function () {
  console.log('Zadatak 3 radi na http://localhost:8080');
});
