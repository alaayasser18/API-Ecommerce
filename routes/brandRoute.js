const express = require('express');
const {
     getBrandValidator,
     createBrandValidator,
     updateBrandValidator,
     deleteBrandValidator,
} = require('../utlis/validator/brandValidator');


const {
     getBrands,
     getBrand,
     createBrand,
     updateBrand,
     deleteBrand,

} = require('../services/brandServices');

const router = express.Router();

router
     .route('/')
     .get(getBrands)
     .post(
          createBrandValidator,
          createBrand
     );
router
     .route('/:id')
     .get(getBrandValidator, getBrand)
     .put(
          updateBrandValidator,
          updateBrand
     )
     .delete(
          deleteBrandValidator,
          deleteBrand
     );

module.exports = router;