const username = document.querySelector<HTMLDivElement>("#username")!;
const logoutBtn = document.querySelector<HTMLButtonElement>("#logout-btn")!;
const token = localStorage.getItem("token");

type RouteInfo = {
    method: string;
    path: string;
};

function authHeaders() {
    return {
        "Authorization": `Bearer ${token}`,
    };
}

function goToLogin() {
    localStorage.removeItem("token");
    window.location.href = "/login?error=unauthorized";
}

function addRow(tbody: HTMLTableSectionElement, values: string[]) {
    const row = document.createElement("tr");

    for (const value of values) {
        const cell = document.createElement("td");
        cell.className = "text-left p-3 border-b border-gray-200";
        cell.textContent = value;
        row.appendChild(cell);
    }

    tbody.appendChild(row);
}

async function fetchRoutes() {
    try {
        const tbody = document.querySelector<HTMLTableSectionElement>("#routes-tbody")!;
        const response = await fetch("/api/routes", {
            method: "GET",
            headers: authHeaders(),
        });

        if (!response.ok) {
            addRow(tbody, ["Error", `Could not fetch routes: ${response.status}`]);
            return;
        }

        const routes: RouteInfo[] = await response.json();
        for (const route of routes) {
            addRow(tbody, [route.method, route.path]);
        }
    } catch (error) {
        console.error("Error fetching routes:", error);
    }
}

async function loadUser(): Promise<boolean> {
    if (!token) {
        goToLogin();
        return false;
    }

    try {
        const response = await fetch("/api/protected", {
            method: "GET",
            headers: authHeaders(),
        });

        if (!response.ok) {
            goToLogin();
            return false;
        }

        const data: { username: string } = await response.json();
        username.textContent = data.username;
        if (username) username.textContent = data.username;
        document.body.classList.remove("invisible");
        return true;
    } catch (error) {
        console.error("Error loading user:", error);
        goToLogin();
        return false;
    }
}

async function logout() {
    try {
        const response = await fetch("/api/auth/logout", {
            method: "POST",
            headers: authHeaders(),
        });
        if (!response.ok) {
            console.error("Logout failed:", await response.text());
        }
        localStorage.removeItem("token");
        goToLogin();
    } catch (error) {
        console.error("Error during logout:", error);
        goToLogin();
    }
}

document.querySelector<HTMLButtonElement>("#logout-btn")?.addEventListener("click", logout);

async function init() {
    const userLoaded = await loadUser();
    if (userLoaded) {
        await fetchRoutes();
    }
}

init();