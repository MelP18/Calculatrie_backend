const userModel = require('../../models/user.model');
const bcrypt = require('bcryptjs');
const mail = require('../../config/mail');

const generateRandomCode = (length) => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let code = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * characters.length);
        code += characters.charAt(randomIndex);
    }
    return code;
};

module.exports = async function handler(req, res) {
    const { email } = req.body;

    try {
        const userData = await userModel.findOne({ email });
        if (!userData) return res.status(400).send('Donnée invalide !');

        const generateCode = generateRandomCode(10);
        const code = await bcrypt.hash(generateCode, 10);

        await userData.updateOne({ code });

        mail.to(email).send(
            "Réinitialisation du mot de passe",
            "Voici votre code de réinitialisation: " + generateCode
        );

        res.status(200).send('Code envoyé ! Veuillez consulter votre mail pour réinitialiser votre mot de passe');
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
