import { prismaDB } from "../lib/prisma.js";

// Get single conversation / User open a conversation
const getSingleConversationService = async ({ conversationId }) => {
  try {
    // update the lastReadAt to now
    await prismaDB.conversationMember.update({
      where: {
        conversationId,
      },
      data: {
        lastReadAt: new Date(),
      }
    });

    // get all
    return await prismaDB.conversation.findFirst({
      where: {
        id: conversationId
      },
      select: {
        id: true,
        title: true,
        avatar: true,
        type: true,

        members: {
          select: {
            user: {
              select: {
                name: true,
                avatar: true,
                id: true,
                email: true,
                status: true,
              }
            }
          }
        },

        messages: {
          orderBy: {
            createdAt: "desc",
          },
          take: 30,
          select: {
            id: true,
            content: true,
            type: true,
            createdAt: true,

            sender: {
              select: {
                id: true,
                name: true,
                avatar: true,
              },
            },
          },
        }
      }
    });
  } catch (error) {
    throw error;
  }
};

// Get all conversations with unread count
const getAllConversationsService = async ({ userId }) => {
  try {
    // get all conversations
    const conversations = await prismaDB.conversation.findMany({
      where: {
        members: {
          some: {
            userId
          }
        }
      },
      orderBy: {
        updatedAt: "desc",
      },
      select: {
        id: true,
        title: true,
        avatar: true,
        type: true,
        updatedAt: true,

        members: {
          select: {
            lastReadMessageId: true,
            lastReadAt: true,

            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
                status: true,
                lastSeen: true,
              }
            }
          }
        },

        messages: {
          take: 1,
          orderBy: {
            createdAt: 'desc'
          },
          select: {
            id: true,
            content: true,
            type: true,
            createdAt: true,
            senderId: true
          }
        },
      }
    });

    // format and get all the unread counts and return
    const formatted = await Promise.all(
      conversations.map(async (conversation) => {
        let member;
        if (conversation.members[0].user.id == userId) {
          member = conversation.members[0];
        }

        const unreadCount = await prismaDB.message.count({
          where: {
            conversationId: conversation.id,
            createdAt: {
              gt: member.lastReadAt,
            }
          }
        });

        return {
          ...conversation,
          lastMessage: conversation.messages[0] ?? null,
          unreadCount,
        }
      })
    );

    return formatted;
  } catch (error) {
    throw error;
  }
};

// Create direct or private conversation
const createDirectConversationService = async ({ senderId, receiverId }) => {
  try {
    return await prismaDB.conversation.create({
      data: {
        members: {
          createMany: {
            data: [
              {
                userId: senderId,
              },
              {
                userId: receiverId,
              },
            ]
          }
        },
        type: "PRIVATE"
      },
      select: {
        id: true,
        createdAt: true,
        updatedAt: true,
        type: true,

        members: {
          select: {
            id: true,
            lastReadAt: true,
            joinedAt: true,

            user: {
              select: {
                id: true,
                avatar: true,
                name: true
              }
            }
          }
        }
      }
    });
  } catch (error) {
    throw error;
  }
};

// Delete a conversation
const deleteConversationService = async ({ conversationId }) => {
  try {
    // TODO - Delete
  } catch (error) {
    throw error;
  }
};

// Check if already has a conversation
const isExistedConversationService = async ({ senderId, receiverId }) => {
  try {
    return await prismaDB.conversation.findFirst({
      where: {
        AND: [
          {
            members: {
              some: { userId: senderId }
            }
          },
          {
            members: {
              some: { userId: receiverId }
            }
          }
        ],
        type: "PRIVATE",
      },
      select: {
        id: true,
        type: true,
        updatedAt: true,
        createdAt: true,
        members: {
          select: {
            userId: true,
            // this is only for testing
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              }
            }
          }
        },
      },
    });
  } catch (error) {
    throw error;
  }
};

export {
  getSingleConversationService,
  getAllConversationsService,
  createDirectConversationService,
  isExistedConversationService,
};