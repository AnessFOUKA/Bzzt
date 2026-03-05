const express = require('express');
const router = express.Router();
const { getPlayers, createPlayer, getDisplayName } = require('../controllers/playerController');
const { authenticate, authorize } = require('../middleware/auth');

// Récupérer tous les joueurs
router.get('/', authenticate, authorize(['admin']), getPlayers);

// Créer un joueur
router.post('/createPlayer', authenticate, authorize(['admin', 'player']), createPlayer);
router.post('/createDisplayName', authenticate, authorize(['admin', 'player']), getDisplayName);

module.exports = router;