import { createServer } from "./server";

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

createServer().then(app => {
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("Failed to start server:", err);
});
