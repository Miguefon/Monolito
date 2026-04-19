require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const connectDB = require("./app/infrastructure/config/mongoose");
const AuthRoutes = require("./app/presentation/routes/authRoutes");
const ComentarioRoutes = require("./app/presentation/routes/comentarioRoutes");
const UsuarioRoutes = require("./app/presentation/routes/usuarioRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use("/auth", AuthRoutes);
app.use("/comentario", ComentarioRoutes);
app.use("/usuario", UsuarioRoutes);
app.use("/uploads", express.static("uploads"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});