"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Activity_1 = __importDefault(require("../models/Activity"));
const Leaderboard_1 = __importDefault(require("../models/Leaderboard"));
const Team_1 = __importDefault(require("../models/Team"));
const User_1 = __importDefault(require("../models/User"));
const Workout_1 = __importDefault(require("../models/Workout"));
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        await Promise.all([
            User_1.default.deleteMany({}),
            Team_1.default.deleteMany({}),
            Activity_1.default.deleteMany({}),
            Leaderboard_1.default.deleteMany({}),
            Workout_1.default.deleteMany({}),
        ]);
        const users = await User_1.default.insertMany([
            {
                name: 'Ada Chen',
                email: 'ada.chen@example.com',
                role: 'admin',
                fitnessGoal: 'Improve endurance',
            },
            {
                name: 'Mina Patel',
                email: 'mina.patel@example.com',
                role: 'member',
                fitnessGoal: 'Build strength',
            },
            {
                name: 'Leo Grant',
                email: 'leo.grant@example.com',
                role: 'member',
                fitnessGoal: 'Stay consistent',
            },
        ]);
        await Team_1.default.insertMany([
            {
                name: 'Velocity Squad',
                description: 'A fast-paced running and cycling team',
                members: users.slice(0, 2).map((user) => user._id.toString()),
                focus: 'endurance',
            },
            {
                name: 'Strength Collective',
                description: 'A weightlifting and recovery-focused group',
                members: [users[2]._id.toString()],
                focus: 'strength',
            },
        ]);
        await Activity_1.default.insertMany([
            {
                userId: users[0]._id.toString(),
                type: 'run',
                durationMinutes: 32,
                date: '2026-07-10',
                notes: 'Morning jog around the park',
            },
            {
                userId: users[1]._id.toString(),
                type: 'strength',
                durationMinutes: 45,
                date: '2026-07-09',
                notes: 'Upper body and core workout',
            },
            {
                userId: users[2]._id.toString(),
                type: 'mobility',
                durationMinutes: 20,
                date: '2026-07-08',
                notes: 'Recovery flow session',
            },
        ]);
        await Leaderboard_1.default.insertMany([
            {
                userId: users[0]._id.toString(),
                name: 'Ada Chen',
                score: 982,
                streak: 7,
            },
            {
                userId: users[1]._id.toString(),
                name: 'Mina Patel',
                score: 947,
                streak: 5,
            },
            {
                userId: users[2]._id.toString(),
                name: 'Leo Grant',
                score: 901,
                streak: 3,
            },
        ]);
        await Workout_1.default.insertMany([
            {
                title: 'Tempo Run',
                description: 'A structured interval run for endurance',
                durationMinutes: 35,
                difficulty: 'intermediate',
                focus: 'cardio',
            },
            {
                title: 'Power Lift',
                description: 'Full-body strength circuit',
                durationMinutes: 50,
                difficulty: 'advanced',
                focus: 'strength',
            },
            {
                title: 'Mobility Reset',
                description: 'Short flexibility and recovery routine',
                durationMinutes: 20,
                difficulty: 'beginner',
                focus: 'recovery',
            },
        ]);
        console.log('Seeded users, teams, activities, leaderboard, and workouts');
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
