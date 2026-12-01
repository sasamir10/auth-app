import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendVerificationEmail({
    to,
    name,
    url,
}: {
    to: string;
    name: string;
    url: string;
}) {
    const { error } = await resend.emails.send({
        from: process.env.EMAIL_FROM!,
        to,
        subject: "Verify your email for Auth Lab",
        html: `
            <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
                <h2>Welcome, ${name}!</h2>
                <p>Click the button below to verify your email address.</p>
                <p>
                    <a href="${url}"
                       style="display: inline-block; padding: 12px 24px; background: #1d4ed8; color: #fff; text-decoration: none; border-radius: 6px;">
                        Verify email
                    </a>
                </p>
                <p style="color: #64748b; font-size: 14px;">
                    This link expires in 1 hour. If you didn't create an account, ignore this email.
                </p>
            </div>
        `,
    });

    if (error) {
        throw new Error(`Failed to send verification email: ${error.message}`);
    }
}
