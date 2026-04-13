export class SsoLogin {
    async startSso() {
        // backend returns URL of IdP login page
        const res = await fetch("/api/sso/start");
        if (!res.ok) throw new Error("SSO start failed");

        const data = await res.json(); // { redirectUrl: "https://..." }
        window.location.href = data.redirectUrl;
    }

    async finishSso(code: string) {
        const res = await fetch("/api/sso/finish", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
        });

        if (!res.ok) throw new Error("SSO failed");
        return res.json(); // { token, user }
    }
}