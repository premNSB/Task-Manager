import Project from "../models/project.model.js";

export const checkProjectAccess = async (req, res, next) => {

    try {

        const project = await Project.findById(req.params.id);

        if(!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        const isMember = project.members.some(
            (memberId) => 
                memberId.toString() === req.user._id.toString()
        );

        const isCreator = project.createdBy.toString() === req.user._id.toString();

        
        if(!isMember && !isCreator) {
            return res.status(403).json({
                message: "Access denied",
            });
        }


        next();
        

    }

    catch(error) {

        res.status(500).json({
            message: error.message,
        });
    }
};
