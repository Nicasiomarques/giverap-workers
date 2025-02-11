import { FastifyReply } from "fastify";

export const serverError = (reply: FastifyReply) => {
  reply.statusCode = 500;
  return {
    statusCode: 500,
    code: "INTERNAL_ERROR",
    error: "Internal Server Error",
    message: "Unable to complete request",
  };
};

export const badRequest = (reply: FastifyReply, msg: string) => {
  reply.statusCode = 400;
  return {
    statusCode: 400,
    code: "VALIDATION_ERROR",
    error: "Bad Request",
    message: msg,
  };
};

export const notFoundError = (reply: FastifyReply, msg: string) => {
  reply.statusCode = 404;
  return {
    statusCode: 404,
    code: "NOT_FOUND_ERROR",
    error: "Not Found Error",
    message: msg,
  };
};
