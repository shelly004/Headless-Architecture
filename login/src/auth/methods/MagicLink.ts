export class MagicLinkLogin {
    async sendLink(email: string) {
        const res = await fetch("/api/magic/send", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });

        if (!res.ok) throw new Error("Failed to send magic link");
        return res.json();
    }

    async verifyToken(token: string) {
        const res = await fetch("/api/magic/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ token }),
        });

        if (!res.ok) throw new Error("Invalid magic link token");
        return res.json(); // { token, user }
    }
}