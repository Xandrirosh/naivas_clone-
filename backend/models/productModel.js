import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    name: {
        type: String
    },
    image: {
        type: Array,
        default: []
    },
    category: [
        {
            type: mongoose.Schema.ObjectId,
            ref: 'Category'
        }
    ],
    sub_category: [
        {
            type: mongoose.Schema.ObjectId,
            ref: 'Sub_category'
        }
    ],
    unit: {
        type: String,
        default: ''
    },
    stock: {
        type: Number,
        default: null
    },
    price: {
        type: Number,
        default: null
    },
    discount: {
        type: Number,
        default: null
    },
    description: {
        type: String,
        default: ''
    },
    more_details: {
        type: Object,
        default: {}
    },
    publish: {
        type: Boolean,
        default: true
    }

}, {
    timestamps: true
})

//create a text index
productSchema.index({
    name: 'text',
    description: 'text'
}, {
    weights: { name: 10, description: 5 }
})

const productModel = mongoose.model('Product', productSchema)

export default productModel