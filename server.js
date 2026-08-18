/**
 * SERVER (entry point)
 * ======================
 * Ye file ab bahut chhoti hai kyunki poora kaam alag layers mein
 * baant diya hai:
 *   routes/      -> URL ka naksha (kaunsa URL kis controller ko jaaye)
 *   controllers/ -> request samjho, model bulao, response bhejo
 *   models/      -> sirf database se baat karna
 *   config/      -> database connection + tables banana
 *   utils/       -> chhote helper functions
 *
 * Iska kaam sirf: server start karna, aur har request ko route
 * table se match karke sahi controller tak pahunchana.
 */

const http = require('node:http');
const { initDB } = require('./config/database');
const { sendJSON, parseBody } = require('./utils/helpers');
const routeTable = require('./routes/index');

const PORT = 5000;

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  try {
    for (const [method, pattern, handler, paramNames] of routeTable) {
      if (req.method !== method) continue;
      const match = url.pathname.match(pattern);
      if (!match) continue;

      const params = {};
      paramNames.forEach((name, i) => (params[name] = match[i + 1]));

      const body = ['POST', 'PUT'].includes(method) ? await parseBody(req) : {};
      return handler(res, body, params, url.searchParams);
    }

    sendJSON(res, 404, { error: 'Route nahi mili' });
  } catch (err) {
    sendJSON(res, 500, { error: 'Server error', details: err.message });
  }
});

initDB();
server.listen(PORT, () => {
  console.log(`Library Management System (Node.js) chalu ho gaya -> http://127.0.0.1:${PORT}`);
});
