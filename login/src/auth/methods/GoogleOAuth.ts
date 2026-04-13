export class GoogleOAuthLogin {
    async exchangeCode(code: string) {
        const res = await fetch("/api/oauth/google", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
        });

        if (!res.ok) throw new Error("Google login failed");
        return res.json(); // { token, user }
    }
}