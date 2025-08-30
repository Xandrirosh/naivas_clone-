import addressModel from '../models/addressModel.js'
import userModel from '../models/userModel.js'

export const addAddress = async (req, res) => {
    try {
        const userId = req.userId // middleware
        const { address_line, city, state, pincode, country, mobile } = req.body

        const createAddress = new addressModel({
            address_line,
            city,
            state,
            pincode,
            country,
            mobile,
            userId: userId
        })

        const saveAddress = await createAddress.save()

        const addUserAddressId = await userModel.findByIdAndUpdate(userId, {
            $push: {
                address_details: saveAddress._id
            }
        })

        return res.json({
            message: 'Address created successfully',
            error: false,
            success: true,
            data: saveAddress
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

export const getAddress = async (req, res) => {
    try {
        const userId = req.userId // middleware auth
        const data = await addressModel.find({ userId: userId }).sort({ createdAt: -1 })
        return res.json({
            message: 'list of address',
            error: false,
            success: true,
            data: data
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

export const updateAddress = async (req, res) => {
    try {
        const userId = req.userId // middleware auth
        const { _id, address_line, city, state, pincode, country, mobile } = req.body

        const updateAddress = await addressModel.updateOne({ _id: _id, userId: userId }, {
            address_line,
            city,
            state,
            pincode,
            country,
            mobile,
        })

        return res.json({
            message: 'Address updated successfully',
            error: false,
            success: true,
            data: updateAddress
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

export const deleteAddress = async (req, res) => {
    try {
        const userId = req.userId // middleware auth
        const { _id } = req.body

        const disableAddress = await addressModel.updateOne({_id : _id, userId},{
            status : false
        })

        return res.json({
            message: 'Address removed successfully',
            error: false,
            success: true,
            data: disableAddress
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}