import cloudinary from '../config/cloudinary.js';

export const uploadImage = async (req, res) => {
    try {
        if (!req.file) { return res.status(400).json({ success: false, message: 'File not found' }); }
        const fileBase64 = req.file.buffer.toString('base64');
        const fileUrl = `data:${req.file.mimetype};base64,${fileBase64}`;
        const cloudinaryResult = await cloudinary.uploader.upload(fileUrl, { folder: 'direct_uploads' });
        return res.status(200).json({ success: true, message: 'Image upload success', url: cloudinaryResult.secure_url });
    } catch (error) {
        return res.status(500).json({ success: false, message: 'Kuch na kuch to garber heeee', error: error.message });
    }
};