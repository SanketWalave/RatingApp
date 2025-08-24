import app from "./src/app.js";

app.listen(process.env.server_port, () => {
  console.log(`🚀 Server running on port ${process.env.server_port}`);
});
