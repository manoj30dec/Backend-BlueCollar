// import app from "./app.ts"
import app from "./app.js";
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on por ${PORT}`);
});
