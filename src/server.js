require('dotenv').config();
require('reflect-metadata');

const createContainer = require('./container');
const createApp = require('./app');
const prepareNext = require('./next-handler');

async function bootstrap() {
  try {
    const container = await createContainer();
    const app = createApp(container);

    // 🔥 Next derrière Express (TOUJOURS après les routes)
    await prepareNext(app);

    const PORT = process.env.PORT_APP || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Fullstack app running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('🔥 Fatal startup error');
    console.error(err);
    process.exit(1);
  }
}

bootstrap();

module.exports = bootstrap;
