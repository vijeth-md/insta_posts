import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { v7 as uuidv7 } from "uuid";
import methodOverride from "method-override";


const app = express();
const port = 3000;
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.listen(port, () => {
  console.log(`listening on port ${port}`);
});

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));


app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    userid: uuidv7(),
    content: "I love coding",
    images: "/images/img1.jpg"
  },
  {
    userid: uuidv7(),
    content: "Work Hard",
    images: "/images/img2.jpg"
  }
];

app.use((req, res, next) => {
  console.log("Incoming request:", req.method, req.url);
  next();
});

app.get("/posts", (req, res) => {
  res.render("index", { posts });
});

app.post("/posts",(req,res) => {
    let { content, images } = req.body;
    let userid = uuidv7();
    posts.push({ userid, content,images});
    res.redirect("/posts");
});

app.get("/posts/new",(req,res) => {
    res.render("new");
});

app.get("/posts/:userid",(req,res) => {
    let { userid } = req.params;
    let post = posts.find((p) => userid === p.userid);
    if (!post) {
    return res.status(404).send("Post not found");
    }
    res.render("post",{ post });
});

app.get("/modification/:userid",(req,res) => {
    let { userid } = req.params;
    let post = posts.find((p) => userid === p.userid);
    res.render("edit",{ post });
});

app.patch("/posts", (req, res) => {
  let { userid, content, images } = req.body;
  console.log("PATCH route hit with:", req.body);

  let post = posts.find((p) => userid === p.userid);
  if (!post) {
    return res.status(404).send("Post not found");
  }

  post.content = content;
  post.images = images;

  res.redirect("/posts");
});


app.delete("/posts",(req,res) => {
    let { userid } = req.body;
    posts = posts.filter((p) => userid !== p.userid);
    res.redirect("/posts");
});
