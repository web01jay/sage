const router = require('express').Router();
const { signUpController, loginController } = require('../controller/user.controller');

router.get('/', (req, res) => {
    res.send('User Routes are working');
});
router.post('/register', signUpController);
router.post('/login', loginController);

module.exports = router;