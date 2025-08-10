const slugify = require('slugify');
const { check, body } = require('express-validator');
const validatorMiddlware = require('../../middlewares/validatorMiddleware')

exports.getCategoryValidator = [
    check('id').isMongoId().withMessage('Invalid category id format'),
    validatorMiddlware,
];



exports.createCategoryValidator = [
    check('name')
        .notEmpty()
        .withMessage('Category Required')
        .isLength({ min: 3 })
        .withMessage('Too short category name')
        .isLength({ max: 32 })
        .withMessage('Too long category name')
        .custom((val, { req }) => {
            req.body.slug = slugify(val);
            return true;
        }),
    validatorMiddlware,
];


exports.updateCategoryValidator = [
    check('id').isMongoId().withMessage('Invalid category id format'),
    body('title')
        .optional()
        .custom((val, { req }) => {
            req.body.slug = slugify(val);
            return true;
        }),
    validatorMiddlware,
];


exports.deleteCategoryValidator = [
    check('id').isMongoId().withMessage('Invalid category id format'),
    validatorMiddlware,
];

