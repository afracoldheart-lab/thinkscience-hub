// Structural Schema Definition blueprint for Content uploads
class ContentSchema {
    constructor(id, title, bodyContent, category, authorId, status = 'pending') {
        this.id = id;                 // Unique database pointer reference
        this.title = title;           // Heading title of submission
        this.bodyContent = bodyContent; // Main textual parameters or files
        this.category = category;     // Fields: 'medical-health', 'ict-engineering', or 'education'
        this.authorId = authorId;     // Tracks which User created it
        this.status = status;         // Admin moderation switches: 'pending', 'approved', or 'rejected'
        this.uploadedAt = new Date(); // Chronological timestamp
    }
}

module.exports = ContentSchema;
