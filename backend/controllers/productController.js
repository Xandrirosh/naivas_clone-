import productModel from "../models/productModel.js";

export const createProduct = async (req, res) => {
    try {
        const {
            name,
            image,
            category,
            sub_category,
            unit,
            stock,
            price,
            discount,
            description,
            more_details,
        } = req.body
        if (!name || !image[0] || !category[0] || !sub_category[0] || !unit || !price || !description) {
            return res.status(400).json({
                message: 'Enter required fields',
                error: true,
                success: false
            })
        }

        const product = new productModel({
            name,
            image,
            category,
            sub_category,
            unit,
            stock,
            price,
            discount,
            description,
            more_details,
        })

        const saveProduct = await product.save()
        return res.status(201).json({
            message: 'product created successfully',
            error: false,
            success: true,
            data: saveProduct
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}

export const getProduct = async (req, res) => {
    try {
        let { page, limit, search } = req.body

        if (!page) {
            page = 2
        }
        if (!limit) {
            limit = 10
        }

        const query = search ? {
            $text: {
                $search: search
            }
        } : {}

        const skip = (page - 1) * limit

        const [data, totalCount] = await Promise.all([
            productModel
                .find(query)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .populate('category')
                .populate('sub_category'),
            productModel.countDocuments(query)
        ]);

        return res.json({
            message: 'product data',
            error: false,
            success: true,
            totalCount: totalCount,
            totalNoPage: Math.ceil(totalCount / limit),
            data: data
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}

export const getProductByCategory = async (req, res) => {
    try {
        const { id } = req.body
        if (!id) {
            return res.status(400).json({
                message: 'provide category id',
                error: true,
                success: false
            })
        }
        const product = await productModel.find({
            category: { $in: id }
        }).limit(15)
        return res.json({
            message: 'category product list',
            error: false,
            success: true,
            data: product
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}

export const getProductByCategoryAndSubCategory = async (req, res) => {
    try {
        const { categoryId, subCategoryId, page, limit } = req.body
        if (!categoryId || !subCategoryId) {
            return res.status(400).json({
                message: 'provide category and sub category id',
                error: true,
                success: false
            })
        }
        if (!page) {
            page = 1
        }
        if (!limit) {
            limit = 10
        }
        const query = {
            category: { $in: categoryId },
            sub_category: { $in: subCategoryId }
        }
        const skip = (page - 1) * limit

        const [data, dataCount] = await Promise.all([
            productModel.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
            productModel.countDocuments(query)
        ])

        return res.json({
            message: 'category and sub category product list',
            error: false,
            success: true,
            data: data,
            totalCount: dataCount,
            limit: limit,
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });

    }
}

export const getProductDetails = async (req, res) => {
    try {
        const { productId } = req.body
        if (!productId) {
            return res.status(400).json({
                message: 'provide product id',
                error: true,
                success: false
            })
        }
        const product = await productModel.findOne({ _id: productId })
        if (!product) {
            return res.status(404).json({
                message: 'product not found',
                error: true,
                success: false
            })
        }
        return res.json({
            message: 'product details',
            error: false,
            success: true,
            data: product
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });

    }
}

export const updateProductDetails = async (req, res) => {
    try {
        const { _id } = req.body

        if (!_id) {
            return res.status(400).json({
                message: 'provide product _id',
                error: true,
                success: false
            })
        }

        const updateProduct = await productModel.updateOne({ _id: _id }, {
            ...req.body
        })

        return res.json({
            message: 'updated successfully',
            error: false,
            success: true,
            data: updateProduct
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}

export const deleteProductDetails = async (req, res) => {
    try {
        const { _id } = req.body

        if (!_id) {
            return res.status(400).json({
                message: 'provide product _id',
                error: true,
                success: false
            })
        }
        const deleteProduct = await productModel.deleteOne({ _id: _id })
        return res.json({
            message: 'Deleted successfully',
            error: false,
            success: true,
            data: deleteProduct
        })
    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}

export const searchProduct = async (req, res) => {
    try {
        let { search, page, limit } = req.body

        if (!page) {
            page = 1
        }

        if (!limit) {
            limit = 12
        }

        const query = search ? {
            $text: {
                $search: search
            }
        } : {}
        const skip = (page - 1) * limit

        const [data, dataCount] = await Promise.all([
            productModel
                .find(query)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit)
                .populate('category')
                .populate('sub_category'),
            productModel.countDocuments(query)
        ]);

        return res.json({
            message: 'product data',
            error: false,
            success: true,
            data: data,
            totalCount: dataCount,
            totalNoPage: Math.ceil(dataCount / limit),
            page: page,
            limit: limit
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || error,
            error: true,
            success: false,
        });
    }
}