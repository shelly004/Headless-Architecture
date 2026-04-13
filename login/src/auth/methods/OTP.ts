export class OtpLogin {
    async requestOtp(phoneOrEmail: string) {
        const res = await fetch("/api/otp/request", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phoneOrEmail }),
        });

        if (!res.ok) throw new Error("Failed to send OTP");
        return res.json(); // { message: "OTP sent" }
    }

    async verifyOtp(phoneOrEmail: string, otp: string) {
        const res = await fetch("/api/otp/verify", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ phoneOrEmail, otp }),
        });

        if (!res.ok) throw new Error("Invalid OTP");
        return res.json(); // { token, user }
    }
}
