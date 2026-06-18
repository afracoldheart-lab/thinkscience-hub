const fs = require('fs');
const path = require('path');

const dbFilePath = path.join(__dirname, '../config/database_store.json');

const readDataFromFile = () => {
    try {
        if (!fs.existsSync(dbFilePath)) {
            const initialData = [
                { id: "c1", title: "Malaria Control Strategies in East Africa 2026", content: "### Clinical Update\n* Standardized treatments optimized.", imageUrl: "", status: "approved", author: "Dr. Jane Namubiru", authorId: "u00" },
                { id: "c2", title: "Low-Latency Data Networks for Urban Centers", content: "### Specs\n1. Fiber routing active.", imageUrl: "", status: "approved", author: "Alex Okello", authorId: "u00" }
            ];
            fs.writeFileSync(dbFilePath, JSON.stringify(initialData, null, 2));
            return initialData;
        }
        const fileContent = fs.readFileSync(dbFilePath, 'utf8');
        return JSON.parse(fileContent);
    } catch (error) {
        return [];
    }
};

const writeDataToFile = (data) => {
    fs.writeFileSync(dbFilePath, JSON.stringify(data, null, 2));
};

exports.getPublicContent = (req, res) => {
    const scienceContent = readDataFromFile();
    const activeArticles = scienceContent.filter(item => item.status === 'approved');
    res.status(200).json(activeArticles.reverse());
};

exports.uploadSubmission = (req, res) => {
    const { title, category, content, imageUrl } = req.body;
    const scienceContent = readDataFromFile();

    const newArticle = {
        id: "c_" + Date.now(),
        title: title,
        category: category,
        content: content,
        imageUrl: imageUrl || '',
        status: "pending",
        author: req.user ? req.user.name : "Guest Contributor",
        authorId: req.user ? req.user.id : "guest"
    };

    scienceContent.push(newArticle);
    writeDataToFile(scienceContent);
    res.status(201).json({ message: "Upload logged successfully", article: newArticle });
};

exports.getAdminPendingQueue = (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: "Access Denied." });
    }
    const scienceContent = readDataFromFile();
    const pendingArticles = scienceContent.filter(item => item.status === 'pending');
    
    res.status(200).json({
        queue: pendingArticles.reverse(),
        telemetry: {
            totalArticles: scienceContent.length,
            approvedArticles: scienceContent.filter(item => item.status === 'approved').length,
            pendingReviews: pendingArticles.length,
            activeAdminsOnline: 4
        }
    });
};

exports.moderateSubmission = (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: "Access Denied." });
    }

    const { id } = req.params;
    const { action } = req.body;

    let scienceContent = readDataFromFile();
    const article = scienceContent.find(item => item.id === id);

    if (!article) return res.status(404).json({ error: "Article not found." });

    if (article.authorId === 'u90' && req.user.id !== 'u90') {
        return res.status(403).json({ error: "Security Halt. Sub-Admins cannot moderate Chief Architect Afra's documents." });
    }

    article.status = action;
    writeDataToFile(scienceContent);
    res.status(200).json({ message: "Moderation locked", updatedArticle: article });
};

// FIXED UPGRADE: SYSTEM FILE DELETION ENDPOINT LOGIC ENGINE
exports.deleteSubmission = (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: "Access Denied. Administrative privileges required." });
    }

    const { id } = req.params;
    let scienceContent = readDataFromFile();
    
    const articleIndex = scienceContent.findIndex(item => item.id === id);
    if (articleIndex === -1) return res.status(404).json({ error: "Target document not found." });

    // Enforce safety boundary preventing sub-admins from dropping Chief Afra's posts
    if (scienceContent[articleIndex].authorId === 'u90' && req.user.id !== 'u90') {
        return res.status(403).json({ error: "Security Violation. Sub-Admins hold zero clearance parameters to wipe Chief Afra's files." });
    }

    // Splice and extract the data record row permanently out of the file
    scienceContent.splice(articleIndex, 1);
    writeDataToFile(scienceContent);

    res.status(200).json({ message: "Article asset successfully purged from file storage databases permanently." });
};
