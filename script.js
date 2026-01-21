let blogs = JSON.parse(localStorage.getItem("blogs")) || [];
let editIndex = -1;

// Publish or Update Blog
function publishBlog() {
    const title = document.getElementById("title").value.trim();
    const content = document.getElementById("content").value.trim();

    if (!title || !content) {
        alert("All fields are required");
        return;
    }

    if (editIndex === -1) {
        blogs.push({
            title,
            content,
            date: new Date().toLocaleString()
        });
    } else {
        blogs[editIndex].title = title;
        blogs[editIndex].content = content;
        editIndex = -1;
    }

    localStorage.setItem("blogs", JSON.stringify(blogs));
    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
    displayBlogs();
}

// Display Blogs
function displayBlogs() {
    const blogList = document.getElementById("blogList");
    blogList.innerHTML = "";

    blogs.forEach((blog, index) => {
        blogList.innerHTML += `
            <div class="blog-card">
                <h3>${blog.title}</h3>
                <p>${blog.content}</p>
                <small>Published: ${blog.date}</small>
                <button class="edit-btn" onclick="editBlog(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteBlog(${index})">Delete</button>
            </div>
        `;
    });
}

// Edit Blog
function editBlog(index) {
    document.getElementById("title").value = blogs[index].title;
    document.getElementById("content").value = blogs[index].content;
    editIndex = index;
}

// Delete Blog
function deleteBlog(index) {
    if (confirm("Delete this blog?")) {
        blogs.splice(index, 1);
        localStorage.setItem("blogs", JSON.stringify(blogs));
        displayBlogs();
    }
}

// Dark Mode Toggle
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
});

// Load Theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

displayBlogs();
