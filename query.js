app.get("/search", (req, res) => {
    const {name} = req.query;

    const result = users.filter(u =>
        u.name.toLowerCase().includes(name.toLowerCase())
    );
    res.status(200).json(result)
})