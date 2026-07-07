function routeCheck (req, res, next) {
    res.status(404).send('Page not found');
    res.json({ error: 'Page not found',
        message: 'The page you are looking for does not exist.'
    });
}

module.exports = {
    routeCheck
};