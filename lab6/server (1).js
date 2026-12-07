const http = require('http');
const fs = require('fs');
const url = require('url');
const path = require('path');

const PODRAZUMIJEVANI_FORMAT = 'json';

function napraviSazetak(tekst) {
  const linije = tekst.split(/\r?\n/).filter(function (l) { return l.trim() !== ''; });
  const zapisi = linije.slice(1); // preskoči zaglavlje
  let sati = 0;
  let jedinice = 0;
  zapisi.forEach(function (linija) {
    const polja = linija.split(',');
    sati += Number(polja[1]) || 0;
    jedinice += Number(polja[2]) || 0;
  });
  return { broj_zapisa: zapisi.length, ukupno_sati: sati, ukupno_zavrsenih_jedinica: jedinice };
}

function uXml(sazetak) {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<sazetak>\n' +
    '  <broj_zapisa>' + sazetak.broj_zapisa + '</broj_zapisa>\n' +
    '  <ukupno_sati>' + sazetak.ukupno_sati + '</ukupno_sati>\n' +
    '  <ukupno_zavrsenih_jedinica>' + sazetak.ukupno_zavrsenih_jedinica + '</ukupno_zavrsenih_jedinica>\n' +
    '</sazetak>';
}

http.createServer(function (req, res) {
  const adresa = new url.URL(req.url, 'http://localhost');

  if (adresa.pathname !== '/sazetak') {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Ruta nije pronađena.');
    return;
  }
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Dozvoljena je samo GET metoda.');
    return;
  }

  const format = (adresa.searchParams.get('format') || PODRAZUMIJEVANI_FORMAT).toLowerCase();
  if (format !== 'json' && format !== 'xml') {
    res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ greska: 'Nepodržan format: "' + format + '". Podržani formati su json i xml.' }));
    return;
  }

  fs.readFile(path.join(__dirname, 'podaci.csv'), 'utf-8', function (err, tekst) {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ greska: 'Čitanje podataka nije uspjelo.' }));
      return;
    }
    const sazetak = napraviSazetak(tekst);
    if (format === 'xml') {
      res.writeHead(200, { 'Content-Type': 'application/xml; charset=utf-8' });
      res.end(uXml(sazetak));
    } else {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(sazetak));
    }
  });
}).listen(8080, function () {
  console.log('Server radi na http://localhost:8080');
});
