enum Role {
    Admin, 
    User,
    Guest
}

const printRole = (role: Role): void => {
    switch (role) {
        case Role.Admin:
            console.log("As admin, you have full access.");
            break;
        case Role.User:
            console.log("As a user, you have limited access.");
            break;
        case Role.Guest:
            console.log("As a guest, you have guest/read-only access.");
            break;
        default:
            console.error("Invalid role.");
    }
};

printRole(Role.Admin);
printRole(Role.User);
printRole(Role.Guest);