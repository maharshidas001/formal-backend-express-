import { Router } from "express";
import { ENV_CONF } from "../utils/env.js";

const homeRouter = Router();

homeRouter.get('/', (req, res) => {
  res.status(200).json({
    status: 200,
    message: `Welcome to ${ENV_CONF.name} Server Home.`,
    success: true,
  });
});

homeRouter.get('/api', (req, res) => {
  res.status(200).json({
    status: 200,
    message: `Welcome to ${ENV_CONF.name} Server API.`,
    success: true,
  });
});

homeRouter.get('/api/v1', (req, res) => {
  res.status(200).json({
    status: 200,
    message: `Welcome to ${ENV_CONF.name} Server API v1.`,
    success: true,
  });
});

export default homeRouter;