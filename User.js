// Structural Schema Definition blueprint for User Entries
class UserSchema {
    constructor(id, fullName, email, passwordHash, role = 'student') {
        this.id = id;                 // Unique identifier string
        this.fullName = fullName;     // User's name
        this.email = email;           // Login identifier address
        this.passwordHash = passwordHash; // Highly encrypted password sequence
        this.role = role;             // Operational level: 'student' or 'admin'
        this.createdAt = new Date();  // System timestamp record
    }
}

module.exports = UserSchema;
