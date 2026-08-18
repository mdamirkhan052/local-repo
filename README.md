# Library Management System — Backend (Node.js, MVC structure)

Wahi backend jo pehle ek single `server.js` file mein tha, ab proper
**layers** mein alag-alag files mein baanta hua hai — jaisa real-world
Node.js projects mein hota hai. Koi `npm install` nahi chahiye (zero
dependencies, sirf Node ke built-in `node:http` aur `node:sqlite`).

## Folder structure aur har layer ka kaam

```
library-management-system/
├── config/
│   └── database.js         -> DB connection banata hai + tables create karta hai
├── models/
│   ├── bookModel.js         -> "books" table se SEEDHA baat karta hai (SQL yahan)
│   ├── memberModel.js       -> "members" table se SEEDHA baat karta hai
│   └── issueModel.js        -> "issues" table se SEEDHA baat karta hai
├── controllers/
│   ├── bookController.js    -> request padhta hai, validate karta hai,
│   │                           model ko bulata hai, response bhejta hai
│   ├── memberController.js  -> (same, members ke liye)
│   └── issueController.js   -> issue/return ka business logic
│                                (book + member + issue teeno model use karta hai)
├── routes/
│   ├── bookRoutes.js        -> "GET /books kis controller function ko jaaye" -- bas itna
│   ├── memberRoutes.js
│   ├── issueRoutes.js
│   └── index.js             -> teeno route files ko jodta hai
├── utils/
│   └── helpers.js           -> chhote reusable functions (JSON bhejna, body padhna, date)
├── server.js                -> sirf server start karta hai, route table use karta hai
└── package.json
```

### Ek line mein har layer ka "why"

| Layer       | Ye kya jaanta hai                          | Ye kya NAHI jaanta          |
|-------------|---------------------------------------------|-------------------------------|
| **Model**       | SQL query kaise likhni hai                | HTTP, request, response       |
| **Controller**  | Request ko kaise samjhein, kya response bhejein | Raw SQL kaise likhte hain |
| **Route**       | Kaunsa URL kis controller ko jaaye        | Andar business logic kya hai  |

**Fayda**: agar kal database SQLite se Postgres badalna ho, to sirf
`models/` badalne honge — controllers/routes ko chhuna bhi nahi padega.
Agar kisi route ka URL badalna ho, to sirf `routes/` file badlegi.
Har cheez apni jagah par hai, isliye dhundna aur badalna aasan hai.

## Requirement

Node.js v22.5 ya usse naya version (`node --version` se check karo) —
`node:sqlite` ke liye chahiye.

## Run kaise karein

```bash
node server.js
```
ya
```bash
npm start
```

Server: **http://127.0.0.1:5000** (pehli baar chalane par `library.db` khud ban jayegi)

## API Endpoints (pehle jaisa hi)

| Method | URL                     | Kaam                                  |
|--------|-------------------------|-----------------------------------------|
| GET    | `/`                     | Server check                            |
| POST   | `/books`                | Nayi kitaab add karo                    |
| GET    | `/books`                | Saari kitaabein                         |
| GET    | `/books/search?q=..`    | Search                                  |
| GET    | `/books/<id>`           | Ek kitaab                               |
| PUT    | `/books/<id>`           | Update                                  |
| DELETE | `/books/<id>`           | Delete (agar history hai to 409 error)  |
| POST   | `/members`              | Naya member                             |
| GET    | `/members`              | Saare members                           |
| GET    | `/members/<id>`         | Ek member                               |
| DELETE | `/members/<id>`         | Delete (agar history hai to 409 error)  |
| POST   | `/issue`                | Kitaab issue karo                       |
| POST   | `/return`               | Kitaab return karo                      |
| GET    | `/issues`               | Poori history                           |
| GET    | `/issues/member/<id>`   | Member ki history                       |

## Ek zaroori note: delete par 409 error kyun aa sakta hai

Agar kisi member ne kabhi koi kitaab issue ki hai (chahe wapas kar bhi
di ho), to us member ko delete karne par ek **409 error** milega —
same kisi aisi book ke liye jiski issue history ho. Ye database khud
rok raha hai (`FOREIGN KEY constraint`), taaki purana issue/return
record kisi "bhoot" member/book ko point na kare aur history saaf
rahe. Ye jaan-bujh kar rakha gaya hai, bug nahi hai.

## Test karne ke liye

```bash
curl -X POST http://127.0.0.1:5000/books \
  -H "Content-Type: application/json" \
  -d '{"title": "The Alchemist", "author": "Paulo Coelho", "copies": 3}'

curl -X POST http://127.0.0.1:5000/members \
  -H "Content-Type: application/json" \
  -d '{"name": "Rahul Sharma", "email": "rahul@example.com"}'

curl -X POST http://127.0.0.1:5000/issue \
  -H "Content-Type: application/json" \
  -d '{"book_id": 1, "member_id": 1}'
```
