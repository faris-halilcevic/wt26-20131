const http = require('http');
const fs = require('fs');
const path = require('path');

http.createServer(function (req, res) {
  if (req.method !== 'GET') {
    res.writeHead(405, { Allow: 'GET', 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Dozvoljena je samo GET metoda.');
    return;
  }

  fs.readFile(path.join(__dirname, 'imenik.txt'), function (err, data) {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ greska: 'Čitanje imenika nije uspjelo.' }));
      return;
    }

    const imenik = data.toString('utf-8')
      .split(/\r?\n/)
      .filter(function (linija) { return linija.trim() !== ''; })
      .map(function (linija) {
        const polja = linija.split(',');
        return {
          ime: polja[0],
          prezime: polja[1],
          adresa: polja[2],
          broj_telefona: polja[3]
        };
      });

    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(imenik));
  });
}).listen(8080, function () {
  console.log('Server radi na http://localhost:8080');
});
