import { prismaDB } from "../lib/prisma";

// Check if the both user are friends
const checkAreFriendsService = async ({ senderId, receiverId }) => {
  try {
    return await prismaDB.friendship.findFirst({
      where: {
        OR: [
          {
            senderId, receiverId
          },
          {
            senderId: receiverId,
            receiverId: senderId
          }
        ]
      },
      select: {
        id: true,
        status: true,
        senderId: true,
        receiverId: true,
        createdAt: true,
      }
    });
  } catch (error) {
    throw error;
  }
};

// Create friend request
const createFriendRequestService = async ({ senderId, receiverId }) => {
  try {
    return await prismaDB.friendship.create({
      data: {
        senderId,
        receiverId,
        status: 'PENDING'
      }
    });
  } catch (error) {
    throw error;
  }
};

// Update Friendship status
const updateFriendshipStatusService = async ({ senderId, receiverId, requestId, status }) => {
  try {
    // TODO - update friendship status
    return await prismaDB.friendship.update({
      where: {
        id: requestId,
        senderId,
        receiverId,
      },
      data: {
        status
      }
    });
  } catch (error) {
    throw error;
  }
};

// Get total friends count
const getTotalFriendshipCountService = async ({ userId }) => {
  try {
    return await prismaDB.friendship.count({
      where: {
        OR: [
          { senderId: userId },
          { receiverId: userId }
        ]
      },
    });
  } catch (error) {
    throw error;
  }
};

export {
  checkAreFriendsService,
  createFriendRequestService,
  updateFriendshipStatusService,
  getTotalFriendshipCountService,
}