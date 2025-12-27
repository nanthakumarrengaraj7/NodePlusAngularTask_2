const registerModel = require("../models/resgisterModel");

exports.register = async (req, res) => {
    const { name, email, password } = req.body;

    const userExist = await registerModel.findOne({ email });

    if (userExist) {
        return res.status(400).json({ message: 'User already registered!' })
    }

    await registerModel.create({ name, email, password });
    res.status(200).json({ message: 'registered Successfully' })
}

exports.login = async (req, res) => {
    const { email, password } = req.body;

    const user = await registerModel.findOne({ email, password });

    if (!user) {
        return res.status(404).json({ message: 'Invalid Credentials' })
    }

    res.status(200).json({ message: 'Login Successfully' });
}

exports.getRegisteredUser = async (req, res) => {
    const regData = await registerModel.find();

    if (regData.length === 0) {
        return res.status(404).json({ message: 'No Registered Users' })
    }

    res.status(201).json(regData);
}