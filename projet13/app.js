"use strict";
class ContentService {
    constructor() {
        this.contents = [];
    }
    /*

    addUser<T extends User>(user: Omit<T, 'id' | 'createdAt'>): T{
        const newUser = {
            ...user,
            id: this.generateId(),
            createdAt: new Date()
        }as T;

        this.users.push(newUser);
        return newUser;
    }
    */
    addContent(content) {
        const newContent = Object.assign(Object.assign({}, content), { id: this.generateId(), createdAt: new Date(), status: 'draft' });
        this.contents.push(newContent);
        return newContent;
    }
    publishContent(id) {
        const content = this.contents.find(c => c.id === id);
        if (!content)
            return undefined;
        switch (content.type) {
            case 'article':
                if (content.body.length < 500)
                    throw new Error("Article must be at least 500 characters long");
                break;
            case 'video':
                if (content.duration > 3600)
                    throw new Error("Video too long (max  hour)");
                break;
            case 'quiz':
                if (content.questions.length < 3)
                    throw new Error("Quiz must have at least 3 questions");
                break;
            default:
                this.assertNever(content);
        }
        const updated = Object.assign(Object.assign({}, content), { status: 'published' });
        this.contents = this.contents.map(c => c.id === id ? updated : c);
        return updated;
    }
    getPublishedContent() {
        return this.contents.filter(c => c.status === 'published');
    }
    getArticlesWithTag(tag) {
        return this.contents.filter((content) => content.type === 'article' &&
            content.tags.includes(tag) &&
            content.status === 'published');
    }
    assertNever(value) {
        throw new Error("Unexpected value: " + value);
    }
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
    }
}
const contentService = new ContentService();
const article = contentService.addContent({
    type: 'article',
    title: "Typescript avancé",
    body: "Voici un long article sur typescrypt ... ".repeat(20),
    author: "Jane Doe",
    tags: ["typescript", "javascript", "programming"]
});
const video = contentService.addContent({
    type: 'video',
    title: "Apprendre typescript",
    url: "https://example.com/video",
    duration: 120,
    subtitlesAvailable: true
});
const quiz = contentService.addContent({
    type: 'quiz',
    title: "Quiz sur typescript",
    questions: [
        {
            question: "Quelle est la couleur du ciel ?",
            options: ["rouge", "bleu", "vert", "jaune"],
            correctAnswer: 1
        },
        {
            question: "Quelle est la capitale de la France ?",
            options: ["Paris", "Londres", "Berlin", "Madrid"],
            correctAnswer: 0
        },
        {
            question: "Quelle est la capitale de la France ?",
            options: ["Paris", "Londres", "Berlin", "Madrid"],
            correctAnswer: 0
        }
    ],
    passingScore: 2
});
console.log("articleContent : ", article);
console.log('-----------------');
console.log("videoContent : ", video);
console.log('-----------------');
console.log("quizContent : ", quiz);
console.log('-----------------');
try {
    const publishedArticle = contentService.publishContent(article.id);
    console.log("publishedArticle : ", publishedArticle);
    if ((publishedArticle === null || publishedArticle === void 0 ? void 0 : publishedArticle.status) === 'published') {
        console.log(`Article publié : ${publishedArticle.title}`);
    }
}
catch (error) {
    console.error("Erreur de publication : ", error.message);
}
const techArticles = contentService.getArticlesWithTag('typescript');
techArticles.forEach(article => {
    console.log(`Article tech : ${article.title} (${article.tags.join(', ')})`);
});
function displayContentInfo(content) {
    console.log(`Title : ${content.title}`);
    if (content.type === 'article') {
        console.log(`Author : ${content.author}`);
        console.log(`Word count : ${content.body.split(' ').length}`);
    }
    else if (content.type === "video") {
        console.log(`Duration : ${Math.floor(content.duration / 60)} Minutes`);
        console.log(`Subtitles : ${content.subtitlesAvailable ? 'Yes' : 'No'}`);
    }
    else if (content.type === "quiz") {
        console.log(`Questions : ${content.questions.length}`);
        console.log(`Passing score : ${content.passingScore}`);
    }
}
displayContentInfo(article);
displayContentInfo(video);
displayContentInfo(quiz);
