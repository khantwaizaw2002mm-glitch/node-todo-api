const mongoose = require('mongoose');
let Reviews = require ('../model/Review');
let Movies = require ('../model/Movie');

const getAllReview = async () =>{
    return Reviews.find();
}
const getReviewById = async (reviewid) =>{
    return Reviews.findById(reviewid).populate('moivie');
}
const getReviewByMovieId = async (movieId) =>{
    return Reviews.find({movie:movieId}).populate('movie');
}
const saveReview = async (review) =>{
    const newReview = new Reviews({
        movie: mongoose.Types.ObjectId(review.movie),
        rating: review.rating,
        review: review.review,
    });
    await newReview.save();
    return newReview.populate('movie');
}
const updateReview = async (reviewId,review) =>{
    review.movie = mongoose.Types.ObjectId(review.movie);
    const updateReview = await Reviews.findByIdAndUpdate(reviewId,review,{new: true});
    return updateReview.populate('movie');
}
const deleteReview = async (reviewId) =>{
    const deletedReview = await Reviews.findByIdAndDelete(reviewId);
    return deletedReview;
}
module.exports = {
    getAllReview,
    getReviewById,
    getReviewByMovieId,
    saveReview,
    updateReview,
    deleteReview,
}
