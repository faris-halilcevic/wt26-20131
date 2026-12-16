const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const imenikPutanja = path.join(__dirname, 'imenik.txt');

app.use(express.urlencoded({ extended: true }));

app.get('/unos', function (req, res) {
  res.sendFile(path.join(__dirname, 'forma.html'));
});

app.post('/', function (req, res) {
  const tijelo = req.body;
  const novaLinija = [
    tijelo.ime,
    tijelo.prezime,
    tijelo.adresa,
    tijelo.broj_telefona
  ].join(',');

  fs.appendFile(imenikPutanja, novaLinija + '\r\n', function (err) {
    if (err) {
      return res.status(500).send('Upis u imenik nije uspio.');
    }

    fs.readFile(imenikPutanja, 'utf8', function (readErr, tekst) {
      if (readErr) {
        return res.status(500).send('Čitanje imenika nije uspjelo.');
      }

      const redovi = tekst
        .split(/\r?\n/)
        .filter(function (linija) { return linija.trim() !== ''; })
        .map(function (linija) {
          const polja = linija.split(',');
          return '<tr><td>' + escapeHtml(polja[0]) +
            '</td><td>' + escapeHtml(polja[1]) +
            '</td><td>' + escapeHtml(polja[2]) +
            '</td><td>' + escapeHtml(polja[3]) + '</td></tr>';
        })
        .join('');

      res.send('<!doctype html><html lang="bs"><head><meta charset="utf-8">' +
        '<title>Imenik</title></head><body><h1>Imenik</h1>' +
        '<table border="1"><thead><tr><th>Ime</th><th>Prezime</th>' +
        '<th>Adresa</th><th>Broj telefona</th></tr></thead><tbody>' +
        redovi + '</tbody></table><p><a href="/unos">Novi unos</a></p></body></html>');
    });
  });
});

function escapeHtml(vrijednost) {
  return String(vrijednost || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

app.listen(8080, function () {
  console.log('Zadatak 1 radi na http://localhost:8080');
});
