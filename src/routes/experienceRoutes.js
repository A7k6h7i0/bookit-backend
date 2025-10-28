import express from 'express';
import { getAllExperiences, getExperienceById, createExperience } from '../controllers/experienceController.js';

const router = express.Router();

router.get('/', getAllExperiences);
router.get('/:id', getExperienceById);
router.post('/', createExperience);

export default router;
