const express = require('express');
const router = express.Router();
const moviesController = require('../controllers/moviesController');

// index
router.get('/', moviesController.index);

router.get('/:id', moviesController.show);

router.post('/', moviesController.create);

router.post('/:id/review', moviesController.createReview)

router.delete('/:id', moviesController.destroy);


module.exports = router;