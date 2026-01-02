const list = document.getElementById("list");
const search = document.getElementById("search");

const modal = document.getElementById("modal");
const addBtn = document.getElementById("addBtn");
const closeModal = document.getElementById("closeModal");
const saveNew = document.getElementById("saveNew");

const mSite = document.getElementById("mSite");
const mUser = document.getElementById("mUser");
const mPass = document.getElementById("mPass");

const lockBtn = document.getElementById("lockBtn");
const lockHero = document.getElementById("lockHero");
const themeBtn = document.getElementById("themeBtn");

let vault = JSON.parse(localStorage.getItem("vault")) || [];

/* ---------- RENDER ---------- */
function render(data = vault) {
  list.innerHTML = "";
  data.forEach((v, i) => {
    list.innerHTML += `
      <div class="card">
        <h3>${v.site}</h3>
        <small>${v.user}</small>
        <div class="password" id="pw${i}">${v.pass}</div>
        <div class="actions">
          <button onclick="toggle(${i})">Show</button>
          <button onclick="copyPass('${v.pass}')">Copy</button>
          <button onclick="removePass(${i})">Delete</button>
        </div>
      </div>
    `;
  });
}

/* ---------- SEARCH ---------- */
search.oninput = () => {
  const q = search.value.toLowerCase();
  render(vault.filter(v => v.site.toLowerCase().includes(q)));
};

/* ---------- ACTIONS ---------- */
window.toggle = (i) => {
  document.getElementById("pw"+i).classList.toggle("password");
};

window.copyPass = (p) => {
  navigator.clipboard.writeText(p);
  alert("Password copied");
};

window.removePass = (i) => {
  if (!confirm("Delete this password?")) return;
  vault.splice(i,1);
  localStorage.setItem("vault", JSON.stringify(vault));
  render();
};

/* ---------- MODAL ---------- */
addBtn.onclick = () => modal.classList.remove("hidden");
closeModal.onclick = () => modal.classList.add("hidden");

saveNew.onclick = () => {
  if (!mSite.value || !mUser.value || !mPass.value) return;
  vault.push({
    site: mSite.value,
    user: mUser.value,
    pass: mPass.value
  });
  localStorage.setItem("vault", JSON.stringify(vault));
  modal.classList.add("hidden");
  mSite.value = mUser.value = mPass.value = "";
  render();
};

/* ---------- LOCK ---------- */
lockBtn.onclick = lockHero.onclick = () => {
  alert("Vault Locked");
  location.reload();
};

/* ---------- THEME ---------- */
themeBtn.onclick = () => {
  document.body.classList.toggle("light");
  themeBtn.textContent =
    document.body.classList.contains("light") ? "🌞" : "🌙";
};

render();
