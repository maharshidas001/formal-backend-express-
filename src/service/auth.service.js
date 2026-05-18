import { prismaDB } from "../lib/prisma.js";
import { InternalServerError } from "../utils/errors.js";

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
    throw new InternalServerError('Something went wrong while finding the user!');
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
  }
};

export {
  getUserService,
  createUserService,
};