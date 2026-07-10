"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const User_1 = __importDefault(require("../models/User"));
const router = (0, express_1.Router)();
router.get('/', async (_req, res) => {
    const users = await User_1.default.find({});
    res.json(users);
});
router.post('/', async (req, res) => {
    const user = await User_1.default.create(req.body);
    res.status(201).json(user);
});
router.get('/:id', async (req, res) => {
    const user = await User_1.default.findById(req.params.id);
    if (!user) {
        res.status(404).json({ message: 'User not found' });
        return;
    }
    res.json(user);
});
exports.default = router;
