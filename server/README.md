# server/ — intentionally empty

Per your request, this project was built **without a backend**. This folder is
a placeholder so the repo keeps the familiar MERN layout (`client/` + `server/`)
and is easy to extend later.

If/when you want to wire up a real backend (e.g. to actually send the contact
form somewhere, store leads in MongoDB, etc.), a typical setup looks like:

```
server/
  src/
    models/
      Enquiry.js        // Mongoose schema for contact form submissions
    routes/
      enquiries.js       // POST /api/enquiries
    index.js              // Express app entry point
  .env                     // MONGODB_URI, PORT, etc.
  package.json
```

Minimal Express + MongoDB starting point:

```js
// server/src/index.js
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

await mongoose.connect(process.env.MONGODB_URI);

app.post('/api/enquiries', async (req, res) => {
  // save req.body (name, phone, email, service, message) to MongoDB
  res.json({ ok: true });
});

app.listen(process.env.PORT || 5000);
```

On the client side, `src/components/Contact.jsx` currently submits via a
`mailto:` link. Swapping that for a real API call would mean replacing the
`window.location.href = 'mailto:...'` line with a `fetch('/api/enquiries', ...)`
call once this server exists.
