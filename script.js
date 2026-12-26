const firebaseConfig = {
  apiKey: "AIzaSyAL9MSGns3b000Z1hrctV-xe4bzVVGJxQE",
  authDomain: "tree-advent.firebaseapp.com",
  databaseURL: "https://tree-advent-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "tree-advent",
  storageBucket: "tree-advent.firebasestorage.app",
  messagingSenderId: "1026719989890",
  appId: "1:1026719989890:web:98c8642f7a84d7d281749b"
}

firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const clickButton = document.getElementById("clickButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");

const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;

function showGift(gift) {
    const image = document.createElement("img");
    image.src = gift.picture;
    image.className = "gift";
    image.style.left = gift.x + "%";
    image.style.top = gift.y + "%";

    image.addEventListener("click", function() {
        readGift.src = gift.picture;
        readMessage.textContent = gift.message;
        readName.textContent = "from " + gift.name;
        readBox.showModal();
    });

    tree.appendChild(image);

    giftCount = giftCount + 1;
    count.textContent = "gifts: " + giftCount;
}

notebook.on("child_added", function (snapshot) {
    showGift(snapshot.val());
});

clickButton.addEventListener("click", function () {
    placing = true;
    tree.classList.add("placing");
    hint.hidden = false;
    clickButton.hidden = true;
    cancelButton.hidden = false;
});

function stopPlacing () {
    placing = false;
    tree.classList.remove("placing");
    hint.hidden = true;
    clickButton.hidden = false;
    cancelButton.hidden = true;
}

cancelButton.addEventListener("click", stopPlacing);

tree.addEventListener("click", function (event) {
    if (!placing) return;

    const box = tree.getBoundingClientRect();
    tapX = Math.round((event.clientX - box.left) / box.width * 100);
    tapY = Math.round((event.clientY - box.top) / box.height * 100);

    stopPlacing();
    writeBox.showModal();
});

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const picture = form.querySelector("input[name='gift']:checked").value;

    notebook.push({
        name: nameInput.value.trim(),
        message: messageInput.value.trim(),
        picture: picture,
        x: tapX,
        y: tapY
    });

    messageInput.value = "";
    writeBox.close();
});

formCancel.addEventListener("click", function () {
    writeBox.close();
});

closeButton.addEventListener("click", function () {
    readBox.close();
});