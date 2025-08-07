import sub_categoryModel from '../models/sub_categoryModel.js'

export const createSubCategory = async (req, res) => {
    try {
        const { name, image, category } = req.body;

        if (!name && !image && !category[0]) {
            return res.status(400).json({
                message: 'All fields are required',
                error: true,
                success: false,
            });
        }

        const payload = {
            name,
            image,
            category
        };
        const newSubCategory = new sub_categoryModel(payload);

        const save = await newSubCategory.save();
        res.status(201).json({
            message: 'Sub-category created successfully',
            error: false,
            success: true,
            data: save
        });

    } catch (error) {
        res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}

export const getSubCategory = async (req, res) => {
    try {
        const subCategories = await sub_categoryModel.find().sort({ createdAt: -1 }).populate('category');
        res.status(200).json({
            message: 'Sub-categories fetched successfully',
            error: false,
            success: true,
            data: subCategories
        });
    } catch (error) {
        res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}

export const updateSubCategory = async (req, res) => {
    try {
        const {_id , name, image, category} = req.body
        const checkSubCategory = await sub_categoryModel.findById(_id)

        if(!checkSubCategory){
            return res.status(400).json({
                message:'check your _id',
                error: true,
                success: false
            })  
        }

        const updateSubCategory = await sub_categoryModel.findByIdAndUpdate(_id,{
            name,
            image,
            category
        })
        return res.status(200).json({
            message: 'Sub-category updated successfully',
            error: false,
            success: true,
            data: updateSubCategory
        });
    } catch (error) {
          res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}

export const deleteSubCategory = async (req, res) =>{
    try {
        const {_id} = req.body
        const deleteSubCategory= await sub_categoryModel.findByIdAndDelete(_id)

         return res.status(200).json({
            message: 'Sub-category delete successfully',
            error: false,
            success: true,
            data: deleteSubCategory
        });
    } catch (error) {
         res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}
