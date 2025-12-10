const UserService = require("../services/userService");
const UserRepository = require("../db/userRepository");

const mockRepo = {
    createUser: jest.fn(),
    getUserById: jest.fn(),
    updateUser: jest.fn()
};

describe("UserService tests", () => {

    let service;

    beforeEach(() => {
        jest.clearAllMocks();
        service = new UserService(mockRepo);
    });

    test("should create a user", () => {
        const user = { id: 1, name: "Rostik" };

        service.createUser(user);

        expect(mockRepo.createUser).toHaveBeenCalledTimes(1);
        expect(mockRepo.createUser).toHaveBeenCalledWith(user);
    });

    test("should return user by id", () => {
        const user = { id: 2, name: "Anna" };
        mockRepo.getUserById.mockReturnValue(user);

        const result = service.getUserById(2);

        expect(result).toEqual(user);
        expect(mockRepo.getUserById).toHaveBeenCalledWith(2);
    });

    test("should update user data", () => {
        const data = { name: "Updated" };

        service.updateUser(1, data);

        expect(mockRepo.updateUser).toHaveBeenCalledTimes(1);
        expect(mockRepo.updateUser).toHaveBeenCalledWith(1, data);
    });
});