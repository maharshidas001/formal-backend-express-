import { prismaDB } from "../lib/prisma.js";
import { InternalServerError } from "../utils/errors.js";
import { catchAsync } from "../lib/catchAsync.js";

const getUserService = catchAsync(async ({ email }) => {
  return await prismaDB.user.findFirst({
    where: {
      email,
    },
    select: {
      id: true,
      email: true,
      password: true,
    }
  });
});

const getUserWithoutPasswordService = catchAsync(async ({ email }) => {
  return await prismaDB.user.findFirst({
    where: {
      email,
    },
    select: {
      id: true,
      email: true,
    }
  });
});

const createUserService = catchAsync(async ({ name, email, password }) => {
  return await prismaDB.user.create({
    data: {
      name,
      email,
      password,
    },
    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      bio: true,
    }
  });
});

export {
  getUserService,
  createUserService,
  getUserWithoutPasswordService,
};