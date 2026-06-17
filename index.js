// 1. Պարզ Շղթայի վերափոխում | Վերածեք այս կոդը async/await ֆորմատի, իսկ .catch()-ը՝ try/catch բլոկի.
// function updateProfile(data) {
//     verifyToken(data.token)
//         .then(user => updateDB(user.id, data))
//         .then(result => console.log("Profile updated:", result))
//         .catch(err => console.error("Error updating profile:", err.message));
// }

async function updateProfile(data) {
    try {
        const user = await verifyToken(data.token);
        const result = await updateDB(user.id, data);

        console.log("Profile updated:", result);
    } 
    catch (err) {
        console.error("Error updating profile:", err.message);
    }    
}

// 2. Կախված հարցումների վերափոխում | Հաճախ տվյալների բազայից մի բան ստանալուց հետո պետք է դրանով անել երկրորդ հարցումը։
//  Վերափոխեք սա.
// function getAuthorLastPost(authorId) {
//     return fetchAuthor(authorId)
//         .then(author => fetchPosts(author.id))
//         .then(posts => posts[posts.length - 1])
//         .catch(err => console.log(err));
// }

async function getAuthorLastPost(authorId) {
    try {
        const author = await fetchAuthor(authorId);
        const posts = await fetchPosts(author.id);

        return posts[posts.length - 1];
    } 
    catch (err) {
        console.log(err);
    }
}

// 3. Promise.all և մշակում | Այս կոդը վերցնում է բաժինների ցանկը և զուգահեռ բեռնում բոլորի մանրամասները: 
// Գրեք նույնը async/await-ով.
// function fetchAllCategoriesDetails() {
//     return getCategories()
//         .then(categories => {
//             const promises = categories.map(cat => fetchCategoryDetail(cat.id));
//             return Promise.all(promises);
//         })
//         .then(details => console.log("All details:", details));
// }

async function fetchAllCategoriesDetails() {
    try {
        const categories = await getCategories();
        const promises = categories.map(cat => fetchCategoryDetail(cat.id));
        const details = await Promise.all(promises);

        console.log("All details:", details);
    } 
    catch(err) {
        console.error("Error fetching category details:", err);
    }
}

// 4. Try/Catch-ից դեպի .catch() Գրեք հետևյալ ֆունկցիայի անալոգը դասական Promise մոտեցմամբ.
// async function fetchConfig() {
//     try {
//         const config = await readConfigFile();
//         return config.port;
//     } catch (err) {
//         console.log("Using default port 3000");
//         return 3000;
//     }
// }

function fetchConfig() {
    return readConfigFile()
        .then(config => config.port)
        .catch(err => {
            console.log("Using default port 3000");
            return 3000;
        });
}

// 5. Հաջորդական Await-ների վերափոխում Վերածեք այս գործողությունը .then() շղթայի.
// async function initializeServer() {
//     const dbConnection = await connectToDatabase();
//     console.log("DB connected");
    
//     const serverParams = await loadParams(dbConnection);
//     return serverParams;
// }

function initializeServer() {
  return connectToDatabase()
    .then((dbConnection) => {
      console.log("DB connected");
      return loadParams(dbConnection);
    })
    .then((serverParams) => {
      return serverParams;
    });
}

// 6. Async Ցիկլի վերածումը Promise.reduce-ի | Սա հիանալի մարտահրավեր է վերլուծական մտքի համար: 
// Այստեղ խնդիրը հերթականությամբ է (sequential) հարցում անում։ Փորձեք նույն այս տրամաբանությունը գրել առանց async/await՝ 
// օգտագործելով զանգվածի .reduce() մեթոդը և Promise-ների շղթան։
// async function processFilesSequentially(files) {
//     for (const file of files) {
//         await uploadFile(file);
//         console.log(`${file} uploaded`);
//     }
//     console.log("All done!");
// }

function processFilesSequentially(files) {
    return files.reduce((promiseChain, file) => {
        return promiseChain.then(() => {
            return uploadFile(file).then(() => {
                console.log(`${file} uploaded`);
            });
        });
    }, Promise.resolve())
    .then(() => {
        console.log("All done!");
    });
}