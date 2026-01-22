const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const nextApp = next({ dev });
const handle = nextApp.getRequestHandler();

async function prepareNext(app) {
  await nextApp.prepare();

  // Toutes les routes NON Express vont vers Next
  app.all('*', (req, res) => {
    return handle(req, res);
  });
}

module.exports = prepareNext;
