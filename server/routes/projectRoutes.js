import {Router} from "express";
import { createProject, deleteProject, getProject, getPublicProject, listProjects, publishProject, updateProjectFiles } from "../controllers/projectController";
import { authMiddleware } from "../middleware/authMiddleware";

const projectRouter = Router();

projectRouter.get("public/:id", getPublicProject)

projectRouter.use(authMiddleware)

projectRouter.post("/",createProject)
projectRouter.get("/",listProjects)
projectRouter.post("/:id",getProject)
projectRouter.delete("/:id", deleteProject)
projectRouter.put("/:id/files", updateProjectFiles)
projectRouter.post("/:id/publish", publishProject)

export default projectRouter;