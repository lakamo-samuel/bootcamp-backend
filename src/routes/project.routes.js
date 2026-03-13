import { Router } from "express";
import {
  addMembersToProject,
  createProject,
  deleteMember,
  getProjects,
  getProjectById,
  getProjectMembers,
  updateProject,
  deleteProject,
  updateMemberRole,
} from "../controllers/project.controllers.js";

import { validate } from "../middlewares/validator.middleware.js";

import {
  createProjectValidator,
  addMembertoProjectValidator,
} from "../validators/index.js";

import {
  verifyJWT,
  validateProjectPermission,
} from "../middlewares/auth.middleware.js";

import { AvailableUserRole, UserRolesEnum } from "../utils/constants.js";

const router = Router();

router.use(verifyJWT);

// GET all projects
router.get("/", getProjects);

// CREATE project
router.post("/", createProjectValidator(), validate, createProject);

// GET project by id
router.get(
  "/:projectId",
  validateProjectPermission(AvailableUserRole),
  getProjectById,
);

// UPDATE project
router.put(
  "/:projectId",
  validateProjectPermission([UserRolesEnum.ADMIN]),
  createProjectValidator(),
  validate,
  updateProject,
);

// DELETE project
router.delete(
  "/:projectId",
  validateProjectPermission([UserRolesEnum.ADMIN]),
  deleteProject,
);

// GET project members
router.get(
  "/:projectId/members",
  validateProjectPermission(AvailableUserRole),
  getProjectMembers,
);

// ADD member to project
router.post(
  "/:projectId/members",
  validateProjectPermission([UserRolesEnum.ADMIN]),
  addMembertoProjectValidator(),
  validate,
  addMembersToProject,
);

// UPDATE member role
router.put(
  "/:projectId/members/:userId",
  validateProjectPermission([UserRolesEnum.ADMIN]),
  updateMemberRole,
);

// REMOVE member
router.delete(
  "/:projectId/members/:userId",
  validateProjectPermission([UserRolesEnum.ADMIN]),
  deleteMember,
);

export default router;
