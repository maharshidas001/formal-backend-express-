import { prismaDB } from "../lib/prisma.js";
import { InternalServerError } from "../utils/errors.js";
import { catchAsync } from "../lib/catchAsync.js";

const getUserService = async ({ email }) => {
  try {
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
  } catch (error) {
    throw new InternalServerError('Something went wrong while getting the user!')
  }
};

const getUserWithoutPasswordService = async ({ email }) => {
  try {
    return await prismaDB.user.findFirst({
      where: {
        email,
      },
      select: {
        id: true,
        email: true,
      }
    });
  } catch (error) {
    throw new InternalServerError('Something went wrong while getting the user!')
  }
};

const createUserService = async ({ name, email, password }) => {
  try {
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
  } catch (error) {
    throw new InternalServerError('Something went wrong while creating the user!');
  }
};

export {
  getUserService,
  createUserService,
  getUserWithoutPasswordService,
};