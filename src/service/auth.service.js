import { prismaDB } from "../lib/prisma.js";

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
    throw error;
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
    throw error;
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
    throw error;
  }
};

export {
  getUserService,
  createUserService,
  getUserWithoutPasswordService,
};