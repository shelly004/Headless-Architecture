export class EmailPasswordLogin {
    async login(email: string, password: string) {
        // call backend API
        const res = await fetch("/api/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!res.ok) throw new Error("Invalid email or password");
        return res.json(); // { token: "...", user: {...} }
    }
}