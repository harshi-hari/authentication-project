import { Request, Response } from "express";

import {
  registerUser,
  loginUser,
  validateToken as validateJwtToken,
} from "./services/authService";

export const register = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      name,
      email,
      password,
    } = req.body;

    if (
      !name ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        message:
          "Name, email and password are required",
      });
    }

    const user =
      await registerUser(
        name,
        email,
        password
      );

    res.status(201).json({
      message:
        "User registered successfully",
      user,
    });
  } catch (error: any) {
    res.status(400).json({
      message:
        error.message,
    });
  }
};

export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      email,
      password,
    } = req.body;

    if (
      !email ||
      !password
    ) {
      return res.status(400).json({
        message:
          "Email and password are required",
      });
    }

    const result =
      await loginUser(
        email,
        password
      );

    res.cookie(
      "token",
      result.token,
      {
        httpOnly: true,
        maxAge:
          60 *
          60 *
          1000,
      }
    );

    res.status(200).json({
      message:
        "Login Successful",
      token:
        result.token,
    });
  } catch (error: any) {
    res.status(400).json({
      message:
        error.message,
    });
  }
};

export const validateToken =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const token =
        req.cookies.token;

      if (!token) {
        return res
          .status(401)
          .json({
            message:
              "Token Missing",
          });
      }

      const decoded =
        await validateJwtToken(
          token
        );

      res.status(200).json({
        valid: true,
        user: decoded,
      });
    } catch (error) {
      res.status(401).json({
        valid: false,
        message:
          "Invalid Token",
      });
    }
  };