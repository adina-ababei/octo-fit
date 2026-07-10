import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface IWorkout extends Document {
  title: string;
  description: string;
  durationMinutes: number;
  difficulty: string;
  focus: string;
}

const workoutSchema = new Schema<IWorkout>({
  title: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  durationMinutes: { type: Number, required: true },
  difficulty: { type: String, required: true },
  focus: { type: String, required: true },
});

const Workout: Model<IWorkout> = mongoose.model<IWorkout>('Workout', workoutSchema);

export default Workout;
