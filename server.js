const http = require("http");
const { MongoClient } = require("mongodb");

let db;
const connectionString = 
"mongodb+srv://izzatillomurodilloev_db_user:4fW9ExpdvkovuYOw@cluster0.bjhoonz.mongodb.net/";

MongoClient.connect(
    connectionString,
    { 
      useNewUrlParser: true, 
      useUnifiedTopology: true
    },
    function (err, client) {
        if (err) {
            console.error("ERROR on connection MongoDB", err);
        } else {
            console.log("MongoDB connection succeed");
            //console.log(client);
            module.exports = client;
            const app = require("./app");
            const server = http.createServer(app);

            let PORT = 3000;
            server.listen(PORT, function () {
                console.log(
                    `The server is running successfully on port: ${PORT}, http://localhost:${PORT}`
                );
            });
        }
    }
);
