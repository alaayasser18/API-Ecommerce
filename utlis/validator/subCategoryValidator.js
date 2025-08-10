const slugify = require('slugify');
const { check, body } = require('express-validator');
const validatorMiddlware = require('../../middlewares/validatorMiddleware')


exports.getSubCategoryValidator = [
    check('id').isMongoId().withMessage('Invalid Subcategory id format'),
    validatorMiddlware,
];



exports.createSubCategoryValidator = [
    check('name')
        .notEmpty()
        .withMessage('SubCategory Required')
        .isLength({ min: 3 })
        .withMessage('Too short Subcategory name')
        .isLength({ max: 32 })
        .withMessage('Too long SubCategory name'),
    check('category')
        .notEmpty()
        .withMessage('subcategory must be belong to category')
        .isMongoId().withMessage('Invalid Category id format'),
    body('title')
        .optional()
        .custom((val, { req }) => {
            req.body.slug = slugify(val);
            return true;
        }),
    validatorMiddlware,
];


exports.updateSubCategoryValidator = [
    check('id').isMongoId().withMessage('Invalid SubCategory id format'),
    body('title')
        .optional()
        .custom((val, { req }) => {
            req.body.slug = slugify(val);
            return true;
        }),
    validatorMiddlware,
];


exports.deleteSubCategoryValidator = [
    check('id').isMongoId().withMessage('Invalid SubCategory id format'),
    validatorMiddlware,
];

