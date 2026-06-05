/**
 * @swagger
 * /api/auth/verify-code:
 *   post:
 *     summary: Vérification du code reçu par email
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, code]
 *             properties:
 *               email:
 *                 type: string
 *               code:
 *                 type: string
 *     responses:
 *       200:
 *         description: Compte activé
 *       400:
 *         description: Code erroné ou email introuvable
 */



const userModel = require('../../models/user.model');
const bcrypt = require('bcryptjs');

module.exports = async function handler(req, res) {
    const { email, code } = req.body;

    try {
        const userEmail = await userModel.findOne({ email });
        if (!userEmail) return res.status(400).send('Donnée indisponible !');

        if (bcrypt.compareSync(code, userEmail.code)) {
            await userEmail.updateOne({
                email_verified: true,
                email_verified_at: Date.now()
            });
            return res.status(200).send('Compte Activé avec Succès !');
        } else {
            return res.status(400).send('Code Erroné !');
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
