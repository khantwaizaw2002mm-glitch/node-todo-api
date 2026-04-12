var express = require('express');
var router = express.Router();
var reviews = require('./../controller/ReviewController');

router.get('/', reviews.getAllReview);
router.get('/:reviewId', reviews.getReviewById);
router.get('/:movieId',reviews.getReviewByMovieId );
router.post('/',reviews.saveReview);
router.put('/:reviewId',reviews.updateReview);
router.delete('/:reviewId',reviews.deleteReview);

module.exports = router;