import { EmailPasswordLogin } from "./methods/EmailPassword";
import { GoogleOAuthLogin } from "./methods/GoogleOAuth";
import { OtpLogin } from "./methods/OTP";
import { MagicLinkLogin } from "./methods/MagicLink";
import { SsoLogin } from "./methods/Sso";

export class AuthManager {
    emailPassword = new EmailPasswordLogin();
    googleOAuth = new GoogleOAuthLogin();
    otp = new OtpLogin();
    magicLink = new MagicLinkLogin();
    sso = new SsoLogin();


    saveToken(token: string) {
        localStorage.setItem("token", token);
    }

    getToken() {
        return localStorage.getItem("token");
    }

    logout() {
        localStorage.removeItem("token");
    }
}

export const auth = new AuthManager();

