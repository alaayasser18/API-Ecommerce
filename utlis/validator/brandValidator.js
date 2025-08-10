const slugify = require('slugify');
const { check, body } = require('express-validator');
const validatorMiddlware = require('../../middlewares/validatorMiddleware')

exports.getBrandValidator = [
    check('id').isMongoId().withMessage('Invalid Brand id format'),
    validatorMiddlware,
];



exports.createBrandValidator = [
    check('name')
        .notEmpty()
        .withMessage('Brand Required')
        .isLength({ min: 3 })
        .withMessage('Too short Brand name')
        .isLength({ max: 32 })
        .withMessage('Too long Brand name')
        .custom((val, { req }) => {
            req.body.slug = slugify(val);
            return true;
        }),
    validatorMiddlware,
];


exports.updateBrandValidator = [
    check('id').isMongoId().withMessage('Invalid Brand id format'),
    body('title')
        .optional()
        .custom((val, { req }) => {
            req.body.slug = slugify(val);
            return true;
        }),
    validatorMiddlware,
];


exports.deleteBrandValidator = [
    check('id').isMongoId().withMessage('Invalid Brand id format'),
    validatorMiddlware,
];

