const connection = require("../database/connection");

function index(req, res) {
    const sql = "SELECT * FROM movies";
    connection.query(sql, (err, results) => {
        if (err) {
            return res.status(500).send("Error retrieving movies");
        }
        res.json(results);
    });
}

function show(req, res) {
    const id = req.params.id;
    const sql = "SELECT * FROM movies INNER JOIN reviews ON reviews.movie_id = movies.id WHERE movies.id = ?";
    connection.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).send("Error retrieving movie");
        }
        if (results.length === 0) {
            return res.status(404).send("Movie not found");
        }
        res.json(results);
    });
}

function create(req, res) {
    const { title, director, genre, release_year, abstract, image } = req.body;
    console.log("data:", title, director, genre, release_year, abstract, image);
    const sql = "INSERT INTO movies (title, director, genre, release_year, abstract, image) VALUES (?, ?, ?, ?, ?, ?)";
    connection.query(sql, [title, director, genre, release_year, abstract, image], (err, results) => {
        if (err) {
            return res.status(500).send("Error creating movie");
        }
        res.status(201).json({ id: results.insertId, title, director, genre, release_year, abstract, image});
        })
}

function createReview(req,res) {
    const { movie_id, name, vote, text } = req.body;
    const sql = "INSERT INTO reviews (movie_id, name, vote, text) VALUES (?,?,?,?)";
    connection.query(sql, [movie_id, name, vote, text], (err, results) => {
        if (err) { 
            return res.status(500).send("Error creating review)") 
        }
    
        console.log("review created with data:", movie_id, name, vote, text);
        res.status(201).json({id: results.insertId, movie_id, name, vote, text });
    })
    
}

function destroy(req, res) {
    const id = req.params.id;
    const sql = "DELETE FROM movies WHERE id = ?";
    connection.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).send("Error deleting movie");
        }
        if (results.affectedRows === 0) {
            return res.status(404).send("Movie not found");
        }
        res.status(204).send();
    });
}

module.exports = {
    index,
    show,
    create,
    createReview,
    destroy
};
