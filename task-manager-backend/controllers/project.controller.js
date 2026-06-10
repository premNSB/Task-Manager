import Project from "../models/project.model.js";
import Activity from "../models/activity.model.js";


// create porject 

export const createProject = async(req,res) => {
    try {

        const { name, description } = req.body;

        const project = await Project.create({
            name,
            description,
            createdBy: req.user._id,
            members: [req.user._id],
        });

        res.status(201).json(project);

    }

    catch(error){

        res.status(500).json({
            message: error.message,
        });

    }

};

// add members

export const addMembers = async (req,res) => {

    try {

        const { members } = req.body;

        const project = await Project.findById(req.params.id);

        if (!project){

            return res.status(404).json({
                message: "Project not found",
            });
        }

        project.members.push(...members);

        await project.save();

        const updatedProject = 
            await Project.findById(project._id)
            .populate("members","name email role")
            .populate("createdBy", "name email");


        res.json(updatedProject);
   
    }

    catch (error) {
        res.status(500).json({
            message: error.meesage,
        });
    }

};

// get my projects

export const getMyProjects = async (req,res) => {
    try {
        
        const projects = await Project.find({
            members: req.user._id,
        })
        .populate("members","name email role")
        .populate("createdBy", "name email");

        res.json(projects);
    }

    catch (error){
        res.status(500).json({
            message: error.message,
        });
    }

};

// get single project

export const getSingleProject = async (req,res) => {
    try {
        const project = await Project.findById(req.params.id)
        .populate("members","name email role")
        .populate("createdBy","name email");

        if(!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        res.json(project);
    }

    catch (error) {
        res.status(500).json({
        message: error.message,     
        });
    }

};

// get project activities

export const getProjectActivities = async (req, res) => {

  try {

    const activities =
      await Activity.find({
        project: req.params.id,
      })
      .populate(
        "user",
        "name"
      )
      .sort({
        createdAt: -1,
      });

    res.json(
      activities
    );

  }

  catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};
