let feed = [];
let id = 1;

function createPost(username, content, timestamp) {
    let post = {
        id: id++,          
        username: username,   
        content: content,     
        likes: 0,             
        timestamp: timestamp,
    };
    feed.push(post);
    return post;
}
createPost("Morgan", "SECOND", 3);
createPost("Hallie", "NEWEST", 6);
createPost("Landon", "OLDEST", 1)

// SORT BY NEWEST
function sortByNewest() {
    return feed.sort((a, b) => b.timestamp - a.timestamp);
}

// FILTER BY USERNAME
function getPostsByUser(username){
    return feed.filter(post => post.username === username)
}

// ADD LIKES 
function likePost(postId) {
    for (let i = 0; i < feed.length; i++) {
        if (feed[i].id === postId) {
            feed[i].likes++;
        }
    }
};

likePost(1);
likePost(1);
likePost(3);

// SORT BY LIKES
function sortByLikes() {
    return feed.sort((a, b) => b.likes - a.likes);
}


// FILTER BY USERNAME
function getPostsByUser(username){
    return feed.filter(post => post.username === username)
}


console.log(feed)
//console.log(sortByLikes()) // SORT BY LIKES CONSOLE.LOG
//console.log(sortByNewest()) // SORT BY NEWEST CONSOLE.LOG
//console.log(getPostsByUser("Morgan")); // SORY BY USERNAME
