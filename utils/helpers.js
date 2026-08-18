/**
 * UTILS / HELPERS
 * ================
 * Chhote-chhote reusable functions jo baar-baar kaam aate hain.
 * Inhe alag rakha hai taaki controllers ka code saaf rahe.
 */

// Response ko JSON banake bhejne ka shortcut
function sendJSON(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data, null, 2));
}

// POST/PUT request ka JSON body "chunks" mein aata hai,
// isliye pura data jama karke tabhi JSON.parse karte hain.
function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch (err) {
        reject(new Error('Invalid JSON body'));
      }
    });
    req.on('error', reject);
  });
}

function todayStr() {
  return new Date().toISOString().split('T')[0]; // "2026-08-18" jaisa format
}

function addDays(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
}

module.exports = { sendJSON, parseBody, todayStr, addDays };
