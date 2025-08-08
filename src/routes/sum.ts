import { Router, Request, Response } from 'express';

export const sumRouter = Router();

interface SumRequest {
  a: number;
  b: number;
}

interface SumResponse {
  result: number;
  a: number;
  b: number;
}

// GET endpoint for sum
sumRouter.get('/sum', (req: Request, res: Response) => {
  const { a, b } = req.query;

  // Validate parameters
  if (a === undefined || b === undefined) {
    return res.status(400).json({
      error: 'Both parameters "a" and "b" are required',
    });
  }

  const numA = Number(a);
  const numB = Number(b);

  // Check if parameters are valid numbers
  if (isNaN(numA) || isNaN(numB)) {
    return res.status(400).json({
      error: 'Parameters "a" and "b" must be valid numbers',
    });
  }

  const result = numA + numB;

  const response: SumResponse = {
    result,
    a: numA,
    b: numB,
  };

  res.json(response);
});

// POST endpoint for sum
sumRouter.post('/sum', (req: Request, res: Response) => {
  const { a, b }: SumRequest = req.body;

  // Validate parameters
  if (a === undefined || b === undefined) {
    return res.status(400).json({
      error: 'Both parameters "a" and "b" are required in request body',
    });
  }

  // Check if parameters are valid numbers
  if (typeof a !== 'number' || typeof b !== 'number') {
    return res.status(400).json({
      error: 'Parameters "a" and "b" must be numbers',
    });
  }

  const result = a + b;

  const response: SumResponse = {
    result,
    a,
    b,
  };

  res.json(response);
});
