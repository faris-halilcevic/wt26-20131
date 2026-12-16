const express = require('express');
const app = express();

const ponude = [
  { id: '1', naziv: 'Osnovni paket', cijena: 100 },
  { id: '2', naziv: 'Standardni paket', cijena: 250 },
  { id: '3', naziv: 'Premium paket', cijena: 500 },
  { id: '4', naziv: 'Poslovni paket', cijena: 800 }
];

// Staticka ruta je registrirana prije parametarske rute kako bi
// "izvjestaj" uvijek bio prepoznat kao izvjestaj, a ne kao :id.
app.get('/ponude/izvjestaj', function (req, res) {
  const ukupnaVrijednost = ponude.reduce(function (suma, ponuda) {
    return suma + ponuda.cijena;
  }, 0);

  res.json({
    ukupan_broj_ponuda: ponude.length,
    ukupna_vrijednost: ukupnaVrijednost
  });
});

app.get('/ponude/:id', function (req, res) {
  const ponuda = ponude.find(function (stavka) {
    return stavka.id === req.params.id;
  });

  if (!ponuda) {
    return res.status(404).json({ greska: 'Ponuda nije pronađena.' });
  }

  res.json(ponuda);
});

app.listen(8080, function () {
  console.log('Zadatak 2 radi na http://localhost:8080');
});
