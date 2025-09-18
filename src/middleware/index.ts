import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';

export function setupMiddleware(app: express.Application): void {
  app.use(cors());
  app.use(bodyParser.json());
}
