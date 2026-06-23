/**
 * Mock API service for Kisaa's Birthday Website
 */

export const fetchWishes = async () => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return [
        {
            id: 1,
            sender: "Bestie",
            message: "Happy Birthday Kisaa! You are the light of our lives. Stay amazing!",
            date: "2024-06-23"
        },
        {
            id: 2,
            sender: "Secret Admirer",
            message: "Wishing you the most magical day ever. You deserve the world!",
            date: "2024-06-23"
        }
    ];
};

export const submitWish = async (wish) => {
    console.log("Saving wish to mock database:", wish);
    return { success: true };
};
