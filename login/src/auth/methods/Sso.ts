export class SsoLogin {
    async startSso() {
        const res = await fetch("/api/sso/start");
        if (!res.ok) throw new Error("SSO start failed");

        const data = await res.json(); 
        window.location.href = data.redirectUrl;
    }

    async finishSso(code: string) {
        const res = await fetch("/api/sso/finish", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code }),
        });

        if (!res.ok) throw new Error("SSO failed");
        return res.json(); 
    }
}