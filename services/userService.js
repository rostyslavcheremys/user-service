class UserService {
    constructor(userData) {
        this.userData = userData;
    }

    createUser(user) {
        return this.userData.createUser(user);
    }

    getUserById(id) {
        return this.userData.getUserById(id);
    }

    updateUser(id, data) {
        return this.userData.updateUser(id, data);
    }
}

module.exports = UserService;