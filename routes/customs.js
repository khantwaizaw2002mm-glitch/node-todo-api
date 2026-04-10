var express = require('express');
var router = express.Router();
router.get('/', (req, res,next) => {
    return res.json({
        message: 'Custom Route'
    });
});
router.get('/about', (req, res,next
    ) => {
    return res.json({
        message: 'Custom Route/about'
    });
});
router.get('/random.text', (req, res,next) => {
    return res.send('Random Text');
});
router.get('/ab?cd', (req, res,next) => {
    return res.send('ab?cd');
});
module.exports = router;