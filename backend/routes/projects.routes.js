import express from 'express';
import Project from '../models/Project.js';

const router = express.Router();

// In-memory fallback
let projects = [];
let nextProjectId = 1;

// GET all projects
router.get('/', async (req, res) => {
  try {
    let allProjects;
    if (global.dbConnected) {
      allProjects = await Project.find().sort({ createdAt: -1 });
    } else {
      allProjects = projects.sort((a, b) => b.id - a.id);
    }
    res.status(200).json(allProjects);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching projects' });
  }
});

// GET project by ID
router.get('/:id', async (req, res) => {
  try {
    let project;
    if (global.dbConnected) {
      project = await Project.findOne({ _id: req.params.id });
    } else {
      project = projects.find(p => p.id === parseInt(req.params.id));
    }

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching project' });
  }
});

// POST create new project
router.post('/', async (req, res) => {
  try {
    const { title, subject, score, date, description } = req.body;

    if (!title || !subject || score === undefined || !date) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    let newProject;
    if (global.dbConnected) {
      newProject = new Project({
        title,
        subject,
        score: parseInt(score),
        date,
        description: description || ''
      });
      await newProject.save();
    } else {
      newProject = {
        id: nextProjectId++,
        title,
        subject,
        score: parseInt(score),
        date,
        description: description || ''
      };
      projects.push(newProject);
    }

    res.status(201).json(newProject);
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({ message: 'Error creating project', error: error.message });
  }
});

// PUT update project
router.put('/:id', async (req, res) => {
  try {
    const { title, subject, score, date, description } = req.body;

    let project;
    if (global.dbConnected) {
      project = await Project.findOne({ _id: req.params.id });
      if (!project) {
        return res.status(404).json({ message: 'Project not found' });
      }
      project.title = title || project.title;
      project.subject = subject || project.subject;
      project.score = score !== undefined ? parseInt(score) : project.score;
      project.date = date || project.date;
      project.description = description !== undefined ? description : project.description;
      await project.save();
    } else {
      const idx = projects.findIndex(p => p.id === parseInt(req.params.id));
      if (idx === -1) {
        return res.status(404).json({ message: 'Project not found' });
      }
      project = projects[idx];
      project.title = title || project.title;
      project.subject = subject || project.subject;
      project.score = score !== undefined ? parseInt(score) : project.score;
      project.date = date || project.date;
      project.description = description !== undefined ? description : project.description;
    }

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Error updating project' });
  }
});

// DELETE project
router.delete('/:id', async (req, res) => {
  try {
    let removed;
    if (global.dbConnected) {
      removed = await Project.findOneAndDelete({ _id: req.params.id });
    } else {
      const idx = projects.findIndex(p => p.id === parseInt(req.params.id));
      if (idx === -1) {
        removed = null;
      } else {
        removed = projects.splice(idx, 1)[0];
      }
    }

    if (!removed) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.status(200).json({ message: 'Project deleted successfully', project: removed });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting project' });
  }
});

export default router;
