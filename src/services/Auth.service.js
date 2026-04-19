import bcrypt from "bcrypt";
import { Op } from "sequelize";
import { generatePasswordesetToken, hashPasswordResetToken } from "../utils/password-reset.js";
import { User } from "../models/index.js";
import { signAccessToken } from "../utils/jwt.js";

const SALT_ROUNDS = 10;
const RESET_TOKEN_TTL_MINUTES = 15;

export async function register({ user_first_name, user_last_name, user_email, user_password, role_id }) {
    const normalizedEmail = user_email.toLowerCase();

    const existing = await User.findOne({ where: { user_email: normalizedEmail } });
    if (existing) {
        return { ok: false, status: 409, error: "Email already registered" };
    }

    const passwordHash = await bcrypt.hash(user_password, SALT_ROUNDS);

    const user = await User.create({
        user_first_name,
        user_last_name,
        user_email: normalizedEmail,
        user_password: passwordHash,
        role_id
    });

    return {
        ok: true,
        data: {
            user: {
                id: user.user_id,
                first_name: user.user_first_name,
                last_name: user.user_last_name,
                email: user.user_email,
                role_id: user.role_id
            }
        }
    };
}

export async function login({ user_email, user_password }) {
    const normalizedEmail = user_email.toLowerCase();

    const user = await User.findOne({ where: { user_email: normalizedEmail } });
    if (!user) {
        return { ok: false, status: 401, error: "Invalid credentials" };
    }

    const match = await bcrypt.compare(user_password, user.user_password);
    if (!match) {
        return { ok: false, status: 401, error: "Invalid credentials" };
    }

    const token = signAccessToken({ sub: String(user.user_id), email: user.user_email });

    return {
        ok: true,
        data: {
            token,
            user: {
                id: user.user_id,
                first_name: user.user_first_name,
                last_name: user.user_last_name,
                email: user.user_email,
                role_id: user.role_id
            }
        }
    };
}

export async function forgotPassword({ user_email }) {
    const normalizedEmail = user_email.toLowerCase();

    const user = await User.findOne({ where: { user_email: normalizedEmail } });

    if (!user) {
        return {
            ok: true,
            data: {
                message: "If an account with that email exists, a reset link has been generated"
            },
        };
    }

    const rawToken = generatePasswordesetToken();
    const hashedToken = hashPasswordResetToken(rawToken);

    const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MINUTES * 60 * 1000);

    user.passwordResetTokenHash = hashedToken;
    user.passwordResetExpiresAt = expiresAt;

    await user.save();

    return {
        ok: true,
        data: {
            message: "If an account with that email exists, a reset link has been generated",
            resetToken: rawToken,
            expiresAt,
        }
    };
}

export async function resetPassword({ token, newPassword }) {
    const hashedToken = hashPasswordResetToken(token);

    const user = await User.findOne({
        where: {
            passwordResetTokenHash: hashedToken,
            passwordResetExpiresAt: {
                [Op.gt]: new Date(),
            },
        },
    });

    if (!user) {
        return { ok: false, status: 400, error: "Invalid or expires reset token" };
    }

    user.user_password = await bcrypt.hash(newPassword, SALT_ROUNDS);
    user.passwordResetTokenHash = null;
    user.passwordResetExpiresAt = null;

    await user.save();

    return {
        ok: true,
        data: {
            message: "password has been succesfully reset",
        }
    };
}
