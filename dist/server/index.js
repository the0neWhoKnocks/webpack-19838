const { resolve } = require('node:path');
const polka = require('polka');
const sirv = require('sirv');
const shell = require('./shell');

const SERVER_PORT = +process.env.SERVER_PORT || 3000;
const app = polka();
const middleware = [
  sirv(resolve(__dirname, '../public'), { dev: true, etag: true }),
];

app
  .use(...middleware)
  .get('/', (req, res) => {
    res.end(shell());
  });

const server = require('node:http').createServer(app.handler);
server.listen(SERVER_PORT, (err) => {
  if (err) console.error('Error', err); 
  console.info(`\n  Server running at: http://localhost:${SERVER_PORT}`);
});