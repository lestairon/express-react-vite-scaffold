import { app } from "./app";

const port = process.env.BACKPORT ?? '8080';

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
