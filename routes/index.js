const router = require('express').Router();

const UserRoutes = require('./user.routes.js');

router.use('/users', UserRoutes);

// router.get('/', (req, res) => {
//     res.send('Welcome to the API');
// });

module.exports = router;