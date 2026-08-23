const userModel = require('../../models/user.model');
const bcrypt = require('bcryptjs');

module.exports = async function handler(req, res) {
    const { email, code, password } = req.body;

    try {
        const userData = await userModel.findOne({ email });
        if (!userData) return res.status(400).send('Donnée invalide !');

        if (!bcrypt.compareSync(code, userData.code)) {
            return res.status(400).send('Code Erroné !');
        }

        const hashPassword = await bcrypt.hash(password, 10);
        await userData.updateOne({ password: hashPassword });

        res.status(200).send('Mot de passe réinitialisé avec succès !');
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
